import { SiteFooter } from "@/components/layout/SiteFooter";
import type { Metadata } from "next";

import {
  SiteHeader,
  MobileNavigation,
} from "@/components/layout";

import { MenuHero } from "@/components/menu/MenuHero";
import { MenuCollection } from "@/components/menu/MenuCollection";

import { Container } from "@/components/ui";
import { MenuCatalogue } from "@/components/menu/MenuCatalogue";

export const metadata: Metadata = {
  title: "Our Menu",
  description:
    "Discover the Afropolitan culinary collection, inspired by African flavours and memorable dining experiences.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function MenuPage() {
  return (
    <>

      <SiteHeader
        mobileNavigation={<MobileNavigation />}
      />

      <main id="main-content" tabIndex={-1}>

        <MenuHero />

        <MenuCollection>

          <MenuCatalogue />

        </MenuCollection>

      </main>

      {/* Temporary footer.
          Replace with shared premium footer during AF10. */}

      <SiteFooter />

    </>
  );
}