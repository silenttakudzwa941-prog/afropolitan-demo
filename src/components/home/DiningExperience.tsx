import {
  Container,
  CinematicImage,
  EditorialLabel,
  PremiumButton,
  Reveal,
} from "@/components/ui";

const diningValues = [
  "Flavour",
  "Culture",
  "Connection",
] as const;

export function DiningExperience() {
  return (
    <section
      id="experience"
      aria-labelledby="dining-experience-title"
      className="section-ivory section-space relative"
    >
      <Container>
        <div className="grid min-w-0 items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">

          <Reveal direction="up">
            <div className="relative min-w-0 pb-12 pr-6 sm:pb-16 sm:pr-12">

              <CinematicImage
                src="/images/food/traditional-and-grill-selection.webp"
                alt="A selection of Afropolitan's traditional and grilled meals"
                aspect="portrait"
                sizes="(min-width: 1024px) 42vw, 85vw"
                className="w-full"
              />

              <div className="absolute bottom-0 right-0 w-[48%] border-[6px] border-ivory shadow-xl sm:border-8">

                <CinematicImage
                  src="/images/food/sharing-platter.webp"
                  alt="Afropolitan sharing platter"
                  aspect="square"
                  sizes="(min-width: 1024px) 20vw, 42vw"
                />

              </div>

            </div>
          </Reveal>

          <Reveal direction="up" delay={0.12}>
            <div className="flex min-w-0 flex-col items-start gap-7">

              <EditorialLabel number="01">
                The art of dining
              </EditorialLabel>

              <h2
                id="dining-experience-title"
                className="display-title text-midnight"
              >
                Rooted in Africa.
                <span className="mt-2 block font-serif italic text-brand-dark">
                  Inspired by the world.
                </span>
              </h2>

              <div
                aria-hidden="true"
                className="h-px w-16 bg-brand"
              />

              <p className="body-large text-midnight/80">
                Bold flavours. Familiar favourites.
                Beautifully shared moments.
              </p>

              <p className="max-w-xl text-base leading-relaxed text-midnight/70 sm:text-lg sm:leading-relaxed">
                At Afropolitan, food is more than a meal.
                It is a celebration of culture, connection
                and the joy of coming together. Discover
                traditional favourites and contemporary
                grill experiences in an atmosphere designed
                to make every visit memorable.
              </p>

              <PremiumButton
                href="/menu"
                variant="primary"
              >
                Discover Our Menu
              </PremiumButton>

            </div>
          </Reveal>

        </div>

        <div className="mt-16 border-t border-midnight/15 pt-8 sm:mt-20">

          <div className="grid grid-cols-3 gap-2">

            {diningValues.map((value, index) => (
              <div
                key={value}
                className={`flex flex-col items-center gap-2 text-center ${
                  index > 0 ? "border-l border-midnight/15" : ""
                }`}
              >
                <span className="text-[10px] font-semibold tracking-widest text-brand-dark">
                  0{index + 1}
                </span>

                <span className="font-serif text-lg text-midnight sm:text-2xl lg:text-3xl">
                  {value}
                </span>
              </div>
            ))}

          </div>

        </div>

      </Container>
    </section>
  );
}