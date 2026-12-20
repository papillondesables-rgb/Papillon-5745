import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Check, Menu, ShoppingBag, X } from "lucide-react";
import { useCart } from "../lib/cart";
import { useSubscribe } from "../queries/shop";

const NAV = [
  { href: "/boutique", label: "Boutique" },
  { href: "/atelier", label: "L'atelier" },
  { href: "/livraison", label: "Livraison" },
];

export function Header() {
  const { count, justAdded } = useCart();
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => setOpen(false), [location]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-filet/70 bg-sable/85 backdrop-blur-md">
        <div className="mx-auto flex h-[74px] max-w-[1240px] items-center justify-between px-6 lg:px-10">
          <Link to="/" className="group flex items-baseline gap-2">
            <span className="font-display text-[1.35rem] leading-none tracking-[-0.03em]">
              Papillons
            </span>
            <span className="label hidden sm:inline">des sables</span>
          </Link>

          <nav className="hidden items-center gap-9 md:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`text-[0.9rem] transition-opacity hover:opacity-100 ${
                  location.startsWith(item.href) ? "opacity-100" : "opacity-60"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/panier"
              className="relative flex h-10 items-center gap-2 rounded-full border border-filet px-4 text-[0.85rem] transition-colors hover:border-encre"
            >
              <ShoppingBag className="h-[15px] w-[15px]" strokeWidth={1.5} />
              <span className="tabular-nums">{count}</span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-filet md:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-filet/70 bg-sable px-6 py-4 md:hidden">
            {NAV.map((item) => (
              <Link key={item.href} to={item.href} className="block py-2.5 text-[0.95rem]">
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      {justAdded && (
        <div className="pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
          <div className="flex items-center gap-2.5 rounded-full bg-encre px-5 py-3 text-[0.85rem] text-creme shadow-lg">
            <Check className="h-4 w-4" strokeWidth={1.5} />
            Ajouté au panier
          </div>
        </div>
      )}
    </>
  );
}

export function Footer() {
  const [email, setEmail] = useState("");
  const subscribe = useSubscribe();

  return (
    <footer className="mt-32 border-t border-filet/70 bg-creme">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-6 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:px-10">
        <div>
          <p className="font-display text-xl">Papillons des Sables</p>
          <p className="mt-3 max-w-xs text-[0.9rem] text-graphite">
            Chaque t-shirt est imprimé après votre commande, à l'unité, puis expédié directement
            depuis l'atelier de production.
          </p>
        </div>

        <div>
          <p className="label">Boutique</p>
          <div className="mt-4 space-y-2 text-[0.9rem]">
            <Link to="/boutique" className="block text-graphite hover:text-encre">
              Tous les modèles
            </Link>
            <Link to="/panier" className="block text-graphite hover:text-encre">
              Mon panier
            </Link>
            <Link to="/suivi" className="block text-graphite hover:text-encre">
              Suivre ma commande
            </Link>
          </div>
        </div>

        <div>
          <p className="label">Maison</p>
          <div className="mt-4 space-y-2 text-[0.9rem]">
            <Link to="/atelier" className="block text-graphite hover:text-encre">
              L'atelier
            </Link>
            <Link to="/livraison" className="block text-graphite hover:text-encre">
              Livraison & retours
            </Link>
            <Link to="/cgv" className="block text-graphite hover:text-encre">
              Conditions générales de vente
            </Link>
          </div>
        </div>

        <div>
          <p className="label">Lettre</p>
          <p className="mt-4 text-[0.9rem] text-graphite">
            Les nouveaux motifs, deux fois par saison.
          </p>
          {subscribe.isSuccess ? (
            <p className="mt-4 text-[0.9rem] text-dore">Merci, c'est noté.</p>
          ) : (
            <form
              className="mt-4 flex border-b border-filet"
              onSubmit={(e) => {
                e.preventDefault();
                if (email.includes("@")) subscribe.mutate({ email });
              }}
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="votre@email.fr"
                className="h-11 flex-1 bg-transparent text-[0.9rem] outline-none placeholder:text-graphite/60"
              />
              <button
                type="submit"
                disabled={subscribe.isPending}
                className="label pb-1 hover:text-encre disabled:opacity-50"
              >
                {subscribe.isPending ? "…" : "OK"}
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="border-t border-filet/70">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-2 px-6 py-6 text-[0.78rem] text-graphite sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <p>© {new Date().getFullYear()} Papillons des Sables — impression à la demande</p>
          <p>
            Paiement sécurisé par Stripe ·{" "}
            <Link to="/cgv" className="hover:text-encre">
              CGV
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
