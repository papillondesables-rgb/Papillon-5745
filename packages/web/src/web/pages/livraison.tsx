import { Section } from "../components/bits";

const SIZES = [
  { size: "S", chest: "46 cm", length: "69 cm" },
  { size: "M", chest: "51 cm", length: "71 cm" },
  { size: "L", chest: "56 cm", length: "74 cm" },
  { size: "XL", chest: "61 cm", length: "76 cm" },
  { size: "XXL", chest: "66 cm", length: "79 cm" },
];

const FAQ = [
  {
    q: "Quels sont les délais ?",
    a: "Impression 2 à 4 jours ouvrés, puis 3 à 5 jours de transport en France métropolitaine. Comptez 7 à 12 jours pour le reste de l'Europe.",
  },
  {
    q: "Combien coûte la livraison ?",
    a: "4,90 € en envoi suivi, offerte à partir de 75 € d'achat. Un seul frais de port quel que soit le nombre d'articles.",
  },
  {
    q: "Où livrez-vous ?",
    a: "France, Belgique, Suisse, Luxembourg, Allemagne, Espagne, Italie, Pays-Bas, Portugal, Royaume-Uni, Canada et États-Unis.",
  },
  {
    q: "Puis-je échanger ou retourner un article ?",
    a: "Oui. Vous disposez de 14 jours après réception pour exercer votre droit de rétractation, sur un article non porté et non lavé. Les frais de retour sont à votre charge ; le remboursement intervient sous 14 jours. Un échange de taille est aussi possible. Détails dans nos CGV.",
  },
  {
    q: "Et si l'impression est défectueuse ?",
    a: "Envoyez une photo à bonjour@papillonsdessables.fr : nous réimprimons et réexpédions à nos frais, sans retour à effectuer.",
  },
  {
    q: "Comment se passe le paiement ?",
    a: "Par carte bancaire via Stripe Checkout. Le site ne voit ni ne stocke jamais vos données bancaires.",
  },
];

export default function LivraisonPage() {
  return (
    <div>
      <Section className="pt-14 pb-20">
        <div className="max-w-2xl">
          <p className="label rise rise-1">Informations</p>
          <h1 className="rise rise-2 mt-5 text-[clamp(2.3rem,5.5vw,3.6rem)]">
            Livraison, tailles & retours
          </h1>
        </div>
      </Section>

      <Section className="pb-20">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <div className="rise rise-3">
            <p className="label">Guide des tailles</p>
            <p className="mt-3 text-[0.9rem] text-graphite">
              Coupe unisexe droite. Mesures à plat, tolérance 2 cm.
            </p>
            <table className="mt-6 w-full border-collapse text-[0.9rem]">
              <thead>
                <tr className="border-b border-filet text-left">
                  <th className="label py-3 font-normal">Taille</th>
                  <th className="label py-3 font-normal">1/2 poitrine</th>
                  <th className="label py-3 font-normal">Longueur</th>
                </tr>
              </thead>
              <tbody>
                {SIZES.map((r) => (
                  <tr key={r.size} className="border-b border-filet/60">
                    <td className="py-3">{r.size}</td>
                    <td className="py-3 tabular-nums text-graphite">{r.chest}</td>
                    <td className="py-3 tabular-nums text-graphite">{r.length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rise rise-4">
            <p className="label">Questions fréquentes</p>
            <div className="mt-6 divide-y divide-filet/70 border-y border-filet/70">
              {FAQ.map((item) => (
                <details key={item.q} className="group py-5">
                  <summary className="cursor-pointer list-none text-[1rem] marker:hidden">
                    <span className="font-display">{item.q}</span>
                  </summary>
                  <p className="mt-3 max-w-xl text-[0.92rem] text-graphite">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
