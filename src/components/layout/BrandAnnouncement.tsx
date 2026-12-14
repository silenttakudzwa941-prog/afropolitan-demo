import { MapPin } from "lucide-react";
import { brand } from "@/data/brand";
import { Container } from "@/components/ui";

export function BrandAnnouncement() {
  return (
    <div className="border-b border-white/10 bg-brand-dark text-ivory">

      <Container className="flex min-h-10 items-center justify-center gap-4 py-2 lg:justify-between">

        <p className="text-center text-[9px] font-bold uppercase tracking-[0.18em] sm:text-[10px]">
          {brand.tagline}
        </p>

        <div className="hidden items-center gap-2 lg:flex">

          <MapPin
            size={13}
            strokeWidth={1.5}
            aria-hidden="true"
          />

          <span className="text-[10px] font-semibold uppercase tracking-[0.12em]">
            {brand.location.suburb}, {brand.location.city}
          </span>

        </div>

      </Container>

    </div>
  );
}