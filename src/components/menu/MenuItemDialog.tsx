"use client";

import Image from "next/image";

import {
  useEffect,
  useId,
  useRef,
} from "react";

import {
  X,
  Info,
} from "lucide-react";

import {
  menuCategories,
  menuConfiguration,
} from "@/data/menu";

import { formatMenuPrice } from "@/lib/menu";

import type { MenuItem } from "@/types/menu";

interface MenuItemDialogProps {
  item: MenuItem | null;
  onClose: () => void;
}

export function MenuItemDialog({
  item,
  onClose,
}: MenuItemDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const previousFocusRef = useRef<HTMLElement | null>(null);

  const titleId = useId();
  const descriptionId = useId();

  const isOpen = item !== null;

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog || !isOpen) {
      return;
    }

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const previousOverflow =
      document.body.style.overflow;

    if (!dialog.open) {
      dialog.showModal();
    }

    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    return () => {
      if (dialog.open) {
        dialog.close();
      }

      document.body.style.overflow =
        previousOverflow;

      const previousFocus = previousFocusRef.current;

      if (previousFocus?.isConnected) {
        previousFocus.focus();
      }

      previousFocusRef.current = null;
    };
  }, [isOpen]);

  const category = item
    ? menuCategories.find(
        (entry) => entry.id === item.categoryId,
      )
    : undefined;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-5xl overflow-y-auto overscroll-contain border border-midnight/15 bg-ivory p-0 text-midnight shadow-2xl backdrop:bg-black/80 sm:w-[calc(100%-3rem)]"
    >

      {item && (
        <div className="min-w-0">

          <header className="sticky top-0 z-20 flex min-w-0 items-center justify-between gap-4 border-b border-midnight/15 bg-ivory px-5 py-3 sm:px-8">

            <p className="min-w-0 text-[10px] font-bold uppercase leading-relaxed tracking-[0.15em] text-brand-dark">
              Afropolitan
              <span className="hidden sm:inline">
                {" "}&middot; The culinary collection
              </span>
            </p>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center border border-midnight/15 text-midnight transition-colors hover:border-brand-dark hover:bg-brand-dark hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark"
            >
              <X
                aria-hidden="true"
                className="h-5 w-5"
                strokeWidth={1.5}
              />
            </button>

          </header>

          <div className="grid min-w-0 md:grid-cols-2">

            <div className="min-w-0 bg-midnight">

              <div className="relative aspect-[4/5] overflow-hidden">

                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes="(max-width: 767px) 95vw, (max-width: 1100px) 48vw, 512px"
                  className={
                    item.image.kind === "promotional"
                      ? "object-contain"
                      : "object-cover"
                  }
                />

              </div>

              <p className="border-t border-white/10 px-5 py-4 text-xs leading-relaxed text-ivory/70">
                {item.image.kind === "promotional"
                  ? "Restaurant promotional artwork. Images may showcase multiple selections."
                  : "Photography from the Afropolitan collection."}
              </p>

            </div>

            <div className="flex min-w-0 flex-col p-6 sm:p-8 lg:p-10">

              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-dark">
                {category?.name ?? "The culinary collection"}
              </p>

              {item.featured && (
                <p className="mt-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-dark">

                  <span
                    aria-hidden="true"
                    className="h-px w-6 bg-champagne"
                  />

                  Featured selection

                </p>
              )}

              <h2
                id={titleId}
                className="mt-5 break-words font-serif text-4xl leading-tight text-midnight sm:text-5xl"
              >
                {item.name}
              </h2>

              <div
                aria-hidden="true"
                className="mt-6 h-px w-12 bg-champagne"
              />

              <p
                id={descriptionId}
                className="mt-6 text-base leading-relaxed text-midnight/70"
              >
                {item.description}
              </p>

              <div className="mt-8 border-y border-midnight/15 py-5">

                <p className="text-lg font-semibold text-brand-dark">
                  {formatMenuPrice(item.priceCents)}
                </p>

                <p className="mt-2 text-xs leading-relaxed text-midnight/60">
                  {item.availability === "available"
                    ? "Available"
                    : item.availability === "unavailable"
                      ? "Currently unavailable"
                      : "Availability subject to confirmation"}
                </p>

              </div>

              <section
                aria-label="Dietary and allergen information"
                className="mt-7 space-y-5"
              >

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-brand-dark">
                    Dietary information
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-midnight/65">
                    {item.dietaryLabels?.length
                      ? item.dietaryLabels.join(", ")
                      : "Dietary information has not yet been confirmed."}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-brand-dark">
                    Allergen information
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-midnight/65">
                    {item.allergens?.length
                      ? item.allergens.join(", ")
                      : "Please confirm ingredients and allergens with the restaurant before ordering."}
                  </p>
                </div>

              </section>

              {(
                menuConfiguration.demoMode ||
                item.contentStatus === "preview"
              ) && (
                <div className="mt-8 flex items-start gap-3 border border-brand-dark/20 bg-brand-dark/5 p-4">

                  <Info
                    aria-hidden="true"
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand-dark"
                    strokeWidth={1.5}
                  />

                  <div>

                    <p className="text-xs font-bold text-brand-dark">
                      Afropolitan menu preview
                    </p>

                    <p className="mt-2 text-xs leading-relaxed text-midnight/65">
                      Product details are subject to confirmation.
                      Live ordering and payments are not enabled.
                    </p>

                  </div>

                </div>
              )}

              <button
                type="button"
                onClick={onClose}
                className="mt-8 min-h-12 w-full border border-brand-dark bg-brand-dark px-6 py-4 text-xs font-bold uppercase tracking-[0.12em] text-ivory transition-colors hover:bg-midnight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark"
              >
                Continue exploring
              </button>

            </div>

          </div>

        </div>
      )}

    </dialog>
  );
}