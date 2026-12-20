import { useState } from "react";
import { Link } from "wouter";
import { CreditCard, Lock, Minus, Plus, Trash2 } from "lucide-react";
import { formatPrice, useCart } from "../lib/cart";
import { useCheckout, useQuote, useShopStatus } from "../queries/shop";
import { Button, Section } from "../components/bits";

export default function PanierPage() {
  const { items, setQty, remove } = useCart();
  const quote = useQuote(items);
  const status = useShopStatus();
  const checkout = useCheckout();
  const [email, setEmail] = useState("");
  const [note, setNote] = useState<string | null>(null);

  const lines = quote.data?.lines ?? [];

  if (!items.length) {
    return (
      <Section className="py-28 text-center">
        <p className="label">Panier</p>
        <h1 className="mt-5 text-[clamp(2rem,5vw,3rem)]">Il est encore vide.</h1>
        <p className="mx-auto mt-5 max-w-sm text-[0.95rem] text-graphite">
          Dix modèles vous attendent, en blanc et en noir.
        </p>
        <Link
          to="/boutique"
          className="mt-10 inline-flex h-12 items-center rounded-full bg-encre px-7 text-[0.9rem] text-creme transition-colors hover:bg-dore"
        >
          Aller à la boutique
        </Link>
      </Section>
    );
  }

  return (
    <Section className="pt-14 pb-24">
      <p className="label rise rise-1">Panier</p>
      <h1 className="rise rise-2 mt-5 text-[clamp(2.1rem,5vw,3.2rem)]">Votre commande</h1>

      <div className="mt-12 grid gap-14 lg:grid-cols-[1.4fr_1fr]">
        {/* Lignes */}
        <div className="rise rise-3 divide-y divide-filet/70 border-y border-filet/70">
          {lines.map((line) => (
            <div key={`${line.slug}-${line.colour}-${line.size}`} className="flex gap-5 py-6">
              <Link to={`/boutique/${line.slug}`} className="w-24 shrink-0 bg-creme sm:w-28">
                <img src={line.image} alt={line.name} className="aspect-[4/5] w-full object-cover" />
              </Link>

              <div className="flex flex-1 flex-col justify-between gap-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Link to={`/boutique/${line.slug}`} className="font-display text-[1.1rem]">
                      {line.name}
                    </Link>
                    <p className="mt-1 text-[0.82rem] capitalize text-graphite">
                      {line.colour} · taille {line.size}
                    </p>
                  </div>
                  <p className="shrink-0 text-[0.9rem] tabular-nums">
                    {formatPrice(line.lineTotalCents)}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-9 items-center rounded-full border border-filet">
                    <button
                      type="button"
                      aria-label="Moins"
                      onClick={() => setQty(line, line.qty - 1)}
                      className="flex h-9 w-9 items-center justify-center text-graphite hover:text-encre"
                    >
                      <Minus className="h-3 w-3" strokeWidth={1.5} />
                    </button>
                    <span className="w-6 text-center text-[0.85rem] tabular-nums">{line.qty}</span>
                    <button
                      type="button"
                      aria-label="Plus"
                      onClick={() => setQty(line, line.qty + 1)}
                      className="flex h-9 w-9 items-center justify-center text-graphite hover:text-encre"
                    >
                      <Plus className="h-3 w-3" strokeWidth={1.5} />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(line)}
                    className="flex items-center gap-1.5 text-[0.8rem] text-graphite hover:text-encre"
                  >
                    <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} /> Retirer
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Total */}
        <div className="rise rise-4">
          <div className="border border-filet/70 bg-creme p-7">
            <p className="label">Récapitulatif</p>

            <div className="mt-6 space-y-3 text-[0.9rem]">
              <div className="flex justify-between">
                <span className="text-graphite">Sous-total</span>
                <span className="tabular-nums">{formatPrice(quote.data?.subtotalCents ?? 0)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-graphite">Livraison suivie</span>
                <span className="tabular-nums">
                  {quote.data?.shippingCents
                    ? formatPrice(quote.data.shippingCents)
                    : "Offerte"}
                </span>
              </div>
              <div className="flex justify-between border-t border-filet pt-3 text-[1.05rem]">
                <span>Total</span>
                <span className="tabular-nums">{formatPrice(quote.data?.totalCents ?? 0)}</span>
              </div>
            </div>

            <form
              className="mt-7"
              onSubmit={(e) => {
                e.preventDefault();
                setNote(null);
                checkout.mutate(
                  { items: items as never, email, origin: window.location.origin },
                  {
                    onSuccess: (data) => {
                      if (data.checkoutUrl) window.location.href = data.checkoutUrl;
                      else window.location.href = `/commande/${data.reference}`;
                    },
                    onError: (err) =>
                      setNote(err instanceof Error ? err.message : "Le paiement a échoué."),
                  },
                );
              }}
            >
              <label className="label" htmlFor="email">
                Votre email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="vous@email.fr"
                className="mt-2 h-12 w-full border border-filet bg-sable px-4 text-[0.9rem] outline-none focus:border-encre"
              />
              <Button type="submit" disabled={checkout.isPending} className="mt-4 w-full">
                <CreditCard className="h-4 w-4" strokeWidth={1.5} />
                {checkout.isPending ? "Redirection…" : "Payer par carte"}
              </Button>
            </form>

            {note && <p className="mt-3 text-[0.82rem] text-dore">{note}</p>}

            <p className="mt-4 flex items-start gap-2 text-[0.78rem] text-graphite">
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
              Paiement traité par Stripe. Aucune donnée bancaire ne transite par ce site.
            </p>
            <p className="mt-2 text-[0.78rem] text-graphite">
              En payant, vous acceptez nos{" "}
              <Link to="/cgv" className="underline underline-offset-2 hover:text-encre">
                conditions générales de vente
              </Link>
              .
            </p>

            {status.data && !status.data.stripe && (
              <p className="mt-3 text-[0.78rem] text-dore">
                Mode test : les clés Stripe ne sont pas actives, la commande sera seulement
                enregistrée.
              </p>
            )}
          </div>

          <Link
            to="/boutique"
            className="mt-5 block text-center text-[0.85rem] text-graphite hover:text-encre"
          >
            Continuer mes achats
          </Link>
        </div>
      </div>
    </Section>
  );
}
