/**
 * Catalogue produits de Papillons des Sables.
 *
 * Chaque produit = un design (fichier d'impression PNG) decline sur une coupe
 * unisexe en blanc et en noir.
 *
 * `printFile` est l'URL absolue du fichier d'impression que CatKissFish
 * telecharge lors du fulfillment. Ces fichiers sont herberges sur un CDN et
 * non dans public/ : ils doivent faire exactement 3127 x 4582 px (contrainte
 * du style T-Shirts7-1) et l'optimiseur d'assets du build redimensionne tout
 * ce qui depasse 2560 px. Pour regenerer un fichier : partir du motif de
 * /images/designs/, upscaler x3, puis le composer sur un canvas transparent
 * de 3127 x 4582 px (motif large de 2600 px, a 700 px du haut).
 */

export type Colour = "blanc" | "noir";
export const COLOURS: Colour[] = ["blanc", "noir"];
export const SIZES = ["S", "M", "L", "XL", "XXL"] as const;
export type Size = (typeof SIZES)[number];

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  priceCents: number;
  /** URL absolue du fichier d'impression 3127x4582 transparent (CDN). */
  printFile: string;
  /** Visuel du motif seul. */
  motif: string;
  colours: Colour[];
  collection: "Aquarelle" | "Graphique" | "Nature";
  featured?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    slug: "bleu-morpho",
    name: "Bleu Morpho",
    tagline: "Le bleu qui ne se fane pas",
    description:
      "Un morpho deployé, bleu electrique, dont les ailes se delitent en coulures d'encre. Impression frontale centree, format 30 x 22 cm.",
    priceCents: 3200,
    printFile: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2FO7pC6Ay-3aCyvH1YdGbRO%2Fbleu-morpho.png",
    motif: "/images/products/bleu-morpho-motif.jpg",
    colours: ["blanc", "noir"],
    collection: "Aquarelle",
    featured: true,
  },
  {
    slug: "rose-eclat",
    name: "Rose Éclat",
    tagline: "Magenta et éclaboussures",
    description:
      "Deux ailes magenta traversees de nervures noires, posees sur un envol d'eclaboussures. La piece la plus vive de la collection.",
    priceCents: 3200,
    printFile: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2F0Cv1z3LSs3DLBYFveezbX%2Frose-eclat.png",
    motif: "/images/products/rose-eclat-motif.jpg",
    colours: ["blanc", "noir"],
    collection: "Aquarelle",
    featured: true,
  },
  {
    slug: "kaleidoscope",
    name: "Kaléidoscope",
    tagline: "Toutes les couleurs à la fois",
    description:
      "Un papillon de profil ou chaque ecaille prend une couleur differente, degoulinant vers le bas du motif. Rendu maximal sur coton noir.",
    priceCents: 3400,
    printFile: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2FQ5vSEwsoZjdWMafJgcO2f%2Fkaleidoscope.png",
    motif: "/images/products/kaleidoscope-motif.jpg",
    colours: ["noir", "blanc"],
    collection: "Aquarelle",
    featured: true,
  },
  {
    slug: "vert-tendre",
    name: "Vert Tendre",
    tagline: "Aquarelle végétale",
    description:
      "Ailes vert amande et prune, traitees a l'aquarelle humide, avec de longues coulures verticales. Tres doux sur coton blanc.",
    priceCents: 3200,
    printFile: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2FMHi5zdOfLlAyO4yqN891q%2Fvert-tendre.png",
    motif: "/images/products/vert-tendre-motif.jpg",
    colours: ["blanc", "noir"],
    collection: "Nature",
    featured: true,
  },
  {
    slug: "emeraude-cuivree",
    name: "Émeraude Cuivrée",
    tagline: "Symétrie ornementale",
    description:
      "Un papillon symetrique aux arabesques cuivrees sur fond emeraude. Motif large, 32 cm d'envergure a l'impression.",
    priceCents: 3200,
    printFile: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2FA-YtCQ_2E6-MEsekh2qsb%2Femeraude-cuivree.png",
    motif: "/images/products/emeraude-cuivree-motif.jpg",
    colours: ["noir", "blanc"],
    collection: "Graphique",
  },
  {
    slug: "mandala-safran",
    name: "Mandala Safran",
    tagline: "Orange brûlé, trait fin",
    description:
      "Meme geometrie ornementale, traitee en safran et orange brule. Les nervures sont dessinees au trait fin, ligne par ligne.",
    priceCents: 3200,
    printFile: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2F32VWMtcGQ4rd51Wkg2dTJ%2Fmandala-safran.png",
    motif: "/images/products/mandala-safran-motif.jpg",
    colours: ["noir", "blanc"],
    collection: "Graphique",
  },
  {
    slug: "aquarelle-corail",
    name: "Aquarelle Corail",
    tagline: "Presque effacé",
    description:
      "Un papillon corail et poudre qui semble se dissoudre dans le tissu. Le motif le plus discret du catalogue.",
    priceCents: 3000,
    printFile: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2Fwf_Nit1_-iJDzA1596cq7%2Faquarelle-corail.png",
    motif: "/images/products/aquarelle-corail-motif.jpg",
    colours: ["blanc", "noir"],
    collection: "Aquarelle",
  },
  {
    slug: "prisme-pastel",
    name: "Prisme Pastel",
    tagline: "Ailes translucides",
    description:
      "Un papillon de trois quarts aux ailes translucides, turquoise, rose et jaune. Aquarelle legere, sans contour noir.",
    priceCents: 3000,
    printFile: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2FItpgh1Z4CDCXbEMEYMwTA%2Fprisme-pastel.png",
    motif: "/images/products/prisme-pastel-motif.jpg",
    colours: ["blanc", "noir"],
    collection: "Nature",
  },
  {
    slug: "ocelle",
    name: "Ocelle",
    tagline: "Le 88 sur les ailes",
    description:
      "Un Diaethria de profil, ailes rouge et creme marquees du chiffre 88. Etude naturaliste, impression petit format 22 cm.",
    priceCents: 3000,
    printFile: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2F8TkYDKVxlXwOWJg1MCpPi%2Focelle.png",
    motif: "/images/products/ocelle-motif.jpg",
    colours: ["blanc", "noir"],
    collection: "Nature",
  },
  {
    slug: "trait-de-sable",
    name: "Trait de Sable",
    tagline: "Une seule ligne",
    description:
      "Un papillon dessine d'un seul trait continu, comme trace dans le sable. Impression monochrome, encre unique.",
    priceCents: 2800,
    printFile: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2FqcFuJgq1pDMfB1nEauxfJ%2Ftrait-de-sable.png",
    motif: "/images/products/trait-de-sable-motif.jpg",
    colours: ["blanc", "noir"],
    collection: "Graphique",
  },
];

export function mockup(slug: string, colour: Colour) {
  return `/images/products/${slug}-${colour}.jpg`;
}

export function findProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

/** Vue publique d'un produit, images de mockup incluses. */
export function publicProduct(p: Product) {
  return {
    ...p,
    images: p.colours.map((colour) => ({ colour, url: mockup(p.slug, colour) })),
  };
}

export type PublicProduct = ReturnType<typeof publicProduct>;

export const SHIPPING_CENTS = 490;
export const FREE_SHIPPING_FROM_CENTS = 7500;

export function shippingFor(subtotalCents: number) {
  return subtotalCents >= FREE_SHIPPING_FROM_CENTS ? 0 : SHIPPING_CENTS;
}
