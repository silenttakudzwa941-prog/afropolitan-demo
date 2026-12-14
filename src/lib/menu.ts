import {
  menuCategories,
  menuConfiguration,
  menuItems,
} from "@/data/menu";

import type {
  MenuCategoryId,
  MenuItem,
} from "@/types/menu";

export type MenuFilter = MenuCategoryId | "all";

export function getMenuItems(
  category: MenuFilter = "all",
  query = "",
): MenuItem[] {
  const search = query.trim().toLowerCase();

  return menuItems
    .filter((item) => {
      if (category !== "all" && item.categoryId !== category) {
        return false;
      }

      if (!search) {
        return true;
      }

      const categoryName = menuCategories.find(
        (entry) => entry.id === item.categoryId,
      )?.name ?? "";

      const searchableText = [
        item.name,
        item.description,
        categoryName,
      ].join(" ").toLowerCase();

      return searchableText.includes(search);
    })
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getFeaturedMenuItems(): MenuItem[] {
  return getMenuItems().filter((item) => item.featured);
}

export function getMenuItemBySlug(
  slug: string,
): MenuItem | undefined {
  return menuItems.find((item) => item.slug === slug);
}

export function formatMenuPrice(
  priceCents: number | null,
): string {
  if (priceCents === null) {
    return "Price to be confirmed";
  }

  if (!Number.isSafeInteger(priceCents) || priceCents < 0) {
    throw new Error("Invalid menu price.");
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: menuConfiguration.currency,
  }).format(priceCents / 100);
}

export function canPlaceLiveOrder(
  item: MenuItem,
): boolean {
  return (
    !menuConfiguration.demoMode &&
    menuConfiguration.officialMenuConfirmed &&
    menuConfiguration.liveOrdering &&
    item.contentStatus === "confirmed" &&
    item.availability === "available" &&
    item.priceCents !== null &&
    Number.isSafeInteger(item.priceCents) &&
    item.priceCents > 0
  );
}

export function validateMenuCatalogue(): string[] {
  const errors: string[] = [];

  const categoryIds = new Set<string>();
  const itemIds = new Set<string>();
  const slugs = new Set<string>();

  for (const category of menuCategories) {
    if (categoryIds.has(category.id)) {
      errors.push(`Duplicate category: ${category.id}`);
    }

    categoryIds.add(category.id);
  }

  for (const item of menuItems as readonly MenuItem[]) {
    if (itemIds.has(item.id)) {
      errors.push(`Duplicate item ID: ${item.id}`);
    }

    if (slugs.has(item.slug)) {
      errors.push(`Duplicate item slug: ${item.slug}`);
    }

    if (!categoryIds.has(item.categoryId)) {
      errors.push(`Invalid category: ${item.id}`);
    }

    if (!item.name.trim() || !item.description.trim()) {
      errors.push(`Incomplete menu item: ${item.id}`);
    }

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug)) {
      errors.push(`Invalid slug: ${item.slug}`);
    }

    if (
      item.priceCents !== null &&
      (!Number.isSafeInteger(item.priceCents) ||
        item.priceCents < 0)
    ) {
      errors.push(`Invalid price: ${item.id}`);
    }

    if (
      !item.image.src.startsWith("/images/") ||
      item.image.src.includes("..") ||
      !item.image.alt.trim()
    ) {
      errors.push(`Invalid image reference: ${item.id}`);
    }

    if (
      item.contentStatus === "preview" &&
      item.availability === "available"
    ) {
      errors.push(`Unconfirmed availability: ${item.id}`);
    }

    if (
      !Number.isSafeInteger(item.sortOrder) ||
      item.sortOrder < 1
    ) {
      errors.push(`Invalid sort order: ${item.id}`);
    }

    itemIds.add(item.id);
    slugs.add(item.slug);
  }

  return errors;
}