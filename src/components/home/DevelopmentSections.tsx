import Image from "next/image";

import {
  ArrowUpRight,
  MapPin,
  Users,
  Gift,
  Sparkles,
} from "lucide-react";

import {
  Container,
  EditorialLabel,
  PremiumButton,
  Reveal,
  CinematicImage,
} from "@/components/ui";

import { brand } from "@/data/brand";

const gallery = [
  {
    src: "/images/venue/lounge-interior.webp",
    alt: "The Afropolitan lounge interior",
    label: "The atmosphere",
    className: "sm:col-span-2 sm:row-span-2",
  },
  {
    src: "/images/drinks/cocktails-together.webp",
    alt: "Afropolitan cocktail selection",
    label: "The art of sipping",
    className: "",
  },
  {
    src: "/images/food/sharing-platter.webp",
    alt: "Afropolitan sharing platter",
    label: "Made to share",
    className: "",
  },
  {
    src: "/images/lifestyle/friends-dining.webp",
    alt: "Friends dining together",
    label: "Better together",
    className: "sm:col-span-2",
  },
  {
    src: "/images/food/traditional-and-grill-selection.webp",
    alt: "Traditional and grilled food selections",
    label: "A celebration of flavour",
    className: "sm:col-span-2",
  },
];

const occasions = [
  {
    icon: Gift,
    title: "Celebrations",
    description: "Birthdays, milestones and meaningful moments.",
  },
  {
    icon: Users,
    title: "Group dining",
    description: "Bring your favourite people together.",
  },
  {
    icon: Sparkles,
    title: "Special occasions",
    description: "Make your next gathering memorable.",
  },
];

export function DevelopmentSections() {
  return (
    <>
      <section
        id="private-functions"
        className="section-dark section-space"
      >
        <Container className="grid min-w-0 items-center gap-12 lg:grid-cols-2 lg:gap-20">

          <Reveal direction="up">

            <div className="relative pb-10 pr-8 sm:pb-14 sm:pr-14">

              <CinematicImage
                src="/images/lifestyle/friends-dining.webp"
                alt="Friends enjoying a shared dining experience"
                aspect="portrait"
                sizes="(max-width: 1023px) 90vw, 48vw"
                overlay
              />

              <div className="absolute bottom-0 right-0 w-[45%] border-4 border-midnight">

                <CinematicImage
                  src="/images/food/sharing-platter.webp"
                  alt="Food prepared for sharing"
                  aspect="square"
                  sizes="(max-width: 1023px) 40vw, 22vw"
                />

              </div>

            </div>

          </Reveal>

          <Reveal direction="up">

            <EditorialLabel>
              Private functions
            </EditorialLabel>

            <h2 className="display-title mt-6">
              Some moments
              <span className="editorial-italic block text-brand-light">
                deserve more.
              </span>
            </h2>

            <p className="body-large body-muted mt-6">
              From intimate gatherings to celebrations
              with your favourite people, discover a
              setting where food, atmosphere and
              connection come together.
            </p>

            <div className="mt-8 divide-y divide-white/15 border-y border-white/15">

              {occasions.map((occasion) => (
                <div
                  key={occasion.title}
                  className="flex items-start gap-5 py-5"
                >

                  <occasion.icon
                    aria-hidden="true"
                    className="mt-1 h-6 w-6 shrink-0 text-champagne"
                    strokeWidth={1.5}
                  />

                  <div>
                    <h3 className="font-serif text-2xl">
                      {occasion.title}
                    </h3>

                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {occasion.description}
                    </p>
                  </div>

                </div>
              ))}

            </div>

            <div className="mt-8 flex flex-wrap gap-4">

              <PremiumButton href="/#contact">
                Plan your occasion
              </PremiumButton>

              <PremiumButton
                href="/#reservations"
                variant="outline"
              >
                Reservation preview
              </PremiumButton>

            </div>

            <p className="mt-5 text-xs text-muted">
              Function packages and availability are
              subject to restaurant confirmation.
            </p>

          </Reveal>

        </Container>
      </section>

      <section
        id="gallery"
        className="section-ivory section-space"
      >

        <Container>

          <Reveal direction="up">

            <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">

              <div>

                <EditorialLabel>
                  Through our lens
                </EditorialLabel>

                <h2 className="display-title mt-6 text-midnight">
                  A thousand
                  <span className="editorial-italic block text-brand-dark">
                    little moments.
                  </span>
                </h2>

              </div>

              <p className="body-large body-muted max-w-xl">
                A glimpse of the flavours, people and
                atmosphere that make Afropolitan a
                destination worth discovering.
              </p>

            </div>

          </Reveal>

          <div className="mt-12 grid min-w-0 auto-rows-[260px] grid-cols-1 gap-3 sm:grid-cols-4 sm:auto-rows-[220px] lg:auto-rows-[270px]">

            {gallery.map((photo) => (
              <figure
                key={photo.src}
                className={`group relative min-w-0 overflow-hidden bg-midnight ${photo.className}`}
              >

                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 639px) 90vw, 50vw"
                  className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
                />

                <figcaption className="absolute bottom-0 left-0 right-0 p-6 font-serif text-2xl text-white sm:text-3xl">
                  {photo.label}
                </figcaption>

              </figure>
            ))}

          </div>

          <div className="mt-8 flex flex-wrap justify-between gap-4 border-t border-midnight/15 pt-5">

            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-dark">
              The Afropolitan collection
            </p>

            <p className="text-xs text-midnight/60">
              Good Food. Good People. Good Vibes.
            </p>

          </div>

        </Container>

      </section>

      <section
        id="contact"
        className="section-teal section-space"
      >

        <Container className="grid min-w-0 items-center gap-12 lg:grid-cols-2 lg:gap-20">

          <Reveal direction="up">

            <EditorialLabel>
              Come find us
            </EditorialLabel>

            <h2 className="display-title mt-6 text-ivory">
              Your table
              <span className="editorial-italic block text-champagne">
                is waiting.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/80">
              Discover your next favourite destination
              for exceptional food, good company and
              unforgettable atmosphere.
            </p>

            <div className="mt-8 flex items-start gap-5 border-y border-white/20 py-7">

              <MapPin
                className="mt-1 h-7 w-7 shrink-0 text-champagne"
                strokeWidth={1.5}
              />

              <div>

                <h3 className="font-serif text-3xl text-ivory">
                  Afropolitan
                </h3>

                <p className="mt-3 leading-relaxed text-ivory/80">
                  {brand.location.venue}
                  <br />
                  {brand.location.street}
                  <br />
                  {brand.location.suburb}
                  <br />
                  {brand.location.city}, {brand.location.country}
                </p>

              </div>

            </div>

            <div className="mt-8 flex flex-wrap gap-4">

              <a
                href="https://www.google.com/maps/search/?api=1&query=Afropolitan+Madokero+Business+Hub+Harare+Zimbabwe"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-premium btn-ivory"
              >
                Get directions
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <PremiumButton
                href="/#reservations"
                variant="outline"
              >
                Reserve a table
              </PremiumButton>

            </div>

            <p className="mt-5 text-xs leading-relaxed text-ivory/70">
              Official contact details and opening
              hours will be confirmed before launch.
            </p>

          </Reveal>

          <Reveal direction="up">

            <CinematicImage
              src="/images/venue/lounge-interior.webp"
              alt="The welcoming Afropolitan restaurant interior"
              aspect="landscape"
              sizes="(max-width: 1023px) 90vw, 48vw"
            />

          </Reveal>

        </Container>

      </section>
    </>
  );
}