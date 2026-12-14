import { SiteFooter } from "@/components/layout/SiteFooter";
import type { Metadata } from "next";
import Link from "next/link";

import {
  ArrowLeft,
  ShoppingBag,
  CreditCard,
  Store,
  Truck,
  ShieldCheck,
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
  title: "Checkout Preview",
  robots: {
    index: false,
    follow: false,
  },
};

const fields = [
  {
    label: "Full name",
    placeholder: "Your full name",
  },
  {
    label: "Phone number",
    placeholder: "+263",
  },
  {
    label: "Email address",
    placeholder: "Your email address",
  },
  {
    label: "Delivery address",
    placeholder: "Street address and suburb",
  },
];

export default function CheckoutPage() {
  return (
    <>
      <SiteHeader
        mobileNavigation={<MobileNavigation />}
      />

      <main id="main-content" tabIndex={-1}>

        <section className="section-dark">

          <Container className="py-16 sm:py-24">

            <EditorialLabel>
              A taste worth waiting for
            </EditorialLabel>

            <h1 className="display-title mt-6">
              Almost
              <span className="editorial-italic text-brand-light">
                {" "}time to dine.
              </span>
            </h1>

            <p className="body-large body-muted mt-6 max-w-xl">
              A seamless ordering experience,
              designed around your convenience.
            </p>

            <Link
              href="/cart"
              className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-champagne"
            >
              <ArrowLeft className="h-4 w-4" />
              Return to your selections
            </Link>

          </Container>

        </section>

        <section className="section-ivory section-space">

          <Container className="grid min-w-0 gap-12 lg:grid-cols-[1.3fr_0.8fr] lg:gap-20">

            <div className="min-w-0 space-y-12">

              <div>

                <EditorialLabel number="01">
                  Your information
                </EditorialLabel>

                <h2 className="mt-4 font-serif text-4xl text-midnight">
                  Let&apos;s get acquainted.
                </h2>

                <div className="mt-8 grid gap-6 sm:grid-cols-2">

                  {fields.map((field) => (
                    <label
                      key={field.label}
                      className="flex min-w-0 flex-col gap-3"
                    >
                      <span className="text-xs font-bold uppercase tracking-[0.1em] text-brand-dark">
                        {field.label}
                      </span>

                      <input
                        type="text"
                        disabled
                        placeholder={field.placeholder}
                        className="field-premium min-w-0 w-full"
                      />
                    </label>
                  ))}

                </div>

              </div>

              <div className="border-t border-midnight/15 pt-10">

                <EditorialLabel number="02">
                  Order preference
                </EditorialLabel>

                <h2 className="mt-4 font-serif text-4xl text-midnight">
                  Your food, your way.
                </h2>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">

                  <div className="border border-brand-dark bg-brand-dark/5 p-6">

                    <Store
                      className="h-6 w-6 text-brand-dark"
                      strokeWidth={1.5}
                    />

                    <h3 className="mt-4 font-serif text-2xl">
                      Collection
                    </h3>

                    <p className="mt-2 text-sm text-midnight/60">
                      Collect from the restaurant.
                    </p>

                  </div>

                  <div className="border border-midnight/15 p-6">

                    <Truck
                      className="h-6 w-6 text-brand-dark"
                      strokeWidth={1.5}
                    />

                    <h3 className="mt-4 font-serif text-2xl">
                      Delivery
                    </h3>

                    <p className="mt-2 text-sm text-midnight/60">
                      Subject to service availability.
                    </p>

                  </div>

                </div>

              </div>

              <div className="border-t border-midnight/15 pt-10">

                <EditorialLabel number="03">
                  Payment preference
                </EditorialLabel>

                <h2 className="mt-4 font-serif text-4xl text-midnight">
                  Simple and convenient.
                </h2>

                <div className="mt-8 flex items-start gap-5 border border-midnight/15 p-6">

                  <CreditCard
                    className="h-7 w-7 shrink-0 text-brand-dark"
                    strokeWidth={1.5}
                  />

                  <div>

                    <h3 className="font-serif text-2xl">
                      Payment options
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-midnight/60">
                      Mobile money, card and other
                      payment methods can be configured
                      for the operational website.
                    </p>

                  </div>

                </div>

              </div>

            </div>

            <aside className="self-start bg-midnight p-7 text-ivory sm:p-10 lg:sticky lg:top-8">

              <ShoppingBag
                className="h-7 w-7 text-champagne"
                strokeWidth={1.5}
              />

              <h2 className="mt-5 font-serif text-4xl">
                Your order.
              </h2>

              <div className="mt-8 space-y-5 border-y border-white/15 py-6">

                {[
                  ["Grilled Chicken", "× 2"],
                  ["Signature Sharing Platter", "× 1"],
                  ["Red Velvet Dessert", "× 1"],
                ].map(([name, quantity]) => (
                  <div
                    key={name}
                    className="flex justify-between gap-4 text-sm"
                  >
                    <span className="text-muted">
                      {name}
                    </span>

                    <span className="shrink-0">
                      {quantity}
                    </span>
                  </div>
                ))}

              </div>

              <div className="mt-6 flex flex-wrap justify-between gap-3">

                <span className="font-serif text-2xl">
                  Total
                </span>

                <span className="text-sm text-champagne">
                  To be confirmed
                </span>

              </div>

              <button
                type="button"
                disabled
                className="mt-8 min-h-14 w-full cursor-not-allowed bg-brand/60 px-5 py-4 text-xs font-bold uppercase tracking-[0.12em] text-white"
              >
                Place order - preview only
              </button>

              <div className="mt-6 flex items-start gap-3">

                <ShieldCheck className="h-5 w-5 shrink-0 text-champagne" />

                <p className="text-xs leading-relaxed text-muted">
                  Demonstration checkout. Customer
                  information is not collected and
                  no payments are processed.
                </p>

              </div>

            </aside>

          </Container>

        </section>

      </main>

      <SiteFooter />

    </>
  );
}