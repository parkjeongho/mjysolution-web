"use client";

import { useState } from "react";
import { clsx } from "@/lib/clsx";

export type AccordionItem = { heading: string; items: string[] };

/** Bold the "Label:" prefix of a bullet, if it has a short leading label. */
function renderItem(text: string) {
  const idx = text.indexOf(":");
  if (idx > 0 && idx <= 70) {
    return (
      <>
        <span className="font-semibold text-ink">{text.slice(0, idx)}</span>
        {text.slice(idx)}
      </>
    );
  }
  return text;
}

export function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-4xl divide-y divide-ink/15 border-y border-ink/15">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.heading}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span
                className={clsx(
                  "text-lg font-semibold transition-colors sm:text-xl",
                  isOpen ? "text-gold-deep" : "text-ink",
                )}
              >
                {it.heading}
              </span>
              <span
                className={clsx(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors",
                  isOpen
                    ? "border-gold bg-gold text-ink"
                    : "border-paper-200 text-ink/60",
                )}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  className={clsx("transition-transform", isOpen && "rotate-180")}
                  aria-hidden
                >
                  <path
                    d="m6 9 6 6 6-6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>
            {isOpen && (
              <div className="pb-7">
                <ul className="space-y-3.5">
                  {it.items.map((b, j) => (
                    <li
                      key={j}
                      className="flex gap-3 text-[15px] leading-relaxed text-ink/75"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      <span>{renderItem(b)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
