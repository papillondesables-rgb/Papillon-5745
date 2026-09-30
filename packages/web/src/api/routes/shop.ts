import { z } from "zod";
import { eq } from "drizzle-orm";
import { ORPCError } from "@orpc/server";
import { base } from "../__core/app";
import { db } from "../database";
import * as schema from "../database/schema";
import { PRODUCTS, SIZES, publicProduct, findProduct, FREE_SHIPPING_FROM_CENTS } from "../catalog";
import { cartItemSchema, priceCart, orderReference } from "../orders-shared";
import { getStripe, stripeEnabled } from "../payments/stripe";
import { isConfigured as supplierConfigured } from "../fulfillment/catkissfish";

export const shop = {
  /** Catalogue complet. */
  products: base.handler(() => ({
    products: PRODUCTS.map(publicProduct),
    sizes: SIZES,
    freeShippingFromCents: FREE_SHIPPING_FROM_CENTS,
  })),

  /** Une fiche produit + 3 suggestions. */
  product: base.input(z.object({ slug: z.string() })).handler(({ input }) => {
    const product = findProduct(input.slug);
    if (!product) throw new ORPCError("NOT_FOUND", { message: "Modèle introuvable" });
    const related = PRODUCTS.filter((p) => p.slug !== product.slug)
      .sort((a, b) => (a.collection === product.collection ? -1 : 0) - (b.collection === product.collection ? -1 : 0))
      .slice(0, 3)
      .map(publicProduct);
    return { product: publicProduct(product), related, sizes: SIZES };
  }),

  /** Etat de la boutique (paiement / fournisseur configures ?). */
  status: base.handler(() => ({
    stripe: stripeEnabled(),
    supplier: supplierConfigured(),
  })),

  /** Totaux recalcules cote serveur. */
  quote: base
    .input(z.object({ items: z.array(cartItemSchema) }))
    .handler(({ input }) => priceCart(input.items)),

  /** Cree la commande + la session de paiement Stripe. */
  checkout: base
    .input(
      z.object({
        items: z.array(cartItemSchema).min(1),
        email: z.string().email(),
        origin: z.string().url(),
      }),
    )
    .handler(async ({ input }) => {
      const { lines, subtotalCents, shippingCents, totalCents } = priceCart(input.items);
      if (!lines.length) throw new ORPCError("BAD_REQUEST", { message: "Panier vide" });

      const reference = orderReference();
      const [order] = await db
        .insert(schema.orders)
        .values({
          reference,
          email: input.email,
          itemsJson: JSON.stringify(lines),
          subtotalCents,
          shippingCents,
          totalCents,
          status: "pending",
        })
        .returning();

      if (!stripeEnabled()) {
        return {
          reference,
          orderId: order.id,
          checkoutUrl: null as string | null,
          message: "Paiement non configuré : commande enregistrée en attente.",
        };
      }

      const stripe = getStripe();
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        customer_email: input.email,
        client_reference_id: reference,
        metadata: { reference },
        line_items: [
          ...lines.map((line) => ({
            quantity: line.qty,
            price_data: {
              currency: "eur",
              unit_amount: line.priceCents,
              product_data: {
                name: `${line.name} — ${line.colour} · ${line.size}`,
                images: [`${input.origin}${line.image}`],
              },
            },
          })),
          ...(shippingCents
            ? [
                {
                  quantity: 1,
                  price_data: {
                    currency: "eur",
                    unit_amount: shippingCents,
                    product_data: { name: "Livraison suivie" },
                  },
                },
              ]
            : []),
        ],
        shipping_address_collection: {
          allowed_countries: ["FR", "BE", "CH", "LU", "DE", "ES", "IT", "NL", "PT", "CA", "US", "GB"],
        },
        phone_number_collection: { enabled: true },
        success_url: `${input.origin}/commande/${reference}?status=paid`,
        cancel_url: `${input.origin}/panier?status=cancelled`,
      });

      await db
        .update(schema.orders)
        .set({ stripeSessionId: session.id, updatedAt: new Date() })
        .where(eq(schema.orders.id, order.id));

      return {
        reference,
        orderId: order.id,
        checkoutUrl: session.url,
        message: null as string | null,
      };
    }),

  /** Suivi d'une commande par reference — synchronise l'etat depuis Stripe. */
  order: base.input(z.object({ reference: z.string() })).handler(async ({ input }) => {
    const [order] = await db
      .select()
      .from(schema.orders)
      .where(eq(schema.orders.reference, input.reference));
    if (!order) throw new ORPCError("NOT_FOUND", { message: "Commande introuvable" });

    let current = order;
    if (current.status === "pending" && current.stripeSessionId && stripeEnabled()) {
      const { syncFromSession } = await import("../payments/stripe");
      current = (await syncFromSession(current.stripeSessionId)) ?? current;
    }

    // Le webhook CatKissFish renseigne le suivi ; si on ne l'a pas encore,
    // on interroge le fournisseur directement (sans bloquer en cas d'echec).
    let carrier = current.trackingCarrier;
    let number = current.trackingNumber;
    if (!number && current.supplierOrderId && supplierConfigured()) {
      try {
        const { trackingFor } = await import("../fulfillment/catkissfish");
        const [first] = await trackingFor(current.supplierOrderId);
        if (first?.number) {
          carrier = first.carrier;
          number = first.number;
          await db
            .update(schema.orders)
            .set({ trackingCarrier: carrier, trackingNumber: number, updatedAt: new Date() })
            .where(eq(schema.orders.id, current.id));
        }
      } catch {
        /* suivi pas encore disponible */
      }
    }

    return {
      reference: current.reference,
      email: current.email,
      status: current.status,
      items: JSON.parse(current.itemsJson) as ReturnType<typeof priceCart>["lines"],
      subtotalCents: current.subtotalCents,
      shippingCents: current.shippingCents,
      totalCents: current.totalCents,
      supplierOrderId: current.supplierOrderId,
      supplierStatus: current.supplierStatus,
      trackingCarrier: carrier,
      trackingNumber: number,
      createdAt: current.createdAt,
    };
  }),

  /** Newsletter du pied de page. */
  subscribe: base
    .input(z.object({ email: z.string().email() }))
    .handler(async ({ input }) => {
      await db
        .insert(schema.subscribers)
        .values({ email: input.email.toLowerCase() })
        .onConflictDoNothing();
      return { ok: true };
    }),
};
