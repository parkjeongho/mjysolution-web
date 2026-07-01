import Image from "next/image";
import { clsx } from "@/lib/clsx";
import type { Partner } from "@/config/partners";

/**
 * Official partner logo, normalized to a consistent optical size via a dual
 * height/width cap (logos have very different aspect ratios). Falls back to a
 * branded text wordmark if no logo file is set.
 */
export function PartnerWordmark({
  partner,
  className,
}: {
  partner: Partner;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "flex h-16 items-center justify-center rounded-xl border border-paper-200 bg-white px-6",
        className,
      )}
    >
      <Image
        src={partner.logo}
        alt={partner.name}
        width={partner.w}
        height={partner.h}
        className={`object-contain ${partner.cardClass}`}
      />
    </div>
  );
}
