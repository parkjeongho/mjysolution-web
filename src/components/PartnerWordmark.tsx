import { clsx } from "@/lib/clsx";
import type { Partner } from "@/config/partners";

/**
 * Text wordmark tile for a partner. Neutral by default; reveals the brand
 * accent on hover. Swap for an official logo image by dropping a file in
 * /public/partners and rendering <Image> here.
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
        "group flex h-16 items-center justify-center rounded-xl border border-paper-200 bg-white px-6 transition-colors",
        className,
      )}
    >
      <span
        className="text-xl font-extrabold tracking-tight text-muted transition-colors group-hover:[color:var(--brand)]"
        style={{ ["--brand" as string]: partner.color }}
      >
        {partner.name}
      </span>
    </div>
  );
}
