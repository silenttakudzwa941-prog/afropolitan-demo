import {
  Container,
  CinematicImage,
  EditorialLabel,
  PremiumButton,
  Reveal,
} from "@/components/ui";

const loungeMoments = [
  {
    number: "01",
    title: "Sip",
    description: "Discover something refreshing.",
  },
  {
    number: "02",
    title: "Relax",
    description: "Make yourself comfortable.",
  },
  {
    number: "03",
    title: "Connect",
    description: "Enjoy the company that matters.",
  },
] as const;

export function LoungeExperience() {
  return (
    <section
      id="lounge"
      aria-labelledby="lounge-experience-title"
      className="section-dark section-space relative"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(8,123,133,0.12),transparent_65%)]"
      />

      <Container className="relative">

        <div className="grid min-w-0 items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">

          <Reveal direction="up">
            <div className="flex min-w-0 flex-col items-start gap-7">

              <EditorialLabel number="02">
                The art of unwinding
              </EditorialLabel>

              <h2
                id="lounge-experience-title"
                className="display-title text-ivory"
              >
                Slow down.
                <span className="mt-2 block font-serif italic text-brand-light">
                  Savour the moment.
                </span>
              </h2>

              <div
                aria-hidden="true"
                className="h-px w-16 bg-champagne"
              />

              <p className="body-large text-ivory/90">
                Beautiful drinks. Great conversations.
                An atmosphere worth staying for.
              </p>

              <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg sm:leading-relaxed">
                From relaxed afternoons to memorable evenings,
                Afropolitan brings together the pleasures
                of good company and a welcoming atmosphere.
                Find your favourite drink, settle into the
                lounge and enjoy the moment at your own pace.
              </p>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">

                <PremiumButton
                  href="/menu"
                  variant="outline"
                >
                  Explore Our Drinks
                </PremiumButton>

                <PremiumButton
                  href="/#reservations"
                  variant="primary"
                >
                  Reserve a Table
                </PremiumButton>

              </div>

            </div>
          </Reveal>

          <Reveal direction="up" delay={0.12}>
            <div className="relative min-w-0 pb-12 pl-6 sm:pb-16 sm:pl-12">

              <CinematicImage
                src="/images/drinks/cocktails-together.webp"
                alt="Colourful drinks served at Afropolitan"
                aspect="portrait"
                sizes="(min-width: 1024px) 42vw, 85vw"
                className="w-full"
              />

              <div className="absolute bottom-0 left-0 w-[52%] border-[6px] border-midnight shadow-xl sm:border-8">

                <CinematicImage
                  src="/images/venue/lounge-interior.webp"
                  alt="The inviting lounge interior at Afropolitan"
                  aspect="landscape"
                  sizes="(min-width: 1024px) 22vw, 45vw"
                />

              </div>

            </div>
          </Reveal>

        </div>

        <div className="mt-16 border-t border-white/10 pt-8 sm:mt-20">

          <div className="grid gap-8 sm:grid-cols-3 sm:gap-4">

            {loungeMoments.map((moment, index) => (
              <div
                key={moment.number}
                className={`flex flex-col items-center gap-3 text-center ${
                  index > 0
                    ? "border-t border-white/10 pt-8 sm:border-l sm:border-t-0 sm:pt-0"
                    : ""
                }`}
              >

                <span className="text-[10px] font-semibold tracking-widest text-champagne">
                  {moment.number}
                </span>

                <h3 className="font-serif text-3xl text-ivory">
                  {moment.title}
                </h3>

                <p className="text-sm leading-relaxed text-muted">
                  {moment.description}
                </p>

              </div>
            ))}

          </div>

        </div>

      </Container>
    </section>
  );
}