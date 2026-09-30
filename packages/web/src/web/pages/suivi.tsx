import { useState } from "react";
import { useLocation } from "wouter";
import { Search } from "lucide-react";
import { Button, Section } from "../components/bits";

export default function SuiviPage() {
  const [, navigate] = useLocation();
  const [reference, setReference] = useState("");

  return (
    <Section className="pt-16 pb-28">
      <div className="mx-auto max-w-lg">
        <p className="label rise rise-1">Suivi</p>
        <h1 className="rise rise-2 mt-5 text-[clamp(2rem,4.8vw,3rem)]">Où en est ma commande ?</h1>
        <p className="rise rise-3 mt-5 text-[0.98rem] text-graphite">
          Entrez la référence reçue par email, de la forme <span className="tabular-nums">PDS-XXXX-XXXX</span>.
        </p>

        <form
          className="rise rise-4 mt-9"
          onSubmit={(e) => {
            e.preventDefault();
            const ref = reference.trim().toUpperCase();
            if (ref) navigate(`/commande/${ref}`);
          }}
        >
          <input
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder="PDS-…"
            className="h-12 w-full border border-filet bg-creme px-4 text-[0.95rem] tracking-wide outline-none focus:border-encre"
          />
          <Button type="submit" disabled={!reference.trim()} className="mt-4 w-full">
            <Search className="h-4 w-4" strokeWidth={1.5} />
            Voir ma commande
          </Button>
        </form>

        <p className="mt-8 text-[0.85rem] text-graphite">
          Référence perdue ? Écrivez à bonjour@papillonsdessables.fr avec l'email utilisé lors de
          l'achat.
        </p>
      </div>
    </Section>
  );
}
