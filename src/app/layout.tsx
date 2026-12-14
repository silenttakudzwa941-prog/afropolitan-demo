import type { Metadata } from "next";
import { displayFont, bodyFont } from "@/lib/fonts";
import { brand } from "@/data/brand";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Afropolitan | Restaurant, Bar & Grill",
    template: "%s | Afropolitan",
  },
  description: brand.description,
  applicationName: brand.name,
  openGraph: {
    title: "Afropolitan | Beyond Dining. An Experience.",
    description: brand.description,
    siteName: brand.name,
    locale: "en_ZW",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${displayFont.variable} ${bodyFont.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}