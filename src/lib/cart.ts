import { cartConfiguration } from "@/data/cart";

import {
  menuConfiguration,
  menuItems,
} from "@/data/menu";

import { canPlaceLiveOrder } from "@/lib/menu";

import type { MenuItem } from "@/types/menu";

import type {
  CartErrorCode,
  CartResult,
  CartState,
  CartSummary,
  ResolvedCartLine,
} from "@/types/cart";

export function createEmptyCart(): CartState {
  return {
    version: cartConfiguration.storageVersion,
    lines: [],
  };
}

export function getCartMenuItem(
  itemId: string,
): MenuItem | undefined {
  return menuItems.find(
    (item) => item.id === itemId,
  );
}

export function isValidCartQuantity(
  quantity: number,
): boolean {
  return (
    Number.isSafeInteger(quantity) &&
    quantity >= cartConfiguration.minQuantity &&
    quantity <= cartConfiguration.maxQuantityPerItem
  );
}

export function canAddToCart(
  item: MenuItem,
): boolean {
  const showcaseOnly =
    cartConfiguration.showcaseOnlySlugs.some(
      (slug) => slug === item.slug,
    );

  if (
    showcaseOnly ||
    item.availability === "unavailable"
  ) {
    return false;
  }

  if (cartConfiguration.demoMode) {
    return menuConfiguration.demoMode;
  }

  return (
    cartConfiguration.liveCheckout &&
    canPlaceLiveOrder(item)
  );
}

function failure(
  cart: CartState,
  code: CartErrorCode,
  message: string,
): CartResult {
  return {
    ok: false,
    cart,
    code,
    message,
  };
}

export function addCartItem(
  cart: CartState,
  itemId: string,
  quantity = 1,
): CartResult {
  const item = getCartMenuItem(itemId);

  if (!item) {
    return failure(
      cart,
      "INVALID_ITEM",
      "This menu selection does not exist.",
    );
  }

  if (!canAddToCart(item)) {
    return failure(
      cart,
      "ITEM_NOT_ELIGIBLE",
      "This selection cannot be added to the cart.",
    );
  }

  if (!isValidCartQuantity(quantity)) {
    return failure(
      cart,
      "INVALID_QUANTITY",
      "Please select a valid quantity.",
    );
  }

  const existing = cart.lines.find(
    (line) => line.itemId === itemId,
  );

  if (existing) {
    const nextQuantity =
      existing.quantity + quantity;

    if (!isValidCartQuantity(nextQuantity)) {
      return failure(
        cart,
        "QUANTITY_LIMIT",
        "The maximum quantity has been reached.",
      );
    }

    return {
      ok: true,
      cart: {
        ...cart,
        lines: cart.lines.map((line) =>
          line.itemId === itemId
            ? {
                ...line,
                quantity: nextQuantity,
              }
            : line,
        ),
      },
    };
  }

  if (
    cart.lines.length >=
    cartConfiguration.maxDistinctItems
  ) {
    return failure(
      cart,
      "CART_LIMIT",
      "The maximum number of selections has been reached.",
    );
  }

  return {
    ok: true,
    cart: {
      ...cart,
      lines: [
        ...cart.lines,
        {
          itemId,
          quantity,
        },
      ],
    },
  };
}

export function updateCartQuantity(
  cart: CartState,
  itemId: string,
  quantity: number,
): CartResult {
  if (
    !cart.lines.some(
      (line) => line.itemId === itemId,
    )
  ) {
    return failure(
      cart,
      "ITEM_NOT_IN_CART",
      "This selection is not in your cart.",
    );
  }

  if (!isValidCartQuantity(quantity)) {
    return failure(
      cart,
      "INVALID_QUANTITY",
      "Please select a valid quantity.",
    );
  }

  const item = getCartMenuItem(itemId);

  if (!item || !canAddToCart(item)) {
    return failure(
      cart,
      "ITEM_NOT_ELIGIBLE",
      "This selection is no longer eligible.",
    );
  }

  return {
    ok: true,
    cart: {
      ...cart,
      lines: cart.lines.map((line) =>
        line.itemId === itemId
          ? {
              ...line,
              quantity,
            }
          : line,
      ),
    },
  };
}

export function removeCartItem(
  cart: CartState,
  itemId: string,
): CartState {
  return {
    ...cart,
    lines: cart.lines.filter(
      (line) => line.itemId !== itemId,
    ),
  };
}

export function clearCart(): CartState {
  return createEmptyCart();
}

export function normalizeCart(
  value: unknown,
): CartState {
  let cart = createEmptyCart();

  if (
    typeof value !== "object" ||
    value === null
  ) {
    return cart;
  }

  const candidate = value as {
    version?: unknown;
    lines?: unknown;
  };

  if (
    candidate.version !==
      cartConfiguration.storageVersion ||
    !Array.isArray(candidate.lines)
  ) {
    return cart;
  }

  const candidates = candidate.lines.slice(
    0,
    cartConfiguration.maxDistinctItems,
  );

  for (const line of candidates) {
    if (
      typeof line !== "object" ||
      line === null ||
      typeof line.itemId !== "string" ||
      typeof line.quantity !== "number"
    ) {
      continue;
    }

    const result = addCartItem(
      cart,
      line.itemId,
      line.quantity,
    );

    if (result.ok) {
      cart = result.cart;
    }
  }

  return cart;
}

export function resolveCartLines(
  cart: CartState,
): ResolvedCartLine[] {
  const normalized = normalizeCart(cart);

  const resolved: ResolvedCartLine[] = [];

  for (const line of normalized.lines) {
    const item = getCartMenuItem(line.itemId);

    if (!item) {
      continue;
    }

    const unitPriceCents =
      item.priceCents;

    const rawTotal =
      unitPriceCents === null
        ? null
        : unitPriceCents * line.quantity;

    const lineTotalCents =
      rawTotal !== null &&
      Number.isSafeInteger(rawTotal) &&
      rawTotal >= 0
        ? rawTotal
        : null;

    resolved.push({
      item,
      quantity: line.quantity,
      unitPriceCents,
      lineTotalCents,
    });
  }

  return resolved;
}

export function getCartSummary(
  cart: CartState,
): CartSummary {
  const lines = resolveCartLines(cart);

  const totalQuantity = lines.reduce(
    (total, line) =>
      total + line.quantity,
    0,
  );

  const hasUnconfirmedPrices = lines.some(
    (line) => line.unitPriceCents === null,
  );

  const rawSubtotal = lines.reduce(
    (total, line) =>
      total + (line.lineTotalCents ?? 0),
    0,
  );

  const subtotalCents =
    lines.some(
      (line) => line.lineTotalCents === null,
    ) ||
    !Number.isSafeInteger(rawSubtotal)
      ? null
      : rawSubtotal;

  const canCheckout =
    lines.length > 0 &&
    lines.length === cart.lines.length &&
    lines.every((line, index) =>
      line.item.id === cart.lines[index]?.itemId &&
      line.quantity === cart.lines[index]?.quantity
    ) &&
    subtotalCents !== null &&
    subtotalCents > 0 &&
    !cartConfiguration.demoMode &&
    !menuConfiguration.demoMode &&
    cartConfiguration.liveCheckout &&
    lines.every(
      (line) => canPlaceLiveOrder(line.item),
    );

  return {
    currency: cartConfiguration.currency,
    distinctItems: lines.length,
    totalQuantity,
    subtotalCents,
    hasUnconfirmedPrices,
    canCheckout,
  };
}