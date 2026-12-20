/**
 * Adaptateur de fulfillment CatKissFish (print-on-demand / dropshipping).
 *
 * Flux : des qu'une commande est payee (webhook Stripe ou confirmation de
 * session), on la pousse chez CatKissFish via "Create Auto Design Order".
 * CatKissFish imprime le motif sur le t-shirt et expedie au client final.
 *
 * Configuration (.env) :
 *   CATKISSFISH_CLIENT_ID       identifiant OAuth2 du compte marchand
 *   CATKISSFISH_CLIENT_SECRET   secret OAuth2
 *   CATKISSFISH_STYLE_CODE      code style du t-shirt (defaut: T-Shirts7-1,
 *                               "Simple Print Unisex Cotton T-Shirt")
 *   CATKISSFISH_SHIPPING_ID     transporteur impose (optionnel — sinon
 *                               CatKissFish choisit)
 *   CATKISSFISH_WEBHOOK_SECRET  secret HMAC des webhooks de statut
 *   PUBLIC_BASE_URL / WEBSITE_URL  URL publique du site, utilisee pour les
 *                               URLs de mockup. Les fichiers d'impression
 *                               eux-memes sont des URLs absolues portees par
 *                               le catalogue (voir catalog.ts).
 *
 * Sans identifiants, le mode "dry run" est actif : la charge utile est
 * calculee et l'erreur stockee avec la commande, mais rien n'est envoye.
 *
 * Reference API (verifiee en live) :
 *   base         https://www.catkissfish.com/website
 *   token        POST /oauth2/client_token        (multipart, valide 2 h)
 *   commande     POST /open/api/order/create/auto/design/order
 *   suivi        GET  /open/api/order/query/order/tracking/number?id=...
 *   header auth  access-token: <client_token>
 */

import type { OrderLine } from "../orders-shared";
import { findProduct, printFileFor } from "../catalog";

const API_BASE = (process.env.CATKISSFISH_API_BASE ?? "https://www.catkissfish.com/website").replace(
  /\/$/,
  "",
);
const CLIENT_ID = process.env.CATKISSFISH_CLIENT_ID ?? "";
const CLIENT_SECRET = process.env.CATKISSFISH_CLIENT_SECRET ?? "";

/** Code style CatKissFish : t-shirt unisexe coton manches courtes, S -> 5XL. */
export const STYLE_CODE = process.env.CATKISSFISH_STYLE_CODE ?? "T-Shirts7-1";

/**
 * Zone d'impression. Le catalogue produit annonce "Front", mais l'API de
 * commande attend le nom interne de la zone (verifie en live : "Front" est
 * refuse, "Design_1" accepte).
 */
const PRINT_AREA = "Design_1";

/**
 * Dimensions exigees par CatKissFish pour le fichier d'impression du style
 * T-Shirts7-1 (verifie en live : tout autre format est refuse). Les PNG de
 * `public/images/print/` sont deja generes a cette taille.
 */
export const PRINT_SIZE = { width: 3127, height: 4582 };

/** Nos couleurs -> noms de couleurs exacts du catalogue CatKissFish. */
const COLOUR_MAP: Record<string, string> = {
  blanc: "White",
  noir: "Black",
};

/** Statuts de commande CatKissFish (webhook + API). */
export const SUPPLIER_STATES: Record<string, string> = {
  "1": "non payee",
  "2": "en attente de production",
  "3": "en production",
  "4": "expediee",
  "5": "terminee",
  "6": "annulee",
  "7": "en emballage",
  "8": "remboursement demande",
  "9": "remboursement effectue",
  "13": "remboursement refuse",
};

export interface ShippingAddress {
  name: string;
  line1: string;
  line2?: string;
  postalCode: string;
  city: string;
  /** Code pays ISO 2 lettres. */
  country: string;
  state?: string;
  phone?: string;
}

interface OrderImageInfo {
  printableDesignArea: string;
  imageUrl: string;
}

interface DesignInfo {
  styleCode: string;
  customSku: string;
  color: string;
  size: string;
  quantity: string;
  mockupList: OrderImageInfo[];
  designList: OrderImageInfo[];
}

