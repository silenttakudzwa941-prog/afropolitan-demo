import { CinematicImage, Reveal } from "@/components/ui";

export function HeroPhotography() {
  return (
    <div className="relative min-w-0">

      <Reveal direction="none">

        <div className="relative">

          <CinematicImage
            src="/images/venue/lounge-interior.webp"
            alt="The warmly illuminated Afropolitan restaurant lounge"
            sizes="(max-width: 1023px) 90vw, 50vw"
            aspect="landscape"
            className="lg:aspect-[5/4]"
            priority
            overlay
          />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-8">

            <p className="eyebrow text-champagne">
              The Afropolitan atmosphere
            </p>

            <p className="mt-2 font-serif text-2xl text-ivory sm:text-4xl">
              Stay for the feeling.
            </p>

          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 border border-white/15 sm:inset-5"
          />

        </div>

      </Reveal>

      <div className="relative mt-3 grid grid-cols-2 gap-3 sm:mt-4 sm:gap-4">

        <Reveal delay={0.12}>

          <div className="relative">

            <CinematicImage
              src="/images/drinks/cocktails-together.webp"
              alt="A colourful selection of Afropolitan cocktails"
              sizes="(max-width: 1023px) 45vw, 25vw"
              aspect="landscape"
              overlay
            />

            <div className="pointer-events-none absolute bottom-4 left-4 right-4">

              <p className="eyebrow text-champagne">
                01 / The bar
              </p>

              <p className="mt-1 font-serif text-xl text-ivory sm:text-2xl">
                Sip &amp; unwind.
              </p>

            </div>

          </div>

        </Reveal>

        <Reveal delay={0.24}>

          <div className="relative">

            <CinematicImage
              src="/images/food/sharing-platter.webp"
              alt="An Afropolitan sharing platter"
              sizes="(max-width: 1023px) 45vw, 25vw"
              aspect="landscape"
              overlay
            />

            <div className="pointer-events-none absolute bottom-4 left-4 right-4">

              <p className="eyebrow text-champagne">
                02 / The kitchen
              </p>

              <p className="mt-1 font-serif text-xl text-ivory sm:text-2xl">
                Made to share.
              </p>

            </div>

          </div>

        </Reveal>

      </div>

      <div className="mt-5 flex items-center justify-between gap-4">

        <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-muted">
          Food · Culture · Connection
        </span>

        <span
          aria-hidden="true"
          className="h-px flex-1 bg-white/15"
        />

        <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-champagne">
          Harare
        </span>

      </div>

    </div>
  );
}