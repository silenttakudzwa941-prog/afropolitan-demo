import Link from "next/link";
import { brand } from "@/data/brand";

type BrandWordmarkProps = {
  className?: string;
};

export function BrandWordmark({
  className = "",
}: BrandWordmarkProps) {
  return (
    <Link
      href="/"
      aria-label={`${brand.name} home`}
      className={`inline-flex shrink-0 flex-col items-start ${className}`}
    >
      <span
        className="font-serif text-[2.15rem] font-medium leading-none tracking-[-0.065em] text-ivory sm:text-[2.65rem]"
        aria-hidden="true"
      >
        afropolitan
        <span className="text-brand-light">.</span>
      </span>

      <span
        className="mt-2 text-[8px] font-bold uppercase leading-none tracking-[0.24em] text-muted sm:text-[9px]"
        aria-hidden="true"
      >
        Restaurant · Bar · Grill
      </span>
    </Link>
  );
}