export interface FulfillmentPayload {
  platformOrderId: string;
  shippingId?: string;
  userMessage: string;
  note: string;
  designInfos: DesignInfo[];
  shippingAddress: {
    userName: string;
    countryAbbreviation: string;
    province: string;
    city: string;
    postalCode: string;
    detailAddress: string;
    email: string;
    countryCode?: string;
    phone?: string;
    remark?: string;
  };
}

export function isConfigured() {
  return CLIENT_ID.length > 0 && CLIENT_SECRET.length > 0;
}

function publicBase() {
  const raw = process.env.PUBLIC_BASE_URL ?? process.env.WEBSITE_URL ?? "";
  return raw.replace(/\/$/, "");
}

/* -------------------------------------------------------------------------- */
/* Authentification                                                            */
/* -------------------------------------------------------------------------- */

let tokenCache: { value: string; expiresAt: number } | null = null;

/** Recupere un client_token, mis en cache jusqu'a 60 s avant son expiration. */
export async function getAccessToken(force = false): Promise<string> {
  if (!isConfigured()) throw new Error("CatKissFish : identifiants absents");
  if (!force && tokenCache && Date.now() < tokenCache.expiresAt) return tokenCache.value;

  const form = new FormData();
  form.set("grant_type", "client_credentials");
  form.set("client_id", CLIENT_ID);
  form.set("client_secret", CLIENT_SECRET);

  const res = await fetch(`${API_BASE}/oauth2/client_token`, { method: "POST", body: form });
  const text = await res.text();
  if (!res.ok) throw new Error(`token ${res.status}: ${text.slice(0, 300)}`);

  const body = JSON.parse(text) as {
    code?: number;
    msg?: string;
    data?: { client_token?: string; expires_in?: number };
  };
  const token = body.data?.client_token;
  if (!token) throw new Error(`token refuse: ${text.slice(0, 300)}`);

  const ttl = Number(body.data?.expires_in ?? 7199);
  tokenCache = { value: token, expiresAt: Date.now() + Math.max(ttl - 60, 60) * 1000 };
  return token;
}

/** Appel authentifie generique : rejoue une fois si le token est refuse. */
async function call<T = unknown>(
  path: string,
  init: { method: "GET" | "POST"; body?: unknown },
  retry = true,
): Promise<{ code: number; message: string; data: T }> {
  const token = await getAccessToken();
  const res = await fetch(`${API_BASE}${path}`, {
    method: init.method,
    headers: {
      "access-token": token,
      ...(init.body ? { "content-type": "application/json" } : {}),
    },
    body: init.body ? JSON.stringify(init.body) : undefined,
  });

  const text = await res.text();
  if (res.status === 401 && retry) {
    await getAccessToken(true);
    return call<T>(path, init, false);
  }
  if (!res.ok) throw new Error(`${res.status} ${text.slice(0, 500)}`);

  let parsed: any;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error(`reponse non JSON: ${text.slice(0, 300)}`);
  }

  const code = Number(parsed.code ?? -1);
  const message = String(parsed.message ?? parsed.msg ?? "");
  // L'API renvoie code 0 (ou 200 sur /oauth2) en cas de succes.
  if (code !== 0 && code !== 200) {
    if (/token/i.test(message) && retry) {
      await getAccessToken(true);
      return call<T>(path, init, false);
    }
    throw new Error(`code ${code}${message ? `: ${message}` : ""}`);
  }
  return { code, message, data: parsed.data as T };
}

/* -------------------------------------------------------------------------- */
/* Construction de la commande                                                 */
/* -------------------------------------------------------------------------- */

/** Indicatif telephonique par pays, pour les quelques marches livres. */
const DIAL_CODES: Record<string, string> = {
  FR: "+33",
  BE: "+32",
  CH: "+41",
  LU: "+352",
  DE: "+49",
  ES: "+34",
  IT: "+39",
  NL: "+31",
  PT: "+351",
  GB: "+44",
  US: "+1",
  CA: "+1",
};

