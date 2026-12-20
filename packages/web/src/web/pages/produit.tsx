import { useEffect, useState } from "react";
import { Link, useParams } from "wouter";
import { ArrowLeft, Minus, Plus, ShoppingBag, Truck } from "lucide-react";
import { useProduct } from "../queries/shop";
import { formatPrice, useCart } from "../lib/cart";
import { Button, Loader, ProductCard, Section } from "../components/bits";

export default function ProduitPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const query = useProduct(slug);
  const { add } = useCart();

  const [colour, setColour] = useState<string | null>(null);
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);

  const product = query.data?.product;
  const sizes = query.data?.sizes ?? [];

  useEffect(() => {
    if (product) {
      setColour(product.colours[0] ?? null);
      setSize(null);
      setQty(1);
    }
  }, [product?.slug]);

  if (query.isLoading) return <Loader label="Chargement du modèle…" />;

  if (query.isError || !product) {
    return (
      <Section className="py-28 text-center">
        <h1 className="text-[2rem]">Modèle introuvable</h1>
        <Link to="/boutique" className="label mt-6 inline-block hover:text-encre">
          Retour à la boutique
        </Link>
      </Section>
    );
  }

  const active = product.images.find((i) => i.colour === colour) ?? product.images[0];

  return (
    <div>
      <Section className="pt-8 pb-24">
        <Link
          to="/boutique"
          className="label inline-flex items-center gap-2 hover:text-encre"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} /> Boutique
        </Link>

        <div className="mt-8 grid gap-14 lg:grid-cols-[1.1fr_1fr]">
          {/* Visuels */}
          <div className="rise rise-1">
            <div className="bg-creme">
              <img
                src={active?.url}
                alt={`T-shirt ${product.name} ${active?.colour}`}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3">
              {product.images.map((img) => (
                <button
                  key={img.colour}
                  type="button"
                  onClick={() => setColour(img.colour)}
                  className={`bg-creme transition-opacity ${
                    img.colour === colour ? "ring-1 ring-encre" : "opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={img.url} alt={img.colour} className="aspect-square w-full object-cover" />
                </button>
              ))}
              <div className="bg-creme">
                <img
                  src={colour === "noir" ? product.motifNoir : product.motif}
                  alt={`Motif ${product.name}`}
                  className="aspect-square w-full object-contain p-2"
                />
              </div>
            </div>
          </div>

          {/* Achat */}
          <div className="rise rise-2 lg:pt-4">
            <p className="label">{product.collection}</p>
            <h1 className="mt-4 text-[clamp(2.1rem,4.6vw,3rem)]">{product.name}</h1>
            <p className="mt-3 text-[1rem] text-graphite">{product.tagline}</p>
            <p className="mt-7 text-[1.35rem] tabular-nums">{formatPrice(product.priceCents)}</p>

            <p className="mt-8 max-w-md text-[0.95rem] text-graphite">{product.description}</p>

            {/* Couleur */}
            <div className="mt-10">
              <p className="label">Couleur</p>
              <div className="mt-3 flex gap-2">
                {product.colours.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColour(c)}
                    className={`flex h-10 items-center gap-2.5 rounded-full border px-4 text-[0.85rem] capitalize transition-colors ${
                      colour === c ? "border-encre" : "border-filet text-graphite hover:border-encre"
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-filet"
                      style={{ background: c === "noir" ? "#141414" : "#FFFFFF" }}
                    />
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Taille */}
            <div className="mt-7">
              <div className="flex items-baseline justify-between">
                <p className="label">Taille</p>
                <Link to="/livraison" className="text-[0.8rem] text-graphite hover:text-encre">
                  Guide des tailles
                </Link>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`h-11 w-14 rounded-full border text-[0.85rem] transition-colors ${
                      size === s ? "border-encre bg-encre text-creme" : "border-filet hover:border-encre"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantité + ajout */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <div className="flex h-12 items-center rounded-full border border-filet">
                <button
                  type="button"
                  aria-label="Retirer"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="flex h-12 w-11 items-center justify-center text-graphite hover:text-encre"
                >
                  <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
                <span className="w-7 text-center text-[0.9rem] tabular-nums">{qty}</span>
                <button
                  type="button"
                  aria-label="Ajouter"
                  onClick={() => setQty((q) => Math.min(10, q + 1))}
                  className="flex h-12 w-11 items-center justify-center text-graphite hover:text-encre"
                >
                  <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
              </div>

              <Button
                disabled={!size || !colour}
                onClick={() => {
                  if (size && colour) add({ slug: product.slug, colour, size, qty });
                }}
                className="flex-1 sm:flex-none"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
                {size ? "Ajouter au panier" : "Choisissez une taille"}
              </Button>
            </div>

            <div className="mt-8 flex items-start gap-3 border-t border-filet/70 pt-6 text-[0.85rem] text-graphite">
              <Truck className="mt-0.5 h-4 w-4 shrink-0 text-dore" strokeWidth={1.4} />
              <p>
                Imprimé à la commande puis expédié en 5 à 9 jours. Livraison suivie offerte dès 75 €
                d'achat. Échange de taille accepté 14 jours.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Suggestions */}
      {query.data?.related?.length ? (
        <Section className="pb-28">
          <p className="label">Dans le même esprit</p>
          <div className="mt-10 grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {query.data.related.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </Section>
      ) : null}
    </div>
  );
}
