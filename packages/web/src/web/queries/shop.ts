import { useQuery, useMutation } from "@tanstack/react-query";
import { orpc } from "../lib/api";
import type { CartLine } from "../lib/cart";

export function useProducts() {
  return useQuery(orpc.shop.products.queryOptions({ staleTime: 5 * 60_000 }));
}

export function useProduct(slug: string) {
  return useQuery(orpc.shop.product.queryOptions({ input: { slug }, staleTime: 5 * 60_000 }));
}

export function useQuote(items: CartLine[]) {
  return useQuery(
    orpc.shop.quote.queryOptions({
      input: { items: items as never },
      enabled: items.length > 0,
    }),
  );
}

export function useShopStatus() {
  return useQuery(orpc.shop.status.queryOptions({ staleTime: 10 * 60_000 }));
}

export function useOrder(reference: string) {
  return useQuery(
    orpc.shop.order.queryOptions({
      input: { reference },
      enabled: Boolean(reference),
      refetchInterval: (query) =>
        query.state.data && query.state.data.status === "pending" ? 4000 : false,
    }),
  );
}

export function useCheckout() {
  return useMutation(orpc.shop.checkout.mutationOptions());
}

export function useSubscribe() {
  return useMutation(orpc.shop.subscribe.mutationOptions());
}

export function useWordpressFeed() {
  return useQuery(orpc.wordpress.feed.queryOptions({ staleTime: 10 * 60_000 }));
}
