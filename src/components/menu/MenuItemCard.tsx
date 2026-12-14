import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { menuCategories } from "@/data/menu";
import { formatMenuPrice } from "@/lib/menu";

import type { MenuItem } from "@/types/menu";

interface MenuItemCardProps {
  item: MenuItem;
  onViewDetails: (item: MenuItem) => void;
}

export function MenuItemCard({
  item,
  onViewDetails,
}: MenuItemCardProps) {
  const category = menuCategories.find(
    (entry) => entry.id === item.categoryId,
  );

  const isPromotional =
    item.image.kind === "promotional";

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden border border-midnight/15 bg-white/40 transition-shadow duration-300 hover:shadow-xl">

      <div className="relative aspect-[3/4] overflow-hidden bg-midnight">

        <Image
          src={item.image.src}
          alt={item.image.alt}
          fill
          sizes="(max-width: 639px) 90vw, (max-width: 1279px) 45vw, 30vw"
          className={
            isPromotional
              ? "object-contain"
              : "object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
          }
        />

        {!isPromotional && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
          />
        )}

        {item.featured && !isPromotional && (
          <div className="absolute left-4 top-4 border border-champagne/50 bg-midnight/90 px-3 py-2">

            <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-champagne">
              Featured selection
            </span>

          </div>
        )}

      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">

        <div className="flex flex-wrap items-center justify-between gap-3">

          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-dark">
            {category?.name ?? "The culinary collection"}
          </p>

          <span className="text-[10px] font-semibold tabular-nums text-midnight/45">
            {String(item.sortOrder).padStart(2, "0")}
          </span>

        </div>

        <h4 className="mt-4 break-words font-serif text-3xl leading-tight text-midnight">
          {item.name}
        </h4>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-midnight/65">
          {item.description}
        </p>

        {item.featured && isPromotional && (
          <p className="mt-5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-dark">

            <span
              aria-hidden="true"
              className="h-px w-5 bg-champagne"
            />

            Featured selection

          </p>
        )}

        <div className="mt-6 border-t border-midnight/15 pt-5">

          <p className="text-sm font-semibold text-brand-dark">
            {formatMenuPrice(item.priceCents)}
          </p>

          {item.contentStatus === "preview" && (
            <p className="mt-2 text-xs leading-relaxed text-midnight/60">
              Preview selection
            </p>
          )}

          {item.availability === "unavailable" && (
            <p className="mt-2 text-xs font-medium text-midnight/70">
              Currently unavailable
            </p>
          )}

        </div>

        <button
          type="button"
          onClick={() => onViewDetails(item)}
          aria-label={`View details for ${item.name}`}
          aria-haspopup="dialog"
          className="mt-6 flex min-h-12 w-full items-center justify-between gap-3 border border-brand-dark/30 px-4 py-3 text-xs font-bold uppercase tracking-[0.12em] text-brand-dark transition-colors hover:border-brand-dark hover:bg-brand-dark hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark"
        >
          <span>View details</span>

          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 shrink-0"
            strokeWidth={1.5}
          />
        </button>

      </div>

    </article>
  );
}