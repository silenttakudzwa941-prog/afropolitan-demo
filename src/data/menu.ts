import type {
  MenuCategory,
  MenuConfiguration,
  MenuItem,
} from "@/types/menu";

export const menuConfiguration = {
  currency: "USD",
  demoMode: true,
  liveOrdering: false,
  livePayments: false,
  officialMenuConfirmed: false,
} as const satisfies MenuConfiguration;

export const menuCategories = [
  {
    id: "grills",
    name: "From the Grill",
    description: "Bold flavours and flame-inspired favourites.",
    sortOrder: 1,
  },
  {
    id: "traditional",
    name: "African Favourites",
    description: "A celebration of familiar flavours and African culinary heritage.",
    sortOrder: 2,
  },
  {
    id: "platters",
    name: "Sharing Platters",
    description: "Good food made for great company.",
    sortOrder: 3,
  },
  {
    id: "desserts",
    name: "Sweet Endings",
    description: "A little indulgence to complete the experience.",
    sortOrder: 4,
  },
  {
    id: "drinks",
    name: "Bar & Cocktails",
    description: "Discover the art of sipping and unwinding.",
    sortOrder: 5,
  },
] as const satisfies readonly MenuCategory[];

const previewDefaults = {
  priceCents: null,
  currency: "USD",
  availability: "unconfirmed",
  contentStatus: "preview",
  dietaryLabels: null,
  allergens: null,
} as const;

export const menuItems = [
  {
    ...previewDefaults,
    id: "menu-001",
    slug: "grilled-chicken",
    categoryId: "grills",
    name: "Grilled Chicken",
    description: "A classic selection from the grill.",
    image: {
      src: "/images/promotions/grilled-chicken.webp",
      alt: "Afropolitan grilled chicken promotional image",
      kind: "promotional",
    },
    featured: true,
    sortOrder: 1,
  },
  {
    ...previewDefaults,
    id: "menu-002",
    slug: "grilled-skewers",
    categoryId: "grills",
    name: "Grilled Skewers",
    description: "Discover the bold character of grilled favourites.",
    image: {
      src: "/images/promotions/grilled-skewers.webp",
      alt: "Afropolitan grilled skewers promotional image",
      kind: "promotional",
    },
    featured: false,
    sortOrder: 2,
  },
  {
    ...previewDefaults,
    id: "menu-003",
    slug: "traditional-meal",
    categoryId: "traditional",
    name: "Traditional Meal",
    description: "An appreciation of authentic African dining.",
    image: {
      src: "/images/promotions/traditional-meal.webp",
      alt: "Afropolitan traditional meal promotional image",
      kind: "promotional",
    },
    featured: true,
    sortOrder: 3,
  },
  {
    ...previewDefaults,
    id: "menu-004",
    slug: "mazondo",
    categoryId: "traditional",
    name: "Mazondo",
    description: "A familiar favourite rooted in local culinary traditions.",
    image: {
      src: "/images/promotions/mazondo-and-chicken-livers.webp",
      alt: "Afropolitan promotion featuring mazondo and chicken livers",
      kind: "promotional",
    },
    featured: false,
    sortOrder: 4,
  },
  {
    ...previewDefaults,
    id: "menu-005",
    slug: "chicken-livers",
    categoryId: "traditional",
    name: "Chicken Livers",
    description: "A selection inspired by the restaurant's promotional collection.",
    image: {
      src: "/images/promotions/mazondo-and-chicken-livers.webp",
      alt: "Afropolitan promotion featuring mazondo and chicken livers",
      kind: "promotional",
    },
    featured: false,
    sortOrder: 5,
  },
  {
    ...previewDefaults,
    id: "menu-006",
    slug: "sharing-platter",
    categoryId: "platters",
    name: "Signature Sharing Platter",
    description: "A centrepiece for memorable moments around the table.",
    image: {
      src: "/images/food/sharing-platter.webp",
      alt: "Afropolitan sharing platter",
      kind: "photograph",
    },
    featured: true,
    sortOrder: 6,
  },
  {
    ...previewDefaults,
    id: "menu-007",
    slug: "red-velvet-dessert",
    categoryId: "desserts",
    name: "Red Velvet Dessert",
    description: "A sweet moment to complete the dining experience.",
    image: {
      src: "/images/promotions/red-velvet-dessert.webp",
      alt: "Afropolitan red velvet dessert promotional image",
      kind: "promotional",
    },
    featured: false,
    sortOrder: 7,
  },
  {
    ...previewDefaults,
    id: "menu-008",
    slug: "cocktail-collection",
    categoryId: "drinks",
    name: "Cocktail Collection",
    description: "Explore the refreshing side of the Afropolitan experience.",
    image: {
      src: "/images/drinks/cocktails-together.webp",
      alt: "A selection of Afropolitan cocktails",
      kind: "photograph",
    },
    featured: true,
    sortOrder: 8,
  },
] as const satisfies readonly MenuItem[];