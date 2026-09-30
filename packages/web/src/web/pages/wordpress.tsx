import { Download, FileJson, FileSpreadsheet } from "lucide-react";
import { useWordpressFeed } from "../queries/shop";
import { Section } from "../components/bits";

export default function WordpressPage() {
  const feed = useWordpressFeed();

  return (
    <Section className="pt-14 pb-28">
      <div className="max-w-2xl">
        <p className="label rise rise-1">Compatibilité</p>
        <h1 className="rise rise-2 mt-5 text-[clamp(2.1rem,5vw,3.3rem)]">
          Reprendre ce catalogue sous WordPress
        </h1>
        <p className="rise rise-3 mt-6 text-[1rem] text-graphite">
          La boutique tourne sur sa propre stack, mais le catalogue reste exportable tel quel vers
          WooCommerce : produits variables, variations taille × couleur, images et fichiers
          d'impression CatKissFish inclus en métadonnées.
        </p>
      </div>

      <div className="rise rise-4 mt-12 grid gap-px border border-filet/70 bg-filet/70 sm:grid-cols-2">
        <a
          href="/api/wordpress/products.csv"
          className="group bg-creme p-9 transition-colors hover:bg-sable"
        >
          <FileSpreadsheet className="h-5 w-5 text-dore" strokeWidth={1.4} />
          <p className="font-display mt-5 text-[1.2rem]">Export CSV WooCommerce</p>
          <p className="mt-3 text-[0.9rem] text-graphite">
            Format d'import natif de WooCommerce. Produits &gt; Importer &gt; choisir le fichier.
          </p>
          <span className="label mt-6 inline-flex items-center gap-2 group-hover:text-encre">
            <Download className="h-3.5 w-3.5" strokeWidth={1.5} /> Télécharger le CSV
          </span>
        </a>

        <a
          href="/api/wordpress/products.json"
          target="_blank"
          rel="noreferrer"
          className="group bg-creme p-9 transition-colors hover:bg-sable"
        >
          <FileJson className="h-5 w-5 text-dore" strokeWidth={1.4} />
          <p className="font-display mt-5 text-[1.2rem]">Payload API REST v3</p>
          <p className="mt-3 text-[0.9rem] text-graphite">
            À envoyer sur <span className="tabular-nums">/wp-json/wc/v3/products</span> pour créer
            le catalogue par API.
          </p>
          <span className="label mt-6 inline-flex items-center gap-2 group-hover:text-encre">
            <Download className="h-3.5 w-3.5" strokeWidth={1.5} /> Ouvrir le JSON
          </span>
        </a>
      </div>

      <div className="mt-10 border border-filet/70 p-8">
        <p className="label">Contenu de l'export</p>
        {feed.isLoading ? (
          <p className="mt-4 text-[0.9rem] text-graphite">Calcul du flux…</p>
        ) : (
          <div className="mt-5 flex flex-wrap gap-x-14 gap-y-5">
            <div>
              <p className="font-display text-[1.9rem]">{feed.data?.productCount ?? "—"}</p>
              <p className="label mt-1">produits</p>
            </div>
            <div>
              <p className="font-display text-[1.9rem]">{feed.data?.variationCount ?? "—"}</p>
              <p className="label mt-1">variations</p>
            </div>
            <div>
              <p className="font-display text-[1.9rem]">2</p>
              <p className="label mt-1">attributs</p>
            </div>
          </div>
        )}
        <p className="mt-7 max-w-2xl text-[0.88rem] text-graphite">
          Côté WordPress, le plugin « Catkissfish Integration for WooCommerce » lit la métadonnée
          <span className="tabular-nums"> _catkissfish_print_file </span>
          de chaque variation pour envoyer le bon fichier en production.
        </p>
      </div>
    </Section>
  );
}
