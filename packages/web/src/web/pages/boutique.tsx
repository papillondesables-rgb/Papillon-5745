import { useMemo, useState } from "react";
import { useProducts } from "../queries/shop";
import { Loader, ProductCard, Section } from "../components/bits";

const FILTERS = ["Tout", "Aquarelle", "Graphique", "Nature"] as const;

export default function BoutiquePage() {
  const query = useProducts();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("Tout");

  const products = useMemo(() => {
    const all = query.data?.products ?? [];
    return filter === "Tout" ? all : all.filter((p) => p.collection === filter);
  }, [query.data, filter]);

  return (
    <Section className="pt-14 pb-24">
      <div className="max-w-2xl">
        <p className="label rise rise-1">Le catalogue</p>
        <h1 className="rise rise-2 mt-5 text-[clamp(2.3rem,5.5vw,3.6rem)]">Dix papillons</h1>
        <p className="rise rise-3 mt-5 text-[1rem] text-graphite">
          Chaque modèle existe en blanc et en noir, du S au XXL, sur la même coupe unisexe.
          Survolez un visuel pour voir l'autre couleur.
        </p>
      </div>

      <div className="rise rise-4 mt-10 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`h-10 rounded-full px-5 text-[0.85rem] transition-colors ${
              filter === f
                ? "bg-encre text-creme"
                : "border border-filet text-graphite hover:border-encre hover:text-encre"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {query.isLoading ? (
        <Loader />
      ) : query.isError ? (
        <p className="mt-16 text-[0.9rem] text-graphite">
          Le catalogue n'a pas pu être chargé. Rechargez la page.
        </p>
      ) : (
        <div className="mt-14 grid gap-x-7 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      )}
    </Section>
  );
}
