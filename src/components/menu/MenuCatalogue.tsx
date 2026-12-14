"use client";

import { useState } from "react";

import {
  menuCategories,
  menuConfiguration,
} from "@/data/menu";

import { getMenuItems } from "@/lib/menu";

import type { MenuFilter } from "@/lib/menu";

import {
  MenuCategoryNavigation,
} from "./MenuCategoryNavigation";

import { MenuItemCard } from "./MenuItemCard";
import { MenuSearch } from "./MenuSearch";
import { MenuItemDialog } from "./MenuItemDialog";

import type { MenuItem } from "@/types/menu";

export function MenuCatalogue() {
  const [activeCategory, setActiveCategory] =
    useState<MenuFilter>("all");

  const [query, setQuery] = useState("");

  const [selectedItem, setSelectedItem] =
    useState<MenuItem | null>(null);

  function closeProductDetails() {
    setSelectedItem(null);
  }

  const normalizedQuery = query.trim();

  const filteredItems = getMenuItems(
    activeCategory,
    normalizedQuery,
  );

  const selectedCategory = menuCategories.find(
    (category) => category.id === activeCategory,
  );

  const collectionTitle =
    selectedCategory?.name ?? "All selections";

  const collectionDescription =
    selectedCategory?.description ??
    "Explore the complete Afropolitan preview collection.";

  const resultCount = filteredItems.length;

  const hasActiveFilters =
    activeCategory !== "all" || query.length > 0;

  function resetFilters() {
    setActiveCategory("all");
    setQuery("");
  }

  return (
    <div className="min-w-0">

      <div className="mb-10 max-w-2xl">

        <MenuSearch
          query={query}
          onQueryChange={setQuery}
        />

      </div>

      <MenuCategoryNavigation
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <div className="mt-10 flex min-w-0 flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

        <div className="min-w-0">

          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-dark">
            The selected collection
          </p>

          <h3 className="mt-3 font-serif text-3xl leading-tight text-midnight sm:text-4xl">
            {collectionTitle}
          </h3>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-midnight/65">
            {collectionDescription}
          </p>

        </div>

        <div className="flex min-w-0 flex-wrap items-center gap-4 sm:justify-end">

          <p
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="text-xs font-semibold text-brand-dark"
          >
            {resultCount}{" "}
            {resultCount === 1 ? "selection" : "selections"}
            {" "}in {collectionTitle}
            {normalizedQuery && (
              <span className="block max-w-xs break-words pt-1 font-normal text-midnight/60">
                Matching &ldquo;{normalizedQuery}&rdquo;
              </span>
            )}
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="min-h-11 shrink-0 border border-midnight/15 px-4 py-2 text-xs font-semibold text-brand-dark transition-colors hover:border-brand-dark hover:bg-brand-dark/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark"
            >
              Reset filters
            </button>
          )}

        </div>

      </div>

      {filteredItems.length > 0 ? (

        <div className="mt-8 grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

          {filteredItems.map((item) => (

            <MenuItemCard
              key={item.id}
              item={item}
              onViewDetails={setSelectedItem}
            />

          ))}

        </div>

      ) : (

        <div className="mt-8 border border-midnight/15 px-6 py-14 text-center">

          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-dark">
            Discover something different
          </p>

          <h4 className="mt-4 font-serif text-3xl text-midnight">
            No selections found.
          </h4>

          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-midnight/65">
            Try another search or explore a different culinary collection.
          </p>

          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 min-h-12 border border-brand-dark px-6 py-3 text-xs font-semibold text-brand-dark transition-colors hover:bg-brand-dark hover:text-ivory"
          >
            View all selections
          </button>

        </div>

      )}

      {menuConfiguration.demoMode && (

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-midnight/15 py-5">

          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-brand-dark">
            Afropolitan menu preview
          </p>

          <p className="text-xs leading-relaxed text-midnight/60">
            Live ordering and payments are not enabled.
          </p>

        </div>

      )}

      <MenuItemDialog
        item={selectedItem}
        onClose={closeProductDetails}
      />

    </div>
  );
}