import { SiteFooter } from "@/components/layout/SiteFooter";
import type { Metadata } from "next";
import Image from "next/image";

import {
  Music2,
  Disc3,
  Sparkles,
  MapPin,
} from "lucide-react";

import {
  SiteHeader,
  MobileNavigation,
} from "@/components/layout";

import {
  Container,
  EditorialLabel,
  PremiumButton,
  Reveal,
  CinematicImage,
} from "@/components/ui";

import { brand } from "@/data/brand";

export const metadata: Metadata = {
  title: "After Dark",
  description:
    "Discover the rhythm, culture and entertainment experience at Afropolitan.",
  robots: {
    index: false,
    follow: false,
  },
};

const events = [
  {
    number: "01",
    title: "Classic Fridays",
    category: "DJ sessions",
    description:
      "A celebration of timeless sounds, good company and unforgettable atmosphere.",
    image: "/images/events/classic-friday-dj-chyna.webp",
  },
  {
    number: "02",
    title: "Weekend Vibes",
    category: "Music and culture",
    description:
      "Ease into the weekend with rhythm, flavour and the Afropolitan spirit.",
    image: "/images/events/classic-friday-dj-nizy.webp",
  },
  {
    number: "03",
    title: "Afrohouse Sessions",
    category: "Curated sounds",
    description:
      "African rhythms meet contemporary sounds in an atmosphere made for connection.",
    image: "/images/events/thursday-afrohouse.webp",
  },
  {
    number: "04",
    title: "Live Music",
    category: "Live entertainment",
    description:
      "Discover the energy of live performances and shared musical experiences.",
    image: "/images/events/travellers-band.webp",
  },
];

const experiences = [
  {
    icon: Disc3,
    title: "The rhythm.",
    description:
      "Curated sounds that bring people together.",
  },
  {
    icon: Music2,
    title: "The culture.",
    description:
      "A celebration of music, creativity and connection.",
  },
  {
    icon: Sparkles,
    title: "The atmosphere.",
    description:
      "Exceptional moments in a distinctive setting.",
  },
];

