import Link from "next/link";

import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa6";

import {
  MapPin,
  ArrowUpRight,
} from "lucide-react";

import { Container } from "@/components/ui";
import { brand } from "@/data/brand";

const socialLinks = [
  {
    name: "Facebook",
    icon: FaFacebookF,
    href: brand.social.facebook,
  },
  {
    name: "Instagram",
    icon: FaInstagram,
    href: brand.social.instagram,
  },
  {
    name: "TikTok",
    icon: FaTiktok,
    href: brand.social.tiktok,
  },
  {
    name: "WhatsApp",
    icon: FaWhatsapp,
    href: brand.contact.whatsapp,
  },
];

const quickLinks = [
  { label: "The Experience", href: "/#experience" },
  { label: "Our Menu", href: "/menu" },
  { label: "After Dark", href: "/events" },
  { label: "Private Functions", href: "/#private-functions" },
  { label: "Gallery", href: "/#gallery" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-midnight text-ivory">

      <Container className="py-16 sm:py-20">

        <div className="grid min-w-0 gap-12 sm:grid-cols-2 xl:grid-cols-[1.4fr_0.8fr_1fr_0.9fr]">

          <div className="min-w-0">

            <Link
              href="/"
              aria-label="Afropolitan home"
              className="inline-block"
            >

              <span className="block font-serif text-[clamp(2.2rem,5vw,3.5rem)] leading-none tracking-[-0.065em]">
                afropolitan<span className="text-brand-light">.</span>
              </span>

              <span className="mt-3 block text-[9px] font-bold uppercase tracking-[0.24em] text-muted">
                Restaurant · Bar · Grill
              </span>

            </Link>

            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted">
              A meeting place for flavour, culture
              and connection. Come for the food,
              stay for the atmosphere.
            </p>

            <p className="mt-6 font-serif text-xl italic text-champagne">
              Good Food. Good People. Good Vibes.
            </p>

          </div>

          <div>

            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-champagne">
              Discover
            </h2>

            <nav
              aria-label="Footer navigation"
              className="mt-6 flex flex-col items-start gap-4"
            >

              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted transition-colors hover:text-ivory"
                >
                  {link.label}
                </Link>
              ))}

            </nav>

          </div>

          <div>

            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-champagne">
              Visit us
            </h2>

            <div className="mt-6 flex items-start gap-3">

              <MapPin className="mt-1 h-5 w-5 shrink-0 text-champagne" />

              <address className="text-sm not-italic leading-loose text-muted">
                {brand.location.venue}
                <br />
                {brand.location.street}
                <br />
                {brand.location.suburb}
                <br />
                {brand.location.city}, {brand.location.country}
              </address>

            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Afropolitan+Madokero+Business+Hub+Harare+Zimbabwe"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-champagne hover:text-ivory"
            >
              Get directions
              <ArrowUpRight className="h-3 w-3" />
            </a>

          </div>

          <div>

            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-champagne">
              Stay connected
            </h2>

            <div className="mt-6 flex flex-wrap gap-3">

              {socialLinks.map((social) => {
                const href: string | null = social.href;

                const icon = (
                  <social.icon
                    aria-hidden="true"
                    className="h-4 w-4"
                  />
                );

                const className =
                  "inline-flex h-11 w-11 items-center justify-center border border-champagne/35 text-champagne";

                return href ? (
                  <a
                    key={social.name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className={`${className} transition-colors hover:border-brand hover:bg-brand hover:text-white`}
                  >
                    {icon}
                  </a>
                ) : (
                  <span
                    key={social.name}
                    role="img"
                    aria-label={`${social.name} link pending confirmation`}
                    title={`${social.name} link pending confirmation`}
                    className={className}
                  >
                    {icon}
                  </span>
                );
              })}

            </div>

            <p className="mt-4 text-xs leading-relaxed text-muted">
              Official social links pending confirmation.
            </p>

            <Link
              href="/#reservations"
              className="mt-7 inline-flex items-center gap-3 border-b border-champagne/50 pb-2 text-sm font-semibold text-champagne hover:text-ivory"
            >
              Reserve your table
              <ArrowUpRight className="h-4 w-4" />
            </Link>

          </div>

        </div>

        <div className="mt-14 flex flex-wrap justify-between gap-4 border-t border-white/10 pt-7 text-xs leading-relaxed text-muted">

          <p>
            © 2026 Afropolitan Restaurant, Bar &amp; Grill.
            All rights reserved.
          </p>

          <a
            href={brand.developer.website}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-champagne"
          >
            Designed &amp; Developed by Silent Programs
          </a>

        </div>

      </Container>

    </footer>
  );
}