import { brand } from "@/data/brand";

import {
  EditorialLabel,
  PremiumButton,
  Reveal,
} from "@/components/ui";

export function HeroContent() {
  return (
    <div className="relative flex min-w-0 flex-col items-start">

      <Reveal>

        <EditorialLabel className="text-champagne">
          A destination for the senses
        </EditorialLabel>

      </Reveal>

      <Reveal delay={0.08} className="mt-7 w-full sm:mt-9">

        <h1 className="font-serif text-[clamp(2.65rem,5.2vw,6.5rem)] font-medium leading-[0.99] tracking-[-0.045em] text-ivory">

          <span className="block">
            More than
          </span>

          <span className="block">
            a restaurant.
          </span>

          <span className="editorial-italic mt-2 block text-brand-light">
            A way of life.
          </span>

        </h1>

      </Reveal>

      <Reveal delay={0.16} className="mt-8">

        <div className="editorial-rule" />

        <p className="body-large body-muted mt-6 max-w-md">

          A celebration of flavour, rhythm and meaningful
          connections. Come for the food, stay for the
          atmosphere.

        </p>

      </Reveal>

      <Reveal delay={0.24} className="mt-8 w-full">

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">

          <PremiumButton
            href="/#reservations"
            className="w-full sm:w-auto"
          >
            Reserve Your Table
          </PremiumButton>

          <PremiumButton
            href="/menu"
            variant="outline"
            className="w-full sm:w-auto"
          >
            Explore Our Menu
          </PremiumButton>

        </div>

      </Reveal>

      <Reveal delay={0.32} className="mt-10 w-full">

        <div className="flex flex-wrap items-center gap-3">

          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-champagne"
          />

          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">

            {brand.location.suburb} · {brand.location.city}
            {" · "}
            {brand.location.country}

          </p>

        </div>

      </Reveal>

    </div>
  );
}