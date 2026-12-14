import type { CartConfiguration } from "@/types/cart";

export const cartConfiguration = {
  currency: "USD",
  storageVersion: 1,
  storageKey: "afropolitan-demo-cart-v1",
  minQuantity: 1,
  maxQuantityPerItem: 20,
  maxDistinctItems: 30,
  demoMode: true,
  liveCheckout: false,
  livePayments: false,
  showcaseOnlySlugs: [
    "cocktail-collection",
  ],
} as const satisfies CartConfiguration;