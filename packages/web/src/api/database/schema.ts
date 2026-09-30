import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

/**
 * Commandes de la boutique. Une commande = un paiement Stripe + un envoi
 * chez le fournisseur print-on-demand (CatKissFish).
 */
export const orders = sqliteTable("orders", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  reference: text("reference").notNull().unique(),
  email: text("email").notNull(),
  /** Lignes de commande serialisees: [{ slug, name, colour, size, qty, priceCents }] */
  itemsJson: text("items_json").notNull(),
  subtotalCents: integer("subtotal_cents").notNull(),
  shippingCents: integer("shipping_cents").notNull(),
  totalCents: integer("total_cents").notNull(),
  currency: text("currency").notNull().default("eur"),
  /** pending | paid | fulfilled | failed */
  status: text("status").notNull().default("pending"),
  stripeSessionId: text("stripe_session_id"),
  stripePaymentIntentId: text("stripe_payment_intent_id"),
  /** Adresse de livraison serialisee, renseignee apres paiement. */
  shippingJson: text("shipping_json"),
  /** Identifiant de la commande cote CatKissFish, une fois transmise. */
  supplierOrderId: text("supplier_order_id"),
  supplierStatus: text("supplier_status"),
  supplierError: text("supplier_error"),
  /** Suivi colis, renseigne par le webhook CatKissFish. */
  trackingCarrier: text("tracking_carrier"),
  trackingNumber: text("tracking_number"),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

/** Inscriptions a la newsletter depuis le pied de page. */
export const subscribers = sqliteTable("subscribers", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  email: text("email").notNull().unique(),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});
