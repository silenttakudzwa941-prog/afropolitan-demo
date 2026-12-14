import {
  Music,
  Users,
  Sparkles,
} from "lucide-react";

import {
  Container,
  CinematicImage,
  EditorialLabel,
  PremiumButton,
  Reveal,
} from "@/components/ui";

const lifestyleMoments = [
  {
    number: "01",
    title: "Music",
    description:
      "Discover the rhythm and energy of the Afropolitan experience.",
    icon: Music,
  },
  {
    number: "02",
    title: "Connection",
    description:
      "Bring your favourite people together around the table.",
    icon: Users,
  },
  {
    number: "03",
    title: "Celebration",
    description:
      "Make life's special moments even more memorable.",
    icon: Sparkles,
  },
] as const;

export function LifestyleExperience() {
  return (
    <section
      id="lifestyle"
      aria-labelledby="lifestyle-experience-title"
      className="section-ivory section-space relative"
    >
      <Container>

        <Reveal direction="up">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">

            <EditorialLabel number="03">
              The art of living
            </EditorialLabel>

            <h2
              id="lifestyle-experience-title"
              className="display-title text-midnight"
            >
              Where flavour
              <span className="mt-2 block font-serif italic text-brand-dark">
                meets rhythm.
              </span>
            </h2>

            <div
              aria-hidden="true"
              className="h-px w-16 bg-brand"
            />

            <p className="body-large text-midnight/80">
              Good company. Beautiful moments.
              Unforgettable experiences.
            </p>

            <p className="max-w-2xl text-base leading-relaxed text-midnight/70 sm:text-lg sm:leading-relaxed">
              Afropolitan is a meeting place for people,
              culture and celebration. From catching up
              with friends to enjoying music and marking
              special occasions, every visit is an
              opportunity to create another great memory.
            </p>

          </div>
        </Reveal>

        <Reveal direction="up" delay={0.12}>
          <div className="relative mt-12 sm:mt-16">

            <CinematicImage
              src="/images/lifestyle/friends-dining.webp"
              alt="Friends enjoying a shared dining experience at Afropolitan"
              aspect="wide"
              sizes="(min-width: 1440px) 1280px, 90vw"
              className="min-h-[280px] sm:min-h-[360px]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"
            />

            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-10 lg:p-14">

              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-champagne sm:text-xs">
                The Afropolitan way of life
              </p>

              <p className="mt-3 max-w-2xl font-serif text-2xl leading-tight text-white sm:text-4xl lg:text-5xl">
                The best moments are shared.
              </p>

            </div>

          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 sm:mt-16 sm:grid-cols-3 sm:gap-5">

          {lifestyleMoments.map((moment, index) => {
            const MomentIcon = moment.icon;

            return (
              <Reveal
                key={moment.number}
                direction="up"
                delay={index * 0.1}
              >
                <div
                  className={`flex h-full flex-col items-center gap-4 text-center ${
                    index > 0
                      ? "border-t border-midnight/15 pt-8 sm:border-l sm:border-t-0 sm:pt-0"
                      : ""
                  }`}
                >

                  <span className="flex size-14 items-center justify-center rounded-full border border-brand/25 text-brand-dark">

                    <MomentIcon
                      size={24}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />

                  </span>

                  <h3 className="font-serif text-3xl text-midnight">
                    {moment.title}
                  </h3>

                  <p className="max-w-[240px] text-sm leading-relaxed text-midnight/70">
                    {moment.description}
                  </p>

                </div>
              </Reveal>
            );
          })}

        </div>

        <Reveal direction="up" delay={0.15}>
          <div className="mt-12 flex flex-col items-center gap-5 border-t border-midnight/15 pt-10 sm:mt-16">

            <PremiumButton
              href="/events"
              variant="primary"
            >
              Discover After Dark
            </PremiumButton>

            <p className="max-w-md text-center text-sm leading-relaxed text-midnight/60">
              Explore the music, entertainment and social
              experiences that define Afropolitan.
            </p>

          </div>
        </Reveal>

      </Container>
    </section>
  );
}