import { SiteFooter } from "@/components/layout/SiteFooter";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import {
  ShoppingBag,
  ArrowLeft,
  ArrowUpRight,
  Minus,
  Plus,
  Trash2,
} from "lucide-react";

import {
  SiteHeader,
  MobileNavigation,
} from "@/components/layout";

import {
  Container,
  EditorialLabel,
} from "@/components/ui";

import { brand } from "@/data/brand";

export const metadata: Metadata = {
  title: "Your Selections",
  robots: {
    index: false,
    follow: false,
  },
};

const selections = [
  {
    name: "Grilled Chicken",
    category: "From the Grill",
    image: "/images/promotions/grilled-chicken.webp",
    quantity: 2,
    promotional: true,
  },
  {
    name: "Signature Sharing Platter",
    category: "Sharing Platters",
    image: "/images/food/sharing-platter.webp",
    quantity: 1,
    promotional: false,
  },
  {
    name: "Red Velvet Dessert",
    category: "Sweet Endings",
    image: "/images/promotions/red-velvet-dessert.webp",
    quantity: 1,
    promotional: true,
  },
];

export default function CartPage() {
  return (
    <>
      <SiteHeader
        mobileNavigation={<MobileNavigation />}
      />

      <main id="main-content" tabIndex={-1}>

        <section className="section-dark relative overflow-hidden">

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(8,123,133,0.22),transparent_65%)]"
          />

          <Container className="relative py-16 sm:py-24">

            <EditorialLabel>
              Your dining experience
            </EditorialLabel>

            <h1 className="display-title mt-6">
              Good taste.
              <span className="editorial-italic block text-brand-light">
                Great choices.
              </span>
            </h1>

            <p className="body-large body-muted mt-6 max-w-xl">
              A collection of flavours worth looking
              forward to. Review your selections before
              completing your order.
            </p>

            <Link
              href="/menu"
              className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-champagne"
            >
              <ArrowLeft className="h-4 w-4" />
              Continue exploring the menu
            </Link>

          </Container>

        </section>

        <section className="section-ivory section-space">

          <Container>

            <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-midnight/15 pb-6">

              <div className="flex items-center gap-4">
                <ShoppingBag
                  className="h-6 w-6 text-brand-dark"
                  strokeWidth={1.5}
                />

                <h2 className="font-serif text-3xl text-midnight">
                  Your selections
                </h2>
              </div>

              <span className="text-xs font-bold uppercase tracking-[0.15em] text-brand-dark">
                04 sample items
              </span>

            </div>

            <div className="grid min-w-0 gap-10 lg:grid-cols-[1.4fr_0.8fr] lg:gap-16">

              <div className="min-w-0">

                {selections.map((item) => (
                  <article
                    key={item.name}
                    className="grid min-w-0 grid-cols-[88px_minmax(0,1fr)] gap-4 border-b border-midnight/15 py-6 sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-7"
                  >

                    <div className="relative aspect-square overflow-hidden bg-midnight">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="140px"
                        className={
                          item.promotional
                            ? "object-contain"
                            : "object-cover"
                        }
                      />
                    </div>

                    <div className="min-w-0">

                      <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-brand-dark">
                        {item.category}
                      </p>

                      <h3 className="mt-2 break-words font-serif text-2xl text-midnight sm:text-3xl">
                        {item.name}
                      </h3>

                      <p className="mt-2 text-xs text-midnight/60">
                        Price to be confirmed
                      </p>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

                        <div
                          aria-label={`Sample quantity: ${item.quantity}`}
                          className="inline-flex items-center border border-midnight/20"
                        >
                          <button
                            type="button"
                            disabled
                            aria-label="Decrease quantity - preview only"
                            className="p-3 text-midnight/50"
                          >
                            <Minus className="h-3 w-3" />
                          </button>

                          <span className="px-3 text-sm font-semibold tabular-nums">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            disabled
                            aria-label="Increase quantity - preview only"
                            className="p-3 text-midnight/50"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          disabled
                          aria-label={`Remove ${item.name} - preview only`}
                          className="p-3 text-midnight/40"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>

                      </div>

                    </div>

                  </article>
                ))}

                <p className="mt-6 text-xs leading-relaxed text-midnight/60">
                  This is an illustrative shopping cart.
                  Selections and quantity controls are
                  presented for demonstration purposes.
                </p>

              </div>

              <aside className="self-start bg-midnight p-7 text-ivory sm:p-10 lg:sticky lg:top-8">

                <EditorialLabel>
                  The finishing touch
                </EditorialLabel>

                <h2 className="mt-5 font-serif text-4xl">
                  Order summary.
                </h2>

                <div className="mt-8 space-y-5 border-y border-white/15 py-6">

                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-muted">Items</span>
                    <span>04</span>
                  </div>

                  <div className="flex flex-wrap justify-between gap-4 text-sm">
                    <span className="text-muted">Subtotal</span>
                    <span>To be confirmed</span>
                  </div>

                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-muted">Delivery</span>
                    <span>Not calculated</span>
                  </div>

                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">

                  <span className="font-serif text-2xl">
                    Total
                  </span>

                  <span className="text-sm font-semibold text-champagne">
                    Awaiting pricing
                  </span>

                </div>

                <Link
                  href="/checkout"
                  className="mt-8 flex min-h-14 items-center justify-between gap-3 bg-brand px-6 py-4 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-brand-dark"
                >
                  Preview checkout
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                <p className="mt-5 text-xs leading-relaxed text-muted">
                  Website demonstration. No actual order
                  or payment will be submitted.
                </p>

              </aside>

            </div>

          </Container>

        </section>

      </main>

      <SiteFooter />

    </>
  );
}