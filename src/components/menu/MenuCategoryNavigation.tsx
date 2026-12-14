"use client";

import {
  menuCategories,
  menuItems,
} from "@/data/menu";

import type { MenuFilter } from "@/lib/menu";

interface MenuCategoryNavigationProps {
  activeCategory: MenuFilter;
  onCategoryChange: (category: MenuFilter) => void;
}

export function MenuCategoryNavigation({
  activeCategory,
  onCategoryChange,
}: MenuCategoryNavigationProps) {
  const categories = [
    {
      id: "all" as const,
      name: "All selections",
      count: menuItems.length,
    },
    ...menuCategories.map((category) => ({
      id: category.id,
      name: category.name,
      count: menuItems.filter(
        (item) => item.categoryId === category.id,
      ).length,
    })),
  ];

  return (
    <div className="min-w-0">

      <div className="flex flex-wrap items-end justify-between gap-4">

        <div>

          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-dark">
            Find your flavour
          </p>

          <h3 className="mt-3 font-serif text-3xl leading-tight text-midnight sm:text-4xl">
            Explore our collections.
          </h3>

        </div>

        <p className="text-xs leading-relaxed text-midnight/60">
          Choose a collection to discover its selections.
        </p>

      </div>

      <div
        role="group"
        aria-label="Filter menu by category"
        className="mt-7 flex min-w-0 flex-wrap gap-2 sm:gap-3"
      >

        {categories.map((category) => {
          const isActive =
            activeCategory === category.id;

          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={isActive}
              onClick={() =>
                onCategoryChange(category.id)
              }
              className={`group inline-flex min-h-12 max-w-full items-center justify-center gap-3 border px-4 py-3 text-left text-xs font-semibold leading-relaxed transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark sm:px-5 ${
                isActive
                  ? "border-brand-dark bg-brand-dark text-ivory"
                  : "border-midnight/15 bg-transparent text-midnight hover:border-brand-dark hover:text-brand-dark"
              }`}
            >

              <span className="min-w-0">
                {category.name}
              </span>

              <span
                aria-hidden="true"
                className={`shrink-0 border-l pl-3 text-[10px] tabular-nums ${
                  isActive
                    ? "border-white/25 text-ivory/80"
                    : "border-midnight/15 text-brand-dark"
                }`}
              >
                {String(category.count).padStart(2, "0")}
              </span>

            </button>
          );
        })}

      </div>

      <div
        aria-hidden="true"
        className="mt-8 h-px bg-midnight/15"
      />

    </div>
  );
}