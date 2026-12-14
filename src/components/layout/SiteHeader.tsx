import type { ReactNode } from "react";
import { Container, PremiumButton } from "@/components/ui";
import { BrandWordmark } from "./BrandWordmark";
import { BrandAnnouncement } from "./BrandAnnouncement";
import { DesktopNavigation } from "./DesktopNavigation";

type SiteHeaderProps = {
  mobileNavigation?: ReactNode;
};

export function SiteHeader({
  mobileNavigation,
}: SiteHeaderProps) {
  return (
    <>

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="relative z-50 bg-midnight text-ivory">

        <BrandAnnouncement />

        <div className="border-b border-white/10">

          <Container className="flex min-h-[80px] items-center justify-between gap-3 sm:min-h-[88px] md:gap-5 lg:min-h-[100px] xl:gap-6">

            <BrandWordmark />

            <DesktopNavigation />

            <div className="flex shrink-0 items-center gap-2 md:gap-4">

              <div className="hidden shrink-0 md:block">
                <PremiumButton
                  href="/#reservations"
                  variant="outline"
                  className="whitespace-nowrap"
                >
                  Reserve a Table
                </PremiumButton>
              </div>

              {mobileNavigation && (
                <div className="shrink-0 xl:hidden">
                  {mobileNavigation}
                </div>
              )}

            </div>

          </Container>

        </div>

      </header>

    </>
  );
}