"use client";

import { useId, useRef } from "react";
import { Search, X } from "lucide-react";

interface MenuSearchProps {
  query: string;
  onQueryChange: (query: string) => void;
}

export function MenuSearch({
  query,
  onQueryChange,
}: MenuSearchProps) {
  const inputId = useId();
  const descriptionId = useId();

  const inputRef = useRef<HTMLInputElement>(null);

  function clearSearch() {
    onQueryChange("");
    inputRef.current?.focus();
  }

  return (
    <div
      role="search"
      aria-label="Search the Afropolitan menu"
      className="min-w-0"
    >

      <label
        htmlFor={inputId}
        className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-dark"
      >
        Discover your favourites
      </label>

      <div className="mt-3 flex min-w-0 items-center gap-3 border border-midnight/20 bg-white/40 px-4 transition-colors focus-within:border-brand-dark sm:px-5">

        <Search
          aria-hidden="true"
          className="h-5 w-5 shrink-0 text-brand-dark"
          strokeWidth={1.5}
        />

        <input
          ref={inputRef}
          id={inputId}
          type="search"
          value={query}
          onChange={(event) =>
            onQueryChange(event.target.value)
          }
          placeholder="Search our menu..."
          aria-describedby={descriptionId}
          autoComplete="off"
          maxLength={120}
          className="min-h-14 min-w-0 flex-1 bg-transparent py-4 text-base text-midnight outline-none placeholder:text-midnight/50 [&::-webkit-search-cancel-button]:hidden"
        />

        {query.length > 0 && (
          <button
            type="button"
            onClick={clearSearch}
            aria-label="Clear menu search"
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center text-brand-dark transition-colors hover:bg-brand-dark/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark"
          >
            <X
              aria-hidden="true"
              className="h-5 w-5"
              strokeWidth={1.5}
            />
          </button>
        )}

      </div>

      <p
        id={descriptionId}
        className="mt-3 text-xs leading-relaxed text-midnight/60"
      >
        Search by dish name, description or culinary collection.
      </p>

    </div>
  );
}