import Link from "next/link";
import { ArrowDown } from "lucide-react";

import { Container } from "@/components/ui";
import { brand } from "@/data/brand";
import { HeroContent } from "./HeroContent";
import { HeroPhotography } from "./HeroPhotography";

export function CinematicHero() {
  return (
    <section
      id="hero"
      aria-label="Welcome to Afropolitan"
      className="section-dark relative isolate overflow-hidden"
    >

      {/* Restrained ambient detailing */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 85% 20%, rgba(8,123,133,0.09), transparent 55%)",
        }}
      />

      <Container>

        <div className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-12 xl:gap-20">

          <HeroContent />

          <HeroPhotography />

        </div>

        <div className="flex flex-col items-start justify-between gap-5 border-t border-white/10 py-6 sm:flex-row sm:items-center">

          <p className="eyebrow text-muted">

            {brand.tagline}

          </p>

          <Link
            href="/#experience"
            className="group inline-flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.15em] text-champagne"
          >

            Discover Afropolitan

            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-champagne/40 transition-colors group-hover:bg-champagne group-hover:text-midnight">

              <ArrowDown
                size={16}
                strokeWidth={1.5}
                aria-hidden="true"
              />

            </span>

          </Link>

        </div>

      </Container>

    </section>
  );
}