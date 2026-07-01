"use client";

import { useState } from "react";
import Image from "next/image";
import { Container } from "@/components/Container";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "@/components/page/parts";
import { clsx } from "@/lib/clsx";

export type ProductItem = {
  name: string;
  tag: string;
  href: string;
  img: string;
};

/**
 * Original site's "Innovation starts here" section — a PRODUCTS / TECHNOLOGY
 * toggle. PRODUCTS shows the full lineup (both accelerators); TECHNOLOGY shows
 * the technology overview. Rebuilt responsively.
 */
export function ProductsTechTabs({
  eyebrow,
  title,
  desc,
  productsLabel,
  technologyLabel,
  learn,
  products,
  technologyBody,
  technologyImg,
}: {
  eyebrow: string;
  title: string;
  desc: string;
  productsLabel: string;
  technologyLabel: string;
  learn: string;
  products: ProductItem[];
  technologyBody: string;
  technologyImg: string;
}) {
  // TECHNOLOGY is shown first; PRODUCTS (the chip lineup) appears on click,
  // so the chip photos don't visually repeat the hero by default.
  const [active, setActive] = useState(0);
  const tabs = [technologyLabel, productsLabel];

  return (
    <section className="snap-start flex min-h-[82vh] flex-col justify-start bg-paper-100 pt-40 pb-16 sm:pt-36 lg:min-h-[70vh] lg:pt-32">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow justify-center text-gold-deep">{eyebrow}</span>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          <p className="mt-4 text-lg text-ink/70">{desc}</p>
        </div>

        {/* Tab nav */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex gap-1 rounded-full border border-paper-200 bg-white p-1">
            {tabs.map((label, i) => (
              <button
                key={label}
                type="button"
                onClick={() => setActive(i)}
                className={clsx(
                  "rounded-full px-6 py-2.5 text-sm font-semibold tracking-wide transition-colors",
                  i === active
                    ? "bg-ink text-white"
                    : "text-ink/60 hover:text-ink",
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {active === 1 ? (
          /* PRODUCTS — full lineup */
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {products.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="group block overflow-hidden rounded-3xl border border-paper-200 bg-white transition-shadow hover:shadow-card"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-ink-700 to-ink">
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(201,162,75,0.22),transparent_60%)]" />
                  <Image
                    src={p.img}
                    alt={p.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 40rem"
                    className="object-contain p-8 transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-7">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
                    {p.tag}
                  </p>
                  <div className="mt-2 flex items-center justify-between gap-4">
                    <h3 className="text-2xl font-bold text-ink">{p.name}</h3>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-ink transition-colors group-hover:text-gold-deep">
                      {learn}
                      <ArrowRight />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          /* TECHNOLOGY — overview */
          <div className="mt-12 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <div className="order-2 lg:order-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
                {technologyLabel}
              </p>
              <p className="mt-4 text-lg leading-relaxed text-ink/75">
                {technologyBody}
              </p>
            </div>
            <div className="relative order-1 overflow-hidden rounded-3xl bg-gradient-to-br from-ink-700 to-ink lg:order-2">
              <div className="relative aspect-[16/11]">
                <Image
                  src={technologyImg}
                  alt={technologyLabel}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40rem"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
