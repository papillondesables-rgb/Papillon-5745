import { Link } from "wouter";
import { formatPrice } from "../lib/cart";

export function Loader({ label = "Chargement…" }: { label?: string }) {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <p className="label animate-pulse">{label}</p>
    </div>
  );
}

export function Section({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`mx-auto max-w-[1240px] px-6 lg:px-10 ${className}`}>{children}</section>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="label">{children}</p>;
}

interface CardProduct {
  slug: string;
  name: string;
  tagline: string;
  priceCents: number;
  collection: string;
  images: { colour: string; url: string }[];
}

export function ProductCard({ product, index = 0 }: { product: CardProduct; index?: number }) {
  return (
    <Link
      to={`/boutique/${product.slug}`}
      className={`group block rise rise-${(index % 5) + 1}`}
    >
      <div className="relative overflow-hidden bg-creme">
        <img
          src={product.images[0]?.url}
          alt={`T-shirt ${product.name}`}
          loading="lazy"
          className="aspect-[4/5] w-full object-cover transition-all duration-700 group-hover:scale-[1.03] group-hover:opacity-0"
        />
        {product.images[1] && (
          <img
            src={product.images[1].url}
            alt=""
            aria-hidden
            loading="lazy"
            className="absolute inset-0 aspect-[4/5] w-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          />
        )}
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <div>
          <p className="font-display text-[1.15rem] leading-tight">{product.name}</p>
          <p className="mt-1 text-[0.85rem] text-graphite">{product.tagline}</p>
        </div>
        <p className="shrink-0 text-[0.9rem] tabular-nums">{formatPrice(product.priceCents)}</p>
      </div>
    </Link>
  );
}

export function Button({
  children,
  onClick,
  type = "button",
  disabled,
  variant = "solid",
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  variant?: "solid" | "outline";
  className?: string;
}) {
  const base =
    "inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-[0.9rem] transition-all disabled:cursor-not-allowed disabled:opacity-45";
  const look =
    variant === "solid"
      ? "bg-encre text-creme hover:bg-dore"
      : "border border-filet text-encre hover:border-encre";
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`${base} ${look} ${className}`}>
      {children}
    </button>
  );
}