export default function EventsPage() {
  return (
    <>
      <SiteHeader
        mobileNavigation={<MobileNavigation />}
      />

      <main id="main-content" tabIndex={-1}>

        <section className="section-dark relative overflow-hidden">

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(8,123,133,0.25),transparent_65%)]"
          />

          <Container className="relative grid min-w-0 items-center gap-12 py-16 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

            <Reveal direction="up">

              <EditorialLabel>
                When the sun goes down
              </EditorialLabel>

              <h1 className="mt-6 font-serif text-[clamp(3.5rem,8vw,8rem)] leading-[0.95] tracking-tight">

                After
                <span className="editorial-italic block text-brand-light">
                  dark.
                </span>

              </h1>

              <div className="editorial-rule my-8" />

              <p className="body-large body-muted max-w-xl">
                Where flavour meets rhythm.
                Where conversations become memories.
                Discover another side of Afropolitan.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">

                <PremiumButton href="#entertainment">
                  Discover the vibe
                </PremiumButton>

                <PremiumButton
                  href="/#reservations"
                  variant="outline"
                >
                  Reserve a table
                </PremiumButton>

              </div>

              <div className="mt-10 flex items-center gap-3 text-xs uppercase tracking-[0.14em] text-muted">

                <MapPin className="h-4 w-4 text-champagne" />

                Madokero, Harare

              </div>

            </Reveal>

            <Reveal direction="up" delay={0.15}>

              <div className="relative pb-8 pr-6 sm:pb-12 sm:pr-12">

                <CinematicImage
                  src="/images/venue/lounge-interior.webp"
                  alt="Afropolitan restaurant and lounge interior"
                  aspect="portrait"
                  sizes="(max-width: 1023px) 90vw, 48vw"
                  overlay
                  priority
                />

                <div className="absolute bottom-0 right-0 w-[42%] border-4 border-midnight">

                  <CinematicImage
                    src="/images/drinks/cocktails-together.webp"
                    alt="Cocktails at Afropolitan"
                    aspect="square"
                    sizes="(max-width: 1023px) 40vw, 20vw"
                  />

                </div>

              </div>

              <div className="mt-6 flex flex-wrap justify-between gap-3 text-[10px] uppercase tracking-[0.16em] text-muted">

                <span>Music. Culture. Connection.</span>
                <span className="text-champagne">
                  The Afropolitan experience
                </span>

              </div>

            </Reveal>

          </Container>

        </section>

        <section className="section-teal py-12 sm:py-16">

          <Container className="grid gap-8 md:grid-cols-3">

            {experiences.map((experience) => (
              <div
                key={experience.title}
                className="border-l border-white/20 pl-6"
              >

                <experience.icon
                  aria-hidden="true"
                  className="h-7 w-7 text-champagne"
                  strokeWidth={1.5}
                />

                <h2 className="mt-5 font-serif text-3xl text-ivory">
                  {experience.title}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-ivory/75">
                  {experience.description}
                </p>

              </div>
            ))}

          </Container>

        </section>

        <section
          id="entertainment"
          className="section-ivory section-space"
        >

          <Container>

            <Reveal direction="up">

              <EditorialLabel number="01">
                The entertainment collection
              </EditorialLabel>

              <h2 className="display-title mt-6 text-midnight">
                Good music.
                <span className="editorial-italic block text-brand-dark">
                  Better memories.
                </span>
              </h2>

              <p className="body-large body-muted mt-6 max-w-2xl">
                A glimpse into the music, personalities
                and experiences that shape the
                Afropolitan atmosphere.
              </p>

            </Reveal>

            <div className="mt-12 grid min-w-0 gap-6 sm:grid-cols-2 xl:grid-cols-4">

              {events.map((event, index) => (
                <Reveal
                  key={event.number}
                  direction="up"
                  delay={index * 0.08}
                  className="h-full"
                >

                  <article className="flex h-full min-w-0 flex-col overflow-hidden border border-midnight/15 bg-white/40">

                    <div className="relative aspect-[3/4] bg-midnight">

                      <Image
                        src={event.image}
                        alt={`${event.title} historical promotional artwork`}
                        fill
                        sizes="(max-width: 639px) 90vw, (max-width: 1279px) 45vw, 24vw"
                        className="object-contain"
                      />

                    </div>

                    <div className="flex flex-1 flex-col p-6">

                      <div className="flex justify-between gap-3 text-[10px] font-bold uppercase tracking-[0.12em] text-brand-dark">

                        <span>{event.category}</span>
                        <span>{event.number}</span>

                      </div>

                      <h3 className="mt-4 font-serif text-3xl text-midnight">
                        {event.title}
                      </h3>

                      <p className="mt-3 flex-1 text-sm leading-relaxed text-midnight/65">
                        {event.description}
                      </p>

                      <p className="mt-6 border-t border-midnight/15 pt-4 text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-dark">
                        Entertainment archive
                      </p>

                    </div>

                  </article>

                </Reveal>
              ))}

            </div>

            <p className="mt-8 text-xs leading-relaxed text-midnight/60">
              Promotional artwork showcases previous
              Afropolitan events. Future dates, performers
              and entertainment schedules are subject
              to confirmation.
            </p>

          </Container>

        </section>

        <section className="section-dark section-space">

          <Container className="grid min-w-0 items-center gap-12 lg:grid-cols-2 lg:gap-20">

            <Reveal direction="up">

              <CinematicImage
                src="/images/lifestyle/friends-dining.webp"
                alt="Friends enjoying time together at Afropolitan"
                aspect="landscape"
                sizes="(max-width: 1023px) 90vw, 48vw"
              />

            </Reveal>

            <Reveal direction="up">

              <EditorialLabel>
                Make it a moment
              </EditorialLabel>

              <h2 className="display-title mt-6">
                The night
                <span className="editorial-italic block text-brand-light">
                  is yours.
                </span>
              </h2>

              <p className="body-large body-muted mt-6">
                Gather your favourite people.
                Discover something delicious.
                Stay for the atmosphere.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">

                <PremiumButton href="/#reservations">
                  Reserve your table
                </PremiumButton>

                <PremiumButton
                  href="/menu"
                  variant="outline"
                >
                  Explore our menu
                </PremiumButton>

              </div>

            </Reveal>

          </Container>

        </section>

      </main>

      <SiteFooter />

    </>
  );
}