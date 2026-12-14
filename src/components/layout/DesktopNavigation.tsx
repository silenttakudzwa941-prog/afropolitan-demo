"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/data/brand";

export function DesktopNavigation() {
  const pathname = usePathname();

  const links = navigation.filter(
    (item) => item.href !== "/",
  );

  return (
    <nav
      aria-label="Main navigation"
      className="hidden xl:block"
    >
      <ul className="flex items-center gap-5 2xl:gap-8">

        {links.map((item) => {
          const isPageLink = !item.href.includes("#");

          const isActive =
            isPageLink &&
            (
              pathname === item.href ||
              pathname.startsWith(`${item.href}/`)
            );

          return (
            <li key={item.href}>

              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={[
                  "group relative inline-flex whitespace-nowrap py-3",
                  "text-[10px] font-bold uppercase tracking-[0.11em]",
                  "transition-colors duration-300",
                  isActive
                    ? "text-brand-light"
                    : "text-ivory/80 hover:text-ivory",
                ].join(" ")}
              >
                {item.label}

                <span
                  aria-hidden="true"
                  className={[
                    "absolute bottom-1 left-0 h-px w-full",
                    "origin-left bg-champagne",
                    "transition-transform duration-500",
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100",
                  ].join(" ")}
                />

              </Link>

            </li>
          );
        })}

      </ul>
    </nav>
  );
}