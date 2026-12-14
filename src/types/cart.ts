import type { MenuItem } from "@/types/menu";

export interface CartLine {
  itemId: string;
  quantity: number;
}

export interface CartState {
  version: 1;
  lines: readonly CartLine[];
}

export interface ResolvedCartLine {
  item: MenuItem;
  quantity: number;
  unitPriceCents: number | null;
  lineTotalCents: number | null;
}

export interface CartSummary {
  currency: "USD";
  distinctItems: number;
  totalQuantity: number;
  subtotalCents: number | null;
  hasUnconfirmedPrices: boolean;
  canCheckout: boolean;
}

export type CartErrorCode =
  | "INVALID_ITEM"
  | "ITEM_NOT_ELIGIBLE"
  | "INVALID_QUANTITY"
  | "QUANTITY_LIMIT"
  | "CART_LIMIT"
  | "ITEM_NOT_IN_CART";

export type CartResult =
  | {
      ok: true;
      cart: CartState;
    }
  | {
      ok: false;
      cart: CartState;
      code: CartErrorCode;
      message: string;
    };

export interface CartConfiguration {
  currency: "USD";
  storageVersion: 1;
  storageKey: string;
  minQuantity: number;
  maxQuantityPerItem: number;
  maxDistinctItems: number;
  demoMode: boolean;
  liveCheckout: boolean;
  livePayments: boolean;
  showcaseOnlySlugs: readonly string[];
}