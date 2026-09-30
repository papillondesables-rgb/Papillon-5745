import { Link } from "wouter";
import { ArrowRight, Leaf, PackageCheck, Printer } from "lucide-react";
import { useProducts } from "../queries/shop";
import { Loader, ProductCard, Section } from "../components/bits";
import { formatPrice } from "../lib/cart";

const STEPS = [
  {
    icon: Printer,
    title: "Imprimé à la commande",
    text: "Aucun stock. Votre t-shirt est imprimé à l'unité après paiement, en impression numérique directe sur coton.",
  },
  {
    icon: Leaf,
    title: "Coton peigné 180 g",
    text: "Une seule coupe unisexe, col rond, épaules montées. Blanc naturel ou noir profond, du S au XXL.",
  },
  {
    icon: PackageCheck,
    title: "Expédié sous 5 à 9 jours",
    text: "Production puis envoi suivi depuis l'atelier partenaire. Livraison offerte dès 75 €.",
  },
];

export default function IndexPage() {
  const query = useProducts();
  const products = query.data?.products ?? [];
  const featured = products.filter((p) => p.featured).slice(0, 4);
  const hero = products[0];

  return (
    <div>
      {/* Hero */}
      <Section className="pt-14 pb-24 lg:pt-24">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <p className="label rise rise-1">Collection Printemps · Impression à la demande</p>
            <h1 className="rise rise-2 mt-6 text-[clamp(2.7rem,7vw,5.1rem)]">
              Des papillons
              <br />
              posés sur du coton.
            </h1>
            <p className="rise rise-3 mt-7 max-w-md text-[1.02rem] text-graphite">
              Dix illustrations originales, aquarelle et trait graphique, imprimées une par une sur
              un t-shirt unisexe. Rien n'est produit avant que vous ne le commandiez.
            </p>
            <div className="rise rise-4 mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/boutique"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-encre px-7 text-[0.9rem] text-creme transition-colors hover:bg-dore"
              >
                Voir les dix modèles
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <Link to="/atelier" className="text-[0.9rem] text-graphite underline-offset-4 hover:underline">
                Comment c'est fabriqué
              </Link>
            </div>
            <p className="rise rise-5 mt-10 text-[0.82rem] text-graphite">
              Paiement sécurisé Stripe · Livraison offerte dès{" "}
              {formatPrice(query.data?.freeShippingFromCents ?? 7500)}
            </p>
          </div>

          <div className="rise rise-3 relative">
            <div className="absolute -inset-6 -z-10 rounded-[999px] bg-creme/70 blur-2xl" />
            {hero ? (
              <img
                src={hero.images[0]?.url}
                alt={`T-shirt ${hero.name}`}
                className="w-full object-cover"
              />
            ) : (
              <div className="aspect-[4/5] w-full animate-pulse bg-creme" />
            )}
            {hero && (
              <Link
                to={`/boutique/${hero.slug}`}
                className="absolute bottom-5 left-5 rounded-full bg-sable/90 px-5 py-2.5 text-[0.82rem] backdrop-blur-sm transition-colors hover:bg-sable"
              >
                {hero.name} — {formatPrice(hero.priceCents)}
              </Link>
            )}
          </div>
        </div>
      </Section>

      {/* Bandeau défilant */}
      <div className="overflow-hidden border-y border-filet/70 bg-creme py-4">
        <div className="mx-auto flex max-w-[1240px] flex-wrap justify-center gap-x-10 gap-y-2 px-6 text-center">
          {["Aquarelle", "Graphique", "Nature", "Coupe unisexe", "S → XXL", "Blanc & noir"].map(
            (word) => (
              <span key={word} className="label">
                {word}
              </span>
            ),
          )}
        </div>
      </div>

      {/* Sélection */}
      <Section className="py-24">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="label">La sélection</p>
            <h2 className="mt-4 text-[clamp(1.9rem,4vw,2.9rem)]">Quatre pour commencer</h2>
          </div>
          <Link
            to="/boutique"
            className="hidden shrink-0 items-center gap-2 text-[0.9rem] text-graphite hover:text-encre md:inline-flex"
          >
            Tout voir <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </div>

        {query.isLoading ? (
          <Loader />
        ) : (
          <div className="mt-12 grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        )}
      </Section>

      {/* Fabrication */}
      <Section className="pb-24">
        <div className="grid gap-px overflow-hidden border border-filet/70 bg-filet/70 md:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="bg-creme p-9">
              <Icon className="h-5 w-5 text-dore" strokeWidth={1.4} />
              <p className="font-display mt-5 text-[1.15rem]">{title}</p>
              <p className="mt-3 text-[0.9rem] text-graphite">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Manifeste */}
      <Section className="pb-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="label">Le parti pris</p>
          <p className="font-display mt-6 text-[clamp(1.5rem,3.4vw,2.2rem)] leading-[1.25]">
            « Un motif, une coupe, deux couleurs. On préfère dix bons dessins à trois cents
            références qui dorment dans un carton. »
          </p>
          <Link
            to="/boutique"
            className="mt-10 inline-flex h-12 items-center gap-2 rounded-full border border-filet px-7 text-[0.9rem] transition-colors hover:border-encre"
          >
            Choisir un papillon
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </div>
      </Section>
    </div>
  );
}
