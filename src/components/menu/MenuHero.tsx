import {
  Container,
  CinematicImage,
  EditorialLabel,
  PremiumButton,
  Reveal,
} from "@/components/ui";

export function MenuHero() {
  return (
    <section
      aria-labelledby="menu-hero-title"
      className="section-dark relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(8,123,133,0.16),transparent_55%)]"
      />

      <Container className="relative grid min-w-0 items-center gap-12 py-16 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 xl:gap-24">

        <Reveal direction="up">

          <EditorialLabel>
            The art of flavour
          </EditorialLabel>

          <h1
            id="menu-hero-title"
            className="mt-7 font-serif text-[clamp(3rem,6vw,7rem)] font-medium leading-[0.98] tracking-[-0.045em]"
          >
            A taste of
            <span className="mt-2 block italic text-brand-light">
              Afropolitan.
            </span>
          </h1>

          <div className="editorial-rule my-8" />

          <p className="body-large max-w-xl text-ivory/85">
            Rooted in Africa. Inspired by the world.
            Discover a celebration of flavour, culture
            and the moments that bring us together.
          </p>

          <p className="body-muted mt-5 max-w-lg">
            From familiar African favourites to
            flame-inspired selections, sharing platters
            and refreshing cocktails.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">

            <PremiumButton href="#menu-collection">
              Explore Our Menu
            </PremiumButton>

            <PremiumButton
              href="/#reservations"
              variant="outline"
            >
              Reserve a Table
            </PremiumButton>

          </div>

          <div className="mt-10 border-l border-champagne/50 pl-4">

            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne">
              Menu preview
            </p>

            <p className="mt-2 max-w-md text-xs leading-relaxed text-muted">
              Selections are presented for demonstration.
              Official prices, availability and dietary
              information are subject to confirmation.
            </p>

          </div>

        </Reveal>

        <Reveal direction="up" delay={0.12}>

          <div className="relative min-w-0 pb-14 pr-7 sm:pb-20 sm:pr-14">

            <CinematicImage
              src="/images/food/traditional-and-grill-selection.webp"
              alt="A selection of traditional and grilled meals at Afropolitan"
              aspect="portrait"
              sizes="(max-width: 1023px) 85vw, 42vw"
              priority
              className="lg:aspect-[4/5]"
            />

            <div className="absolute bottom-0 right-0 w-[46%] border-[6px] border-midnight sm:border-[10px]">

              <CinematicImage
                src="/images/food/sharing-platter.webp"
                alt="Afropolitan sharing platter"
                aspect="square"
                sizes="(max-width: 1023px) 42vw, 20vw"
              />

            </div>

            <div className="absolute left-4 top-4 border border-white/20 bg-midnight/80 px-4 py-3 backdrop-blur-sm sm:left-6 sm:top-6">

              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne">
                The culinary collection
              </p>

            </div>

          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">

            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
              Food. Culture. Connection.
            </p>

            <p className="font-serif text-lg italic text-champagne">
              Made to be savoured.
            </p>

          </div>

        </Reveal>

      </Container>

    </section>
  );
}