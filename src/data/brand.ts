export const brand = {
  name: "Afropolitan",
  fullName: "Afropolitan Restaurant, Bar & Grill",
  tagline: "Good Food. Good People. Good Vibes.",
  headline: "Beyond dining. An experience.",
  description:
    "A meeting place for flavour, culture and connection. Come for the food, stay for the atmosphere.",

  location: {
    venue: "Madokero Business Hub",
    street: "Along Kirkman Road",
    suburb: "Madokero Estate",
    city: "Harare",
    country: "Zimbabwe",
    timezone: "Africa/Harare",
  },

  colors: {
    primary: "#087B85",
    primaryDark: "#064B53",
    charcoal: "#222020",
    midnight: "#101212",
    ivory: "#F6F3ED",
    champagne: "#C9A46C",
    white: "#FFFFFF",
    muted: "#A5AAA8",
  },

  contact: {
    phone: null,
    whatsapp: null,
    email: null,
  },

  social: {
    facebook: null,
    instagram: null,
    tiktok: null,
  },

  openingHours: null,

  developer: {
    name: "Silent Programs",
    website: "https://wa.me/263775496377",
    copyrightYear: 2026,
  },

  demo: {
    enabled: true,
    liveReservations: false,
    livePayments: false,
    liveOrders: false,
  },
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "The Experience", href: "/#experience" },
  { label: "Our Menu", href: "/menu" },
  { label: "Cart", href: "/cart" },
  { label: "After Dark", href: "/events" },
  { label: "Private Functions", href: "/#private-functions" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Visit Us", href: "/#contact" },
] as const;

export const brandExperiences = [
  {
    number: "01",
    label: "Dine",
    title: "Rooted in Africa. Inspired by the world.",
    description:
      "Discover bold flavours, familiar favourites and memorable moments around the table.",
    image: "/images/food/traditional-and-grill-selection.webp",
  },
  {
    number: "02",
    label: "Unwind",
    title: "Good company. Exceptional moments.",
    description:
      "Take a moment to relax, reconnect and enjoy the Afropolitan atmosphere.",
    image: "/images/drinks/cocktails-together.webp",
  },
  {
    number: "03",
    label: "Experience",
    title: "Where flavour meets rhythm.",
    description:
      "Discover the vibrant culture of music, dining and entertainment at Afropolitan.",
    image: "/images/lifestyle/friends-dining.webp",
  },
] as const;