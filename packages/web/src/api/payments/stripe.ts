/**
 * Paiement par carte via Stripe Checkout.
 *
 * Config (.env) : STRIPE_SECRET_KEY, et STRIPE_WEBHOOK_SECRET pour verifier
 * le webhook `checkout.session.completed`. Sans webhook, la page de suivi de
 * commande synchronise l'etat directement depuis la session Stripe.
 */
import Stripe from "stripe";
import { eq } from "drizzle-orm";
import { db } from "../database";
import * as schema from "../database/schema";
import type { OrderLine } from "../orders-shared";
import { buildPayload, submitOrder, type ShippingAddress } from "../fulfillment/catkissfish";

let client: Stripe | null = null;

export function stripeEnabled() {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}

export function getStripe() {
  if (!client) {
    client = new Stripe(process.env.STRIPE_SECRET_KEY ?? "", {
      apiVersion: "2025-11-17.clover" as Stripe.LatestApiVersion,
    });
  }
  return client;
}

function addressFromSession(session: Stripe.Checkout.Session): ShippingAddress | null {
  const details =
    (session as unknown as { shipping_details?: Stripe.Checkout.Session.CollectedInformation["shipping_details"] })
      .shipping_details ?? session.collected_information?.shipping_details ?? null;
  const address = details?.address;
  if (!address) return null;
  return {
    name: details?.name ?? session.customer_details?.name ?? "",
    line1: address.line1 ?? "",
    line2: address.line2 ?? undefined,
    postalCode: address.postal_code ?? "",
    city: address.city ?? "",
    country: address.country ?? "FR",
    state: address.state ?? undefined,
    phone: session.customer_details?.phone ?? undefined,
  };
}

/** Marque la commande payee et la transmet a CatKissFish. */
export async function markPaidAndFulfil(session: Stripe.Checkout.Session) {
  const reference = session.client_reference_id ?? session.metadata?.reference;
  if (!reference) return null;

  const [order] = await db
    .select()
    .from(schema.orders)
    .where(eq(schema.orders.reference, reference));
  if (!order) return null;

  const shipping = addressFromSession(session);
  const paymentIntentId =
    typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id;

  await db
    .update(schema.orders)
    .set({
      status: "paid",
      stripePaymentIntentId: paymentIntentId ?? null,
      shippingJson: shipping ? JSON.stringify(shipping) : null,
      updatedAt: new Date(),
    })
    .where(eq(schema.orders.id, order.id));

  if (shipping) {
    const lines = JSON.parse(order.itemsJson) as OrderLine[];
    const payload = buildPayload({ reference, email: order.email, lines, shipping });
    const result = await submitOrder(payload);
    if (result.ok) {
      await db
        .update(schema.orders)
        .set({
          status: "fulfilled",
          supplierOrderId: result.supplierOrderId,
          supplierStatus: result.status,
          supplierError: null,
          updatedAt: new Date(),
        })
        .where(eq(schema.orders.id, order.id));
    } else {
      await db
        .update(schema.orders)
        .set({
          supplierStatus: result.dryRun ? "non_configure" : "erreur",
          supplierError: result.error,
          updatedAt: new Date(),
        })
        .where(eq(schema.orders.id, order.id));
    }
  }

  const [fresh] = await db
    .select()
    .from(schema.orders)
    .where(eq(schema.orders.id, order.id));
  return fresh ?? null;
}

/** Relit une session Stripe et applique son etat a la commande. */
export async function syncFromSession(sessionId: string) {
  const stripe = getStripe();
  const session = await stripe.checkout.sessions.retrieve(sessionId);
  if (session.payment_status !== "paid") return null;
  return markPaidAndFulfil(session);
}
