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
 * de 3127 x 4582 px. Rogner les marges transparentes, ajuster le motif
 * dans un carré de 2600 px sans déformation et le centrer en (1563.5, 2000).
 * Mockups : même gabarit de 640 px, centré en (768, 840), sur base 1536x2048.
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
  /** URL absolue du fichier d'impression 3127x4582 transparent (CDN), t-shirt blanc. */
  printFile: string;
  /** Variante du fichier pour t-shirt noir (couleurs adaptees au fond sombre). */
  printFileNoir?: string;
  /** Visuel du motif seul. */
  motif: string;
  /** Visuel du motif seul pour le t-shirt noir. */
  motifNoir?: string;
  colours: Colour[];
  collection: "Aquarelle" | "Graphique" | "Nature";
  featured?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    slug: "arc-en-ciel",
    name: "Arc-en-Ciel",
    tagline: "Toutes les nuances en vol",
    description:
      "Un papillon en plein envol, ailes degradees du jaune au violet, cerclees d'encre noire et traversees d'eclaboussures. Impression frontale centree.",
    priceCents: 3200,
    printFile: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2Fyldj3QYEr1UhaNFaw7jn0%2Farc-en-ciel-blanc-unified.png",
    printFileNoir: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2FwlgY4kOUANOFfahXb0pPr%2Farc-en-ciel-noir-unified.png",
    motif: "/images/products/arc-en-ciel-motif.jpg",
    colours: ["blanc", "noir"],
    collection: "Aquarelle",
    featured: true,
  },
  {
    slug: "bleu-morpho",
    name: "Ailes d’Encre",
    tagline: "Bleu sur blanc, orange sur noir",
    description:
      "Un papillon aux ailes déployées et aux coulures d’encre. Bleu électrique sur t-shirt blanc, orange lumineux sur t-shirt noir. Impression frontale centrée.",
    priceCents: 3200,
    printFile: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2F8s7fx3GIRG2hQqgnVfLpz%2Fbleu-morpho-blanc-unified.png",
    printFileNoir: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2F7LjNARCOFB5B4XZuEEDPo%2Fbleu-morpho-noir-unified.png",
    motif: "/images/products/bleu-morpho-motif.jpg",
    motifNoir: "/images/products/bleu-morpho-noir-motif.jpg",
    colours: ["blanc", "noir"],
    collection: "Aquarelle",
    featured: true,
  },
  {
    slug: "rose-eclat",
    name: "Éclat d’Ailes",
    tagline: "Magenta sur blanc, émeraude sur noir",
    description:
      "Deux ailes élancées, entre nervures fines et éclaboussures. Magenta sur t-shirt blanc, vert émeraude et contours clairs sur t-shirt noir.",
    priceCents: 3200,
    printFile: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2FQBblMim_utdsCNllmVrBX%2Frose-eclat-blanc-unified.png",
    printFileNoir: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2FrOdnbBAzYj7oesCFAzGa7%2Frose-eclat-noir-unified.png",
    motif: "/images/products/rose-eclat-motif.jpg",
    motifNoir: "/images/products/rose-eclat-noir-motif.jpg",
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
    printFile: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2FL56bGlWqsT6zY_rjsdB4f%2Fkaleidoscope-blanc-unified.png",
    printFileNoir: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2Fz7-6rg4a-WU0kKnO_SHrD%2Fkaleidoscope-noir-unified.png",
    motif: "/images/products/kaleidoscope-motif.jpg",
    colours: ["noir", "blanc"],
    collection: "Aquarelle",
    featured: true,
  },
  {
    slug: "vert-tendre",
    name: "Aquarelle Cuivrée",
    tagline: "Deux palettes, un même envol",
    description:
      "Un papillon de profil aux nervures délicates et aux longues coulures d’aquarelle. Vert amande et prune sur blanc ; cuivre, turquoise et traits clairs sur noir.",
    priceCents: 3200,
    printFile: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2FR7W1p1_p6bmau2hldfscQ%2Fvert-tendre-blanc-unified.png",
    printFileNoir: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2FN3d-cNkhPv6OdS4ix93s2%2Fvert-tendre-noir-unified.png",
    motif: "/images/products/vert-tendre-motif.jpg",
    motifNoir: "/images/products/vert-tendre-noir-motif.jpg",
    colours: ["blanc", "noir"],
    collection: "Nature",
    featured: true,
  },
  {
    slug: "mandala-safran",
    name: "Arabesque",
    tagline: "Safran sur blanc, turquoise sur noir",
    description:
      "Un papillon symétrique orné d’arabesques. Safran et orange sur t-shirt blanc ; turquoise et contours clairs sur t-shirt noir. Impression frontale centrée.",
    priceCents: 3200,
    printFile: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2F8glX2hkK54LPrNujYFV83%2Fmandala-safran-blanc-unified.png",
    printFileNoir: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2FbgYObv_gF_IjV-GuqW_oL%2Fmandala-safran-noir-unified.png",
    motif: "/images/products/mandala-safran-motif.jpg",
    motifNoir: "/images/products/mandala-safran-noir-motif.jpg",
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
    printFile: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2FB6i9jzZyKJWxPXvtH_ryv%2Faquarelle-corail-blanc-unified.png",
    printFileNoir: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2Fpm9ISeV_0rE4f3l-N4cGm%2Faquarelle-corail-noir-unified.png",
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
    printFile: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2FZWDpOY-awTNGCHkev3PKG%2Fprisme-pastel-blanc-unified.png",
    printFileNoir: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2Fk4ZSjXto1WFlrDnVpjJ1m%2Fprisme-pastel-noir-unified.png",
    motif: "/images/products/prisme-pastel-motif.jpg",
    colours: ["blanc", "noir"],
    collection: "Nature",
  },
  {
    slug: "ocelle",
    name: "Ocelle",
    tagline: "Le 88 sur les ailes",
    description:
      "Un Diaethria de profil, ailes rouge et creme marquees du chiffre 88. Étude naturaliste, impression frontale centrée.",
    priceCents: 3000,
    printFile: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2FJpuFOTz3ywlvY1fN0nvXk%2Focelle-blanc-unified.png",
    printFileNoir: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2FPk2IGaR_7Iof7HEP1DbR0%2Focelle-noir-unified.png",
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
    printFile: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2Ffmv0D0xUFZ-3o1MSv240F%2Ftrait-de-sable-blanc-unified.png",
    printFileNoir: "https://storage.googleapis.com/runable-templates/cli-uploads%2FqgmoXBdpis3HmJ2JIjc8wbrGmDOE0pj3%2FKcwrYe4Cw3WQNhmDj62TV%2Ftrait-de-sable-noir-unified.png",
    motif: "/images/products/trait-de-sable-motif.jpg",
    colours: ["blanc", "noir"],
    collection: "Graphique",
  },
];

export function mockup(slug: string, colour: Colour) {
  return `/images/products/${slug}-${colour}.jpg?v=20261005-unified`;
}

/** Fichier d'impression a envoyer pour une couleur de t-shirt. */
export function printFileFor(p: Product, colour: string) {
  return colour === "noir" && p.printFileNoir ? p.printFileNoir : p.printFile;
}

export function findProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

/** Vue publique d'un produit, images de mockup incluses. */
export function publicProduct(p: Product) {
  return {
    ...p,
    motifNoir: `${p.motifNoir ?? `/images/products/${p.slug}-noir-motif.jpg`}?v=20261005-unified`,
    images: p.colours.map((colour) => ({ colour, url: mockup(p.slug, colour) })),
  };
}

export type PublicProduct = ReturnType<typeof publicProduct>;

export const SHIPPING_CENTS = 490;
export const FREE_SHIPPING_FROM_CENTS = 7500;

export function shippingFor(subtotalCents: number) {
  return subtotalCents >= FREE_SHIPPING_FROM_CENTS ? 0 : SHIPPING_CENTS;
}
