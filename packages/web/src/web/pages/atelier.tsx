import { Link } from "wouter";
import { Section } from "../components/bits";

const STEPS = [
  {
    n: "01",
    title: "Le dessin",
    text: "Chaque papillon est une illustration originale : aquarelle humide pour les modèles les plus doux, trait vectoriel pour les modèles graphiques. Dix motifs, pas un de plus.",
  },
  {
    n: "02",
    title: "Le tissu",
    text: "Une seule coupe unisexe, col rond côtelé, coton peigné 180 g/m². Blanc naturel ou noir profond. Du S au XXL, taille normalement.",
  },
  {
    n: "03",
    title: "L'impression",
    text: "Impression numérique directe sur textile, à l'unité, après votre commande. Le motif est posé au centre du buste, 22 à 32 cm de large selon le dessin.",
  },
  {
    n: "04",
    title: "L'envoi",
    text: "Plié, glissé dans une pochette kraft recyclée, expédié en suivi depuis l'atelier de production. Comptez 5 à 9 jours au total.",
  },
];

export default function AtelierPage() {
  return (
    <div>
      <Section className="pt-14 pb-20">
        <div className="max-w-2xl">
          <p className="label rise rise-1">L'atelier</p>
          <h1 className="rise rise-2 mt-5 text-[clamp(2.3rem,5.5vw,3.6rem)]">
            Rien n'existe avant votre commande.
          </h1>
          <p className="rise rise-3 mt-6 text-[1.02rem] text-graphite">
            Papillons des Sables fonctionne en impression à la demande. Pas d'entrepôt, pas de
            surproduction, pas de soldes pour écouler des cartons. Vous commandez un motif, il est
            imprimé pour vous, puis envoyé.
          </p>
        </div>
      </Section>

      <Section className="pb-24">
        <div className="grid gap-px border border-filet/70 bg-filet/70 sm:grid-cols-2">
          {STEPS.map((s) => (
            <div key={s.n} className="bg-creme p-9">
              <p className="font-display text-[2rem] text-dore">{s.n}</p>
              <p className="font-display mt-4 text-[1.25rem]">{s.title}</p>
              <p className="mt-3 text-[0.92rem] text-graphite">{s.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="pb-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <img
            src="/images/products/kaleidoscope-noir.jpg"
            alt="T-shirt Kaléidoscope noir"
            className="w-full object-cover"
          />
          <div>
            <p className="label">Entretien</p>
            <h2 className="mt-4 text-[clamp(1.7rem,3.6vw,2.4rem)]">
              Lavez-le à l'envers, à 30°.
            </h2>
            <ul className="mt-7 space-y-3 text-[0.95rem] text-graphite">
              <li>— Lavage à 30° maximum, sur l'envers, avec des couleurs similaires.</li>
              <li>— Pas de sèche-linge, pas d'eau de javel, pas d'assouplissant sur le motif.</li>
              <li>— Repassage sur l'envers uniquement, jamais directement sur l'impression.</li>
            </ul>
            <Link
              to="/boutique"
              className="mt-10 inline-flex h-12 items-center rounded-full bg-encre px-7 text-[0.9rem] text-creme transition-colors hover:bg-dore"
            >
              Voir les modèles
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
}
