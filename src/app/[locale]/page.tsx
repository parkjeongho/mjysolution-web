import { Fragment } from "react";
import Image from "next/image";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { ArrowRight } from "@/components/page/parts";
import { PARTNERS } from "@/config/partners";
import { HeroCarousel, type HeroSlide } from "@/components/HeroCarousel";
import {
  ProductsTechTabs,
  type ProductItem,
} from "@/components/ProductsTechTabs";

// Icons for the home Company cards, keyed by route (locale-independent).
const CARD_ICONS: Record<string, string> = {
  "/company/about": "/icons/about.png",
  "/company/contact": "/icons/contact.png",
};

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");

  const heroSlides = t.raw("hero.slides") as HeroSlide[];
  const companyCards = t.raw("company.cards") as {
    title: string;
    body: string;
    href: string;
  }[];

  return (
    <>
      {/* ------------------------------- HERO ------------------------------- */}
      <HeroCarousel
        slides={heroSlides}
        labels={{
          eyebrow: t("hero.eyebrow"),
          tagline: t("hero.tagline"),
          learnMore: t("hero.learnMore"),
        }}
      />

      {/* ----------------------------- WELCOME ------------------------------ */}
      <section className="snap-start relative flex min-h-[82vh] flex-col justify-start overflow-hidden bg-white pt-40 pb-16 sm:pt-36 lg:min-h-[70vh] lg:pt-32">
        {/* welcome note sits in the lower content area (centered, below the
            text); the top feathers into white so no rectangular edge shows and
            it never overlaps the copy above */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-x-0 bottom-0 top-[40%] overflow-hidden lg:top-[44%]">
            <Image
              src="/img/welcome.png"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-[center_50%] opacity-80 lg:opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white/40" />
          </div>
        </div>
        <Container className="relative">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <span className="eyebrow justify-center text-gold-deep">
                {t("intro.eyebrow")}
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
                {t("intro.title")}
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-6 text-lg leading-relaxed text-ink/70">
                {t("intro.body")}
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* -------------------- PRODUCTS / TECHNOLOGY (tabs) ------------------ */}
      <ProductsTechTabs
        eyebrow={t("products.eyebrow")}
        title={t("products.title")}
        desc={t("products.desc")}
        productsLabel={t("products.tabProducts")}
        technologyLabel={t("products.tabTechnology")}
        learn={t("products.learn")}
        products={t.raw("products.items") as ProductItem[]}
        technologyBody={t("products.technologyBody")}
        technologyImg="/img/tech-img.png"
      />

      {/* ---------------------------- DATACENTER ---------------------------- */}
      <section className="snap-start relative flex min-h-[82vh] flex-col justify-start overflow-hidden bg-ink text-white lg:min-h-[70vh]">
        <div className="absolute inset-0">
          <Image
            src="/img/datacenter1.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          {/* balanced darkening so centered white text stays readable over the servers */}
          <div className="absolute inset-0 bg-ink/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-ink/50" />
        </div>
        <Container className="relative pt-40 pb-16 sm:pt-36 lg:pt-32">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center text-gold-soft">
              {t("datacenter.eyebrow")}
            </span>
            <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              {t("datacenter.title")
                .split("\n")
                .map((line, i) => (
                  <Fragment key={i}>
                    {i > 0 && <br />}
                    {line}
                  </Fragment>
                ))}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/75">
              {t("datacenter.body")
                .split("\n")
                .map((seg, i) => (
                  <Fragment key={i}>
                    {/* desktop-only break (before "and") */}
                    {i > 0 && (
                      <>
                        <span className="lg:hidden"> </span>
                        <br className="hidden lg:block" />
                      </>
                    )}
                    {seg.split("~").map((sub, j) => (
                      <Fragment key={j}>
                        {/* mobile-only break (before "resilient") */}
                        {j > 0 && (
                          <>
                            <br className="lg:hidden" />
                            <span className="hidden lg:inline"> </span>
                          </>
                        )}
                        {sub}
                      </Fragment>
                    ))}
                  </Fragment>
                ))}
            </p>
            <Link
              href="/products/datacenter-gijang"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              {t("datacenter.cta")}
              <ArrowRight />
            </Link>
          </div>
        </Container>
      </section>

      {/* ----------------------------- PARTNERS ----------------------------- */}
      <section className="snap-start flex min-h-[82vh] flex-col justify-start bg-paper-100 pt-40 pb-16 sm:pt-36 lg:min-h-[70vh] lg:pt-32">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center text-gold-deep">
              {t("partners.eyebrow")}
            </span>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              {t("partners.title")}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/70">
              {t("partners.subtitle")}
            </p>
          </div>
          <div className="mx-auto mt-16 grid w-full max-w-2xl grid-cols-1 gap-5 sm:mt-20 sm:gap-6 lg:max-w-6xl lg:grid-cols-3">
            {PARTNERS.map((p) => (
              <div
                key={p.id}
                className="flex h-40 items-center justify-center rounded-2xl border border-ink/15 px-8 sm:h-48 lg:h-44"
              >
                <Image
                  src={p.logo}
                  alt={p.name}
                  width={p.w}
                  height={p.h}
                  className={`w-auto object-contain ${p.barClass}`}
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ----------------------------- COMPANY ------------------------------ */}
      <section className="snap-start flex min-h-[82vh] flex-col justify-start bg-white pt-40 pb-16 sm:pt-36 lg:min-h-[70vh] lg:pt-32">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center text-gold-deep">
              {t("company.eyebrow")}
            </span>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              {t("company.title")}
            </h2>
            <p className="mt-4 text-lg text-ink/70">{t("company.desc")}</p>
          </div>
          <div className="mx-auto mt-14 grid max-w-3xl gap-6 sm:grid-cols-2">
            {companyCards.map((c, i) => (
              <Reveal key={c.href} delay={i * 80}>
                <Link
                  href={c.href}
                  className="group block h-full rounded-2xl border border-paper-200 p-8 transition-shadow hover:shadow-card"
                >
                  {CARD_ICONS[c.href] && (
                    <Image
                      src={CARD_ICONS[c.href]}
                      alt=""
                      width={48}
                      height={48}
                      className="mb-5 h-12 w-12 object-contain"
                    />
                  )}
                  <h3 className="text-xl font-semibold text-ink">{c.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink/70">
                    {c.body}
                  </p>
                  <div className="mt-6 flex justify-end">
                    <span className="inline-flex items-center rounded-full border border-paper-200 px-5 py-2 text-xs font-semibold lowercase tracking-wide text-gold-deep transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-white">
                      {t("company.more")}
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
