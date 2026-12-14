export type MenuCategoryId =
  | "grills"
  | "traditional"
  | "platters"
  | "desserts"
  | "drinks";

export type MenuAvailability =
  | "unconfirmed"
  | "available"
  | "unavailable";

export type MenuContentStatus =
  | "preview"
  | "confirmed";

export type MenuImageKind =
  | "photograph"
  | "promotional";

export interface MenuCategory {
  id: MenuCategoryId;
  name: string;
  description: string;
  sortOrder: number;
}

export interface MenuImage {
  src: string;
  alt: string;
  kind: MenuImageKind;
}

export interface MenuItem {
  id: string;
  slug: string;
  categoryId: MenuCategoryId;
  name: string;
  description: string;
  priceCents: number | null;
  currency: "USD";
  image: MenuImage;
  availability: MenuAvailability;
  contentStatus: MenuContentStatus;
  featured: boolean;
  dietaryLabels: readonly string[] | null;
  allergens: readonly string[] | null;
  sortOrder: number;
}

export interface MenuConfiguration {
  currency: "USD";
  demoMode: boolean;
  liveOrdering: boolean;
  livePayments: boolean;
  officialMenuConfirmed: boolean;
}