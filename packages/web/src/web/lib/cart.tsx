import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export interface CartLine {
  slug: string;
  colour: string;
  size: string;
  qty: number;
}

const KEY = "pds-panier-v1";

function read(): CartLine[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CartLine[]) : [];
  } catch {
    return [];
  }
}

function sameLine(a: CartLine, b: CartLine) {
  return a.slug === b.slug && a.colour === b.colour && a.size === b.size;
}

interface CartApi {
  items: CartLine[];
  count: number;
  add: (line: CartLine) => void;
  setQty: (line: CartLine, qty: number) => void;
  remove: (line: CartLine) => void;
  clear: () => void;
  justAdded: CartLine | null;
}

const CartContext = createContext<CartApi | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  // Lu une seule fois a l'initialisation : un useEffect de lecture serait ecrase
  // par l'effet d'ecriture ci-dessous au double montage de StrictMode.
  const [items, setItems] = useState<CartLine[]>(() => read());
  const [justAdded, setJustAdded] = useState<CartLine | null>(null);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items));
  }, [items]);

  const add = useCallback((line: CartLine) => {
    setItems((prev) => {
      const found = prev.find((l) => sameLine(l, line));
      if (found) {
        return prev.map((l) => (sameLine(l, line) ? { ...l, qty: Math.min(10, l.qty + line.qty) } : l));
      }
      return [...prev, line];
    });
    setJustAdded(line);
    window.setTimeout(() => setJustAdded(null), 2600);
  }, []);

  const setQty = useCallback((line: CartLine, qty: number) => {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((l) => !sameLine(l, line))
        : prev.map((l) => (sameLine(l, line) ? { ...l, qty: Math.min(10, qty) } : l)),
    );
  }, []);

  const remove = useCallback((line: CartLine) => {
    setItems((prev) => prev.filter((l) => !sameLine(l, line)));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartApi>(
    () => ({
      items,
      count: items.reduce((n, l) => n + l.qty, 0),
      add,
      setQty,
      remove,
      clear,
      justAdded,
    }),
    [items, add, setQty, remove, clear, justAdded],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart doit être utilisé dans CartProvider");
  return ctx;
}

export function formatPrice(cents: number) {
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(cents / 100);
}
