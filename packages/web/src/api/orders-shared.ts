import { z } from "zod";
import { COLOURS, SIZES, PRODUCTS, findProduct, shippingFor, mockup, type Colour } from "./catalog";

export const cartItemSchema = z.object({
  slug: z.string(),
  colour: z.enum(COLOURS as [string, ...string[]]),
  size: z.enum(SIZES),
  qty: z.number().int().min(1).max(10),
});

export type CartItem = z.infer<typeof cartItemSchema>;

export interface OrderLine extends CartItem {
  name: string;
  priceCents: number;
  lineTotalCents: number;
  image: string;
}

/** Recalcule les prix cote serveur — le panier client n'est jamais source de verite. */
export function priceCart(items: CartItem[]) {
  const lines: OrderLine[] = [];
  for (const item of items) {
    const product = findProduct(item.slug);
    if (!product) continue;
    if (!product.colours.includes(item.colour as any)) continue;
    lines.push({
      ...item,
      name: product.name,
      priceCents: product.priceCents,
      lineTotalCents: product.priceCents * item.qty,
      image: mockup(product.slug, item.colour as Colour),
    });
  }
  const subtotalCents = lines.reduce((sum, l) => sum + l.lineTotalCents, 0);
  const shippingCents = lines.length ? shippingFor(subtotalCents) : 0;
  return { lines, subtotalCents, shippingCents, totalCents: subtotalCents + shippingCents };
}

export function orderReference() {
  const stamp = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `PDS-${stamp}-${rand}`;
}

export const CATALOGUE_SIZE = PRODUCTS.length;
