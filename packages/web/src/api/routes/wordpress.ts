import { base } from "../__core/app";
import { PRODUCTS, SIZES, mockup, printFileFor } from "../catalog";

/**
 * Compatibilite WordPress / WooCommerce.
 *
 * Le catalogue est expose dans le format d'import WooCommerce (CSV produit
 * variable + variations) et en JSON compatible avec l'API REST WooCommerce
 * (`POST /wp-json/wc/v3/products`). On peut donc reprendre exactement le meme
 * catalogue dans une installation WordPress, et y brancher le plugin officiel
 * plugin de production pour le fulfillment.
 */

function euros(cents: number) {
  return (cents / 100).toFixed(2);
}

function csvEscape(value: string) {
  return `"${value.replace(/"/g, '""')}"`;
}

/** CSV au format d'import natif WooCommerce (produits variables + variations). */
export function productsCsv(origin: string) {
  const headers = [
    "ID",
    "Type",
    "SKU",
    "Name",
    "Published",
    "Visibility in catalog",
    "Short description",
    "Description",
    "Tax status",
    "In stock?",
    "Backorders allowed?",
    "Weight (kg)",
    "Regular price",
    "Categories",
    "Tags",
    "Images",
    "Parent",
    "Attribute 1 name",
    "Attribute 1 value(s)",
    "Attribute 1 visible",
    "Attribute 1 global",
    "Attribute 2 name",
    "Attribute 2 value(s)",
    "Attribute 2 visible",
    "Attribute 2 global",
    "Meta: _pds_print_file",
  ];

  const rows: string[][] = [];

  for (const p of PRODUCTS) {
    const images = p.colours.map((c) => `${origin}${mockup(p.slug, c)}`).join(", ");
    rows.push([
      "",
      "variable",
      `PDS-${p.slug.toUpperCase()}`,
      p.name,
      "1",
      "visible",
      p.tagline,
      p.description,
      "taxable",
      "1",
      "0",
      "0.18",
      "",
      `T-shirts > ${p.collection}`,
      "papillon, impression à la demande",
      images,
      "",
      "Taille",
      SIZES.join(", "),
      "1",
      "1",
      "Couleur",
      p.colours.join(", "),
      "1",
      "1",
      p.printFile,
    ]);

    for (const colour of p.colours) {
      for (const size of SIZES) {
        rows.push([
          "",
          "variation",
          `PDS-${p.slug.toUpperCase()}-${colour.toUpperCase()}-${size}`,
          `${p.name} — ${colour} ${size}`,
          "1",
          "visible",
          "",
          "",
          "taxable",
          "1",
          "0",
          "0.18",
          euros(p.priceCents),
          "",
          "",
          `${origin}${mockup(p.slug, colour)}`,
          `PDS-${p.slug.toUpperCase()}`,
          "Taille",
          size,
          "1",
          "1",
          "Couleur",
          colour,
          "1",
          "1",
          printFileFor(p, colour),
        ]);
      }
    }
  }

  return [headers, ...rows].map((r) => r.map(csvEscape).join(",")).join("\n");
}

/** Payload compatible API REST WooCommerce v3 (`/wp-json/wc/v3/products`). */
export function productsWooJson(origin: string) {
  return PRODUCTS.map((p) => ({
    name: p.name,
    slug: p.slug,
    type: "variable",
    status: "publish",
    short_description: p.tagline,
    description: p.description,
    sku: `PDS-${p.slug.toUpperCase()}`,
    regular_price: euros(p.priceCents),
    categories: [{ name: "T-shirts" }, { name: p.collection }],
    images: p.colours.map((colour, i) => ({
      src: `${origin}${mockup(p.slug, colour)}`,
      alt: `${p.name} — t-shirt ${colour}`,
      position: i,
    })),
    attributes: [
      { name: "Taille", visible: true, variation: true, options: [...SIZES] },
      { name: "Couleur", visible: true, variation: true, options: p.colours },
    ],
    meta_data: [
      { key: "_pds_print_file", value: p.printFile },
      { key: "_pds_print_placement", value: "front" },
    ],
    variations: p.colours.flatMap((colour) =>
      SIZES.map((size) => ({
        sku: `PDS-${p.slug.toUpperCase()}-${colour.toUpperCase()}-${size}`,
        regular_price: euros(p.priceCents),
        attributes: [
          { name: "Taille", option: size },
          { name: "Couleur", option: colour },
        ],
        meta_data: [
          { key: "_pds_print_file", value: printFileFor(p, colour) },
          { key: "_pds_print_placement", value: "front" },
        ],
      })),
    ),
  }));
}

export const wordpress = {
  /** Metadonnees du flux d'export, affichees sur la page /wordpress. */
  feed: base.handler(() => ({
    csvUrl: "/api/wordpress/products.csv",
    jsonUrl: "/api/wordpress/products.json",
    productCount: PRODUCTS.length,
    variationCount: PRODUCTS.reduce((n, p) => n + p.colours.length * SIZES.length, 0),
  })),
};
