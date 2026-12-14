import type { ReactNode } from "react";

import {
  Container,
  EditorialLabel,
  Reveal,
} from "@/components/ui";

import {
  menuCategories,
  menuItems,
} from "@/data/menu";

interface MenuCollectionProps {
  children: ReactNode;
}

export function MenuCollection({
  children,
}: MenuCollectionProps) {
  const collectionHighlights = [
    {
      value: String(menuCategories.length).padStart(2, "0"),
      label: "Culinary collections",
    },
    {
      value: String(menuItems.length).padStart(2, "0"),
      label: "Preview selections",
    },
    {
      value: "01",
      label: "Distinctive experience",
    },
  ];

  return (
    <section
      id="menu-collection"
      aria-labelledby="menu-collection-title"
      className="section-ivory section-space"
    >
      <Container>

        <div className="grid min-w-0 items-end gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">

          <Reveal direction="up">

            <EditorialLabel
              number="01"
              className="text-brand-dark"
            >
              The culinary collection
            </EditorialLabel>

            <h2
              id="menu-collection-title"
              className="display-title mt-6 text-midnight"
            >
              Something for
              <span className="block italic text-brand-dark">
                every occasion.
              </span>
            </h2>

          </Reveal>

          <Reveal direction="up" delay={0.12}>

            <p className="body-large max-w-xl text-midnight/75">
              Discover the flavours that make every
              visit memorable. From the comfort of
              familiar favourites to the pleasure
              of trying something different.
            </p>

            <p className="mt-4 text-sm leading-relaxed text-midnight/60">
              Explore our culinary collections and
              discover your next favourite selection.
            </p>

          </Reveal>

        </div>

        <Reveal direction="up" delay={0.15}>

          <div className="mt-12 grid grid-cols-1 border-y border-midnight/15 sm:grid-cols-3">

            {collectionHighlights.map((highlight, index) => (
              <div
                key={highlight.label}
                className={`flex items-center gap-5 px-4 py-6 sm:flex-col sm:items-start sm:gap-3 sm:px-7 sm:py-8 ${
                  index > 0
                    ? "border-t border-midnight/15 sm:border-l sm:border-t-0"
                    : ""
                }`}
              >

                <span className="font-serif text-4xl leading-none text-brand-dark sm:text-5xl">
                  {highlight.value}
                </span>

                <span className="text-[10px] font-bold uppercase leading-relaxed tracking-[0.17em] text-midnight/65">
                  {highlight.label}
                </span>

              </div>
            ))}

          </div>

        </Reveal>

        <div className="mt-12 min-w-0 sm:mt-16">

          {children}

        </div>

        <div className="mt-12 border-t border-midnight/15 pt-6">

          <p className="max-w-3xl text-xs leading-relaxed text-midnight/65">
            This culinary collection is a website
            preview. Menu selections, prices,
            availability, ingredients and dietary
            information require confirmation from
            Afropolitan before live ordering is enabled.
          </p>

        </div>

      </Container>
    </section>
  );
}