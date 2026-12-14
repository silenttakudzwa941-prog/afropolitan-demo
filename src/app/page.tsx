import { SiteFooter } from "@/components/layout/SiteFooter";
import type { Metadata } from "next";

import {
  SiteHeader,
  MobileNavigation,
} from "@/components/layout";

import { CinematicHero, DiningExperience, LoungeExperience, LifestyleExperience } from "@/components/home";
import { ReservationBar } from "@/components/booking";

import {
  DevelopmentSections,
} from "@/components/home/DevelopmentSections";


export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default function Home() {
  return (
    <>

      <SiteHeader
        mobileNavigation={<MobileNavigation />}
      />

      <main id="main-content" tabIndex={-1}>

        <CinematicHero />

        <ReservationBar />

        <DiningExperience />

        <LoungeExperience />

        <LifestyleExperience />

        <DevelopmentSections />

      </main>

      {/* Temporary footer.
          Replace with the premium footer during AF10. */}

      <SiteFooter />

    </>
  );
}