/** Construit la charge utile "Auto Design Order" pour une commande payee. */
export function buildPayload(args: {
  reference: string;
  email: string;
  lines: OrderLine[];
  shipping: ShippingAddress;
}): FulfillmentPayload {
  const base = publicBase();
  const country = (args.shipping.country || "FR").toUpperCase();

  const designInfos = args.lines.map((line) => {
    const product = findProduct(line.slug);
    // printFile est deja une URL absolue (CDN) : CatKissFish la telecharge.
    const printFile = product ? printFileFor(product, line.colour) : "";
    const mockupUrl = `${base}/images/products/${line.slug}-${line.colour}.jpg`;
    return {
      styleCode: STYLE_CODE,
      customSku: `${line.slug}-${line.colour}-${line.size}`.toUpperCase(),
      color: COLOUR_MAP[line.colour] ?? "White",
      size: line.size,
      quantity: String(line.qty),
      mockupList: [{ printableDesignArea: PRINT_AREA, imageUrl: mockupUrl }],
      designList: [{ printableDesignArea: PRINT_AREA, imageUrl: printFile }],
    };
  });

  const address = [args.shipping.line1, args.shipping.line2].filter(Boolean).join(", ");

  return {
    platformOrderId: args.reference,
    ...(process.env.CATKISSFISH_SHIPPING_ID
      ? { shippingId: process.env.CATKISSFISH_SHIPPING_ID }
      : {}),
    userMessage: "",
    note: `Papillons des Sables — ${args.reference}`,
    designInfos,
    shippingAddress: {
      userName: args.shipping.name || args.email,
      countryAbbreviation: country,
      // CatKissFish exige une province/region : on retombe sur la ville.
      province: args.shipping.state || args.shipping.city,
      city: args.shipping.city,
      postalCode: args.shipping.postalCode,
      detailAddress: address,
      email: args.email,
      ...(args.shipping.phone
        ? { countryCode: DIAL_CODES[country] ?? "", phone: args.shipping.phone }
        : {}),
      remark: "",
    },
  };
}

export type FulfillmentResult =
  | { ok: true; supplierOrderId: string; status: string }
  | { ok: false; dryRun: boolean; error: string };

/** Transmet la commande au fournisseur. */
export async function submitOrder(payload: FulfillmentPayload): Promise<FulfillmentResult> {
  if (!isConfigured()) {
    return {
      ok: false,
      dryRun: true,
      error:
        "Identifiants CatKissFish absents — commande enregistree mais pas transmise au fournisseur.",
    };
  }

  try {
    const { data } = await call<any>("/open/api/order/create/auto/design/order", {
      method: "POST",
      body: payload,
    });
    // L'API renvoie data sous forme de tableau d'identifiants CatKissFish :
    // {"code":0,"message":"Order created successfully","data":["20260927…"]}
    let id = "";
    if (Array.isArray(data)) {
      id = String(data[0] ?? "");
    } else if (data && typeof data === "object") {
      const d = data as Record<string, any>;
      id = String(d.orderId ?? d.id ?? d.catkissfishOrderId ?? d.orderNo ?? "");
    } else if (data) {
      id = String(data);
    }
    return {
      ok: true,
      supplierOrderId: id || payload.platformOrderId,
      status: "transmise",
    };
  } catch (e) {
    return { ok: false, dryRun: false, error: e instanceof Error ? e.message : String(e) };
  }
}

/** Numeros de suivi d'une commande CatKissFish. */
export async function trackingFor(supplierOrderId: string) {
  const { data } = await call<
    { logisticName?: string; logisticKey?: string; logisticNumber?: string }[]
  >(`/open/api/order/query/order/tracking/number?id=${encodeURIComponent(supplierOrderId)}`, {
    method: "GET",
  });
  return (data ?? []).map((l) => ({
    carrier: l.logisticName ?? "",
    number: l.logisticNumber ?? "",
  }));
}

/* -------------------------------------------------------------------------- */
/* Webhooks fournisseur                                                        */
/* -------------------------------------------------------------------------- */

/**
 * Verifie la signature HMAC-SHA256 d'un webhook CatKissFish.
 * Sans secret configure, la verification est passee (le webhook reste
 * exploitable en integration).
 */
export async function verifyWebhook(rawBody: string, sign: string | undefined) {
  const secret = process.env.CATKISSFISH_WEBHOOK_SECRET;
  if (!secret) return true;
  if (!sign) return false;

  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const mac = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(rawBody));
  const expected = [...new Uint8Array(mac)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return expected.toLowerCase() === sign.trim().toLowerCase();
}

export function stateLabel(state: string | number | undefined) {
  return SUPPLIER_STATES[String(state ?? "")] ?? `statut ${state ?? "?"}`;
}
