import type { RouterClient } from "@orpc/server";
import { createApp } from "./__core/app";
import { ping } from "./routes/ping";
import { shop } from "./routes/shop";
import { wordpress } from "./routes/wordpress";

// API features are oRPC procedures, one file per feature in ./routes/,
// composed into this router — typed end-to-end via the clients
// (web: src/web/lib/api.ts, mobile: lib/api.ts).
export const router = {
  ping,
  shop,
  wordpress,
};

export type AppRouter = typeof router;
/** Typed client for the router — used by the web and mobile api clients. */
export type AppRouterClient = RouterClient<AppRouter>;

const app = createApp(router);

/** Webhook Stripe — confirme le paiement et declenche le fulfillment. */
app.post("/api/webhooks/stripe", async (c) => {
  const { getStripe, stripeEnabled, markPaidAndFulfil } = await import("./payments/stripe");
  if (!stripeEnabled()) return c.json({ error: "stripe_not_configured" }, 400);

  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const raw = await c.req.text();
  const stripe = getStripe();

  let event: import("stripe").Stripe.Event;
  try {
    if (secret) {
      const signature = c.req.header("stripe-signature") ?? "";
      event = await stripe.webhooks.constructEventAsync(raw, signature, secret);
    } else {
      event = JSON.parse(raw) as import("stripe").Stripe.Event;
    }
  } catch (e) {
    return c.json({ error: e instanceof Error ? e.message : "invalid_payload" }, 400);
  }

  if (event.type === "checkout.session.completed") {
    await markPaidAndFulfil(event.data.object as import("stripe").Stripe.Checkout.Session);
  }
  return c.json({ received: true }, 200);
});

/**
 * Webhook CatKissFish — met a jour le statut fournisseur et le suivi colis.
 * Evenements : ORDER_STATE_UPDATE, SHIPPING_INFO_UPDATE.
 */
app.post("/api/webhooks/fulfillment", async (c) => {
  const { verifyWebhook, stateLabel } = await import("./fulfillment/catkissfish");
  const { db } = await import("./database");
  const schema = await import("./database/schema");
  const { eq } = await import("drizzle-orm");

  const raw = await c.req.text();
  if (!(await verifyWebhook(raw, c.req.header("X-Sign")))) {
    return c.json({ code: 1, message: "bad signature" }, 401);
  }

  let body: any;
  try {
    body = JSON.parse(raw);
  } catch {
    return c.json({ code: 1, message: "invalid json" }, 400);
  }

  const eventType = c.req.header("X-Event-Type") ?? body.eventType;
  const entries: any[] = Array.isArray(body.list) ? body.list : [body];

  for (const entry of entries) {
    const reference = entry.platformOrderId ?? body.platformOrderId;
    if (!reference) continue;

    const patch: Record<string, unknown> = { updatedAt: new Date() };
    if (eventType === "SHIPPING_INFO_UPDATE") {
      patch.trackingCarrier = entry.logisticName ?? null;
      patch.trackingNumber = entry.logisticNumber ?? null;
      patch.supplierStatus = "expediee";
    } else {
      patch.supplierStatus = stateLabel(entry.state);
      if (entry.catkissfishOrderId) patch.supplierOrderId = String(entry.catkissfishOrderId);
    }

    await db.update(schema.orders).set(patch).where(eq(schema.orders.reference, String(reference)));
  }

  return c.json({ code: 0, message: "success" }, 200);
});

/**
 * Flux produits WordPress / WooCommerce.
 * Permet d'importer le catalogue dans une installation WordPress existante
 * (WP All Import, WooCommerce CSV importer, ou le plugin CatKissFish).
 */
app.get("/api/wordpress/products.csv", async (c) => {
  const { productsCsv } = await import("./routes/wordpress");
  const origin = new URL(c.req.url).origin;
  return c.text(productsCsv(origin), 200, {
    "content-type": "text/csv; charset=utf-8",
    "content-disposition": 'attachment; filename="papillons-des-sables-woocommerce.csv"',
  });
});

app.get("/api/wordpress/products.json", async (c) => {
  const { productsWooJson } = await import("./routes/wordpress");
  const origin = new URL(c.req.url).origin;
  return c.json(productsWooJson(origin), 200);
});

export default app;
