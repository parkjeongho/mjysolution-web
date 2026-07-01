"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/Container";
import { ArrowRight } from "@/components/page/parts";
import { clsx } from "@/lib/clsx";

export type HeroSlide = {
  name: string;
  desc: string;
  href: string;
  img: string;
};

type Labels = {
  eyebrow: string;
  tagline: string;
  learnMore: string;
};

const INTERVAL = 5500;

export function HeroCarousel({
  slides,
  labels,
}: {
  slides: HeroSlide[];
  labels: Labels;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = useCallback(
    (next: number) => setActive((next + slides.length) % slides.length),
    [slides.length],
  );

  useEffect(() => {
    if (paused) return;
    timer.current = setInterval(
      () => setActive((a) => (a + 1) % slides.length),
      INTERVAL,
    );
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused, slides.length]);

  return (
    <section
      className="snap-start relative overflow-hidden bg-ink text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      {/* Shared ambient background (gold circuit) */}
      <div className="absolute inset-0">
        <Image
          src="/img/bg.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-80"
        />
        {/* Keep the text side readable, let the board show through */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/70 to-ink/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 to-transparent" />
      </div>

      <Container className="relative">
        <div className="relative lg:min-h-[80vh]">
          {/* Height sizer (mobile) — invisible, reserves the slide's height so
              the absolutely-stacked slides below have something to fill. */}
          <div className="invisible lg:hidden" aria-hidden>
            <Slide slide={slides[0]} labels={labels} priority={false} />
          </div>

          {/* Slides — all absolute and fully overlapping, so the cross-fade
              never shows two offset copies of the text/buttons. */}
          {slides.map((slide, i) => (
            <div
              key={slide.name}
              className={clsx(
                "absolute inset-0 transition-opacity duration-700",
                i === active
                  ? "opacity-100"
                  : "pointer-events-none opacity-0",
              )}
              aria-hidden={i !== active}
            >
              <Slide slide={slide} labels={labels} priority={i === 0} />
            </div>
          ))}

          {/* Controls — dot navigation (centered on all breakpoints) */}
          <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2.5 lg:bottom-8">
            {slides.map((slide, i) => (
              <button
                key={slide.name}
                type="button"
                onClick={() => go(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === active}
                className={clsx(
                  "h-2 rounded-full transition-all duration-300",
                  i === active
                    ? "w-8 bg-gold"
                    : "w-2 bg-white/30 hover:bg-white/55",
                )}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function Slide({
  slide,
  labels,
  priority,
}: {
  slide: HeroSlide;
  labels: Labels;
  priority: boolean;
}) {
  return (
    <div className="flex min-h-full flex-col justify-center pt-8 pb-24 sm:pt-14 lg:pt-16 lg:pb-16">
      <div className="grid gap-5 text-center sm:gap-6 lg:grid-cols-2 lg:items-center lg:gap-12 lg:text-left">
        {/* Text (+ desktop CTAs) — identical style for every slide */}
        <div>
          <span className="eyebrow justify-center text-gold-soft lg:justify-start">
            {labels.eyebrow}
          </span>
          <h1 className="mt-5 text-[2.5rem] font-bold leading-[1.1] tracking-tight sm:text-5xl lg:mt-6 lg:text-[3.5rem] xl:text-6xl">
            <span className="block">{slide.name},</span>
            <span className="mt-1 block text-balance text-gold-gradient">
              {/* keep the last two words together so no single word is orphaned */}
              {labels.tagline.replace(/\s+(\S+)\s*$/, " $1")}
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-white/75 sm:text-lg lg:mx-0 lg:mt-6">
            {slide.desc}
          </p>
          <div className="mt-8 hidden flex-wrap gap-3 lg:flex">
            <Ctas slide={slide} labels={labels} />
          </div>
        </div>

        {/* Product visual — transparent chip floating on the dark hero */}
        <div className="relative">
          <div className="pointer-events-none absolute inset-0 -z-10 mx-auto my-auto h-[70%] w-[80%] rounded-full bg-[radial-gradient(circle,rgba(201,162,75,0.30),transparent_65%)] blur-2xl" />
          <div className="relative mx-auto aspect-[16/10] w-full max-w-[19rem] sm:max-w-md lg:aspect-[4/3] lg:max-w-xl">
            <Image
              src={slide.img}
              alt={slide.name}
              fill
              priority={priority}
              sizes="(max-width: 640px) 19rem, (max-width: 1024px) 28rem, 36rem"
              className="object-contain drop-shadow-[0_30px_45px_rgba(0,0,0,0.6)]"
            />
          </div>
        </div>

        {/* Mobile CTAs — below the chip, centered */}
        <div className="flex flex-wrap justify-center gap-3 lg:hidden">
          <Ctas slide={slide} labels={labels} />
        </div>
      </div>
    </div>
  );
}

function Ctas({ slide, labels }: { slide: HeroSlide; labels: Labels }) {
  return (
    <Link
      href={slide.href}
      className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-gold-soft"
    >
      {labels.learnMore}
      <ArrowRight />
    </Link>
  );
}
