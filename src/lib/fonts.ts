import { Bodoni_Moda, Manrope } from "next/font/google";

export const displayFont = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  preload: true,
  fallback: ["Georgia", "Times New Roman", "serif"],
});

export const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
  preload: true,
  fallback: ["Arial", "Helvetica", "sans-serif"],
});