import { useEffect } from "react";
import { Link, useParams } from "wouter";
import { Check, Clock, Package } from "lucide-react";
import { useOrder } from "../queries/shop";
import { formatPrice, useCart } from "../lib/cart";
import { Loader, Section } from "../components/bits";

const LABELS: Record<string, { title: string; text: string }> = {
  pending: {
    title: "Paiement en cours de confirmation",
    text: "Nous attendons la validation de votre banque. Cette page se met à jour toute seule.",
  },
  paid: {
    title: "Merci, c'est payé.",
    text: "Votre commande part en production. Vous recevrez le numéro de suivi par email.",
  },
  fulfilled: {
    title: "Commande envoyée en production",
    text: "L'atelier a reçu vos fichiers d'impression. Expédition sous 5 à 9 jours.",
  },
};

export default function CommandePage() {
  const { reference = "" } = useParams<{ reference: string }>();
  const query = useOrder(reference);
  const { clear } = useCart();
  const status = query.data?.status;

  useEffect(() => {
    if (status === "paid" || status === "fulfilled") clear();
  }, [status]);

  if (query.isLoading) return <Loader label="Récupération de la commande…" />;

  if (query.isError || !query.data) {
    return (
      <Section className="py-28 text-center">
        <h1 className="text-[2rem]">Commande introuvable</h1>
        <p className="mt-4 text-[0.92rem] text-graphite">Référence : {reference}</p>
        <Link to="/suivi" className="label mt-8 inline-block hover:text-encre">
          Rechercher une commande
        </Link>
      </Section>
    );
  }

  const order = query.data;
  const copy = LABELS[order.status] ?? LABELS.pending;
  const done = order.status !== "pending";

  return (
    <Section className="pt-16 pb-28">
      <div className="mx-auto max-w-2xl">
        <div className="rise rise-1 flex items-center gap-3">
          <span
            className={`flex h-11 w-11 items-center justify-center rounded-full ${
              done ? "bg-encre text-creme" : "bg-creme text-graphite"
            }`}
          >
            {done ? (
              <Check className="h-5 w-5" strokeWidth={1.5} />
            ) : (
              <Clock className="h-5 w-5 animate-pulse" strokeWidth={1.5} />
            )}
          </span>
          <p className="label">Commande {order.reference}</p>
        </div>

        <h1 className="rise rise-2 mt-7 text-[clamp(2rem,4.8vw,3rem)]">{copy.title}</h1>
        <p className="rise rise-3 mt-5 text-[1rem] text-graphite">{copy.text}</p>
        <p className="rise rise-3 mt-2 text-[0.88rem] text-graphite">
          Confirmation envoyée à {order.email}
        </p>

        <div className="rise rise-4 mt-12 divide-y divide-filet/70 border-y border-filet/70">
          {order.items.map((line) => (
            <div key={`${line.slug}-${line.colour}-${line.size}`} className="flex gap-5 py-5">
              <div className="w-20 shrink-0 bg-creme">
                <img src={line.image} alt={line.name} className="aspect-[4/5] w-full object-cover" />
              </div>
              <div className="flex flex-1 items-start justify-between gap-4">
                <div>
                  <p className="font-display text-[1.05rem]">{line.name}</p>
                  <p className="mt-1 text-[0.82rem] capitalize text-graphite">
                    {line.colour} · taille {line.size} · ×{line.qty}
                  </p>
                </div>
                <p className="text-[0.9rem] tabular-nums">{formatPrice(line.lineTotalCents)}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 space-y-2 text-[0.9rem]">
          <div className="flex justify-between">
            <span className="text-graphite">Sous-total</span>
            <span className="tabular-nums">{formatPrice(order.subtotalCents)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-graphite">Livraison</span>
            <span className="tabular-nums">
              {order.shippingCents ? formatPrice(order.shippingCents) : "Offerte"}
            </span>
          </div>
          <div className="flex justify-between border-t border-filet pt-3 text-[1.05rem]">
            <span>Total</span>
            <span className="tabular-nums">{formatPrice(order.totalCents)}</span>
          </div>
        </div>

        {order.supplierStatus && order.supplierStatus !== "non_configure" && order.supplierStatus !== "erreur" && (
          <div className="mt-10 flex items-start gap-3 border border-filet/70 bg-creme p-6">
            <Package className="mt-0.5 h-4 w-4 shrink-0 text-dore" strokeWidth={1.4} />
            <div className="text-[0.88rem]">
              <p>Production</p>
              <p className="mt-1 text-graphite">
                {order.supplierStatus === "transmise"
                  ? "Votre t-shirt est en file d'impression."
                  : `État : ${order.supplierStatus}`}
              </p>
              {order.trackingNumber && (
                <p className="mt-2">
                  Colis {order.trackingCarrier ? `${order.trackingCarrier} ` : ""}
                  <span className="tabular-nums">{order.trackingNumber}</span>
                </p>
              )}
            </div>
          </div>
        )}

        <div className="mt-12 flex flex-wrap gap-4">
          <Link
            to="/boutique"
            className="inline-flex h-12 items-center rounded-full bg-encre px-7 text-[0.9rem] text-creme transition-colors hover:bg-dore"
          >
            Retour à la boutique
          </Link>
          <Link
            to="/suivi"
            className="inline-flex h-12 items-center rounded-full border border-filet px-7 text-[0.9rem] transition-colors hover:border-encre"
          >
            Suivre ma commande
          </Link>
        </div>
      </div>
    </Section>
  );
}
