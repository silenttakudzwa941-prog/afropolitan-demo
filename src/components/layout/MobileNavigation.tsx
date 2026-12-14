"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";

import {
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import { brand, navigation } from "@/data/brand";

export function MobileNavigation() {
  const pathname = usePathname();

  const dialogId = useId();
  const titleId = useId();

  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const [isOpen, setIsOpen] = useState(false);

  function openMenu() {
    const dialog = dialogRef.current;

    if (!dialog || dialog.open) {
      return;
    }

    dialog.showModal();
    setIsOpen(true);

    closeRef.current?.focus();
  }

  function closeMenu() {
    const dialog = dialogRef.current;

    if (dialog?.open) {
      dialog.close();
    }
  }

  function handleClose() {
    setIsOpen(false);

    if (
      triggerRef.current &&
      triggerRef.current.getClientRects().length > 0
    ) {
      triggerRef.current.focus({
        preventScroll: true,
      });
    }
  }

  // Prevent background scrolling while the dialog is open.
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Close automatically when the desktop layout becomes active.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 80rem)");

    function handleViewportChange() {
      if (desktop.matches && dialogRef.current?.open) {
        dialogRef.current.close();
      }
    }

    desktop.addEventListener("change", handleViewportChange);

    handleViewportChange();

    return () => {
      desktop.removeEventListener(
        "change",
        handleViewportChange,
      );
    };
  }, []);

  // Close on pathname changes, including browser navigation.
  useEffect(() => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
  }, [pathname]);

  return (
    <>

      {/* Mobile navigation trigger */}

      <button
        ref={triggerRef}
        type="button"
        aria-label="Open navigation menu"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={dialogId}
        onClick={openMenu}
        className="inline-flex min-h-12 min-w-12 items-center justify-center border border-white/20 text-ivory transition-colors hover:border-champagne hover:text-champagne"
      >

        <Menu
          size={25}
          strokeWidth={1.5}
          aria-hidden="true"
        />

      </button>

      {/* Native accessible full-screen dialog */}

      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-labelledby={titleId}
        onClose={handleClose}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden border-0 bg-midnight p-0 text-ivory backdrop:bg-black/80"
      >

        <div className="flex h-full flex-col overflow-hidden">

          {/* Brand announcement */}

          <div className="shrink-0 bg-brand-dark px-4 py-3 text-center">

            <p className="text-[9px] font-bold uppercase tracking-[0.16em]">

              {brand.tagline}

            </p>

          </div>

          {/* Fixed menu header */}

          <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 px-5 py-6 sm:px-10">

            <Link
              href="/"
              onClick={closeMenu}
              aria-label={`${brand.name} home`}
              className="inline-flex flex-col items-start"
            >

              <span className="font-serif text-[2.2rem] leading-none tracking-[-0.06em] sm:text-5xl">

                afropolitan
                <span className="text-brand-light">.</span>

              </span>

              <span className="mt-2 text-[8px] font-bold uppercase tracking-[0.2em] text-muted">

                Restaurant · Bar · Grill

              </span>

            </Link>

            <button
              ref={closeRef}
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation menu"
              className="flex h-12 w-12 shrink-0 items-center justify-center border border-champagne/50 text-champagne transition-colors hover:bg-champagne hover:text-midnight"
            >

              <X
                size={25}
                strokeWidth={1.5}
                aria-hidden="true"
              />

            </button>

          </div>

          {/* Independently scrollable navigation content */}

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">

            <div className="mx-auto w-full max-w-2xl px-5 py-8 sm:px-10 sm:py-12">

              <div className="mb-7 flex items-center gap-3">

                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-champagne"
                />

                <h2
                  id={titleId}
                  className="eyebrow text-champagne"
                >

                  Explore our world

                </h2>

              </div>

              <nav aria-label="Mobile navigation">

                <ul>

                  {navigation.map((item, index) => {
                    const isActive =
                      !item.href.includes("#") &&
                      (
                        pathname === item.href ||
                        (
                          item.href !== "/" &&
                          pathname.startsWith(`${item.href}/`)
                        )
                      );

                    return (
                      <li
                        key={item.href}
                        className="border-b border-white/10"
                      >

                        <Link
                          href={item.href}
                          onClick={closeMenu}
                          aria-current={
                            isActive ? "page" : undefined
                          }
                          className="group flex min-h-16 items-center gap-4 py-4 sm:gap-6"
                        >

                          <span
                            aria-hidden="true"
                            className="w-6 shrink-0 text-[10px] font-semibold tracking-wider text-champagne"
                          >

                            {String(index + 1).padStart(2, "0")}

                          </span>

                          <span
                            className={[
                              "min-w-0 flex-1 font-serif",
                              "text-[clamp(1.6rem,5vw,2.75rem)]",
                              "leading-tight tracking-[-0.025em]",
                              "transition-colors",
                              isActive
                                ? "text-brand-light"
                                : "text-ivory group-hover:text-brand-light",
                            ].join(" ")}
                          >

                            {item.label}

                          </span>

                          <ArrowUpRight
                            size={18}
                            strokeWidth={1.4}
                            aria-hidden="true"
                            className="shrink-0 text-muted transition-colors group-hover:text-champagne"
                          />

                        </Link>

                      </li>
                    );
                  })}

                </ul>

              </nav>

              {/* Reservation call to action */}

              <Link
                href="/#reservations"
                onClick={closeMenu}
                className="btn-premium btn-primary mt-8 w-full"
              >

                Reserve Your Table

                <ArrowUpRight
                  size={18}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />

              </Link>

              {/* Location and brand identity */}

              <div className="mt-9 border-t border-white/10 pt-7">

                <p className="eyebrow mb-3 text-champagne">

                  Find us

                </p>

                <p className="text-sm leading-relaxed text-muted">

                  {brand.location.venue}
                  <br />

                  {brand.location.street}
                  <br />

                  {brand.location.suburb}, {brand.location.city}
                  <br />

                  {brand.location.country}

                </p>

                <p className="eyebrow mt-8 text-brand-light">

                  Food · Culture · Connection

                </p>

              </div>

            </div>

          </div>

        </div>

      </dialog>

    </>
  );
}