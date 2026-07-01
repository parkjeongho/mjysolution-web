import Image from "next/image";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { PartnerWordmark } from "@/components/PartnerWordmark";
import { ArrowRight } from "@/components/page/parts";
import { PARTNERS } from "@/config/partners";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");

  const products = t.raw("products.items") as {
    name: string;
    tag: string;
    desc: string;
    href: string;
    img: string;
  }[];
  const tech = t.raw("tech.items") as { title: string; desc: string }[];
  const values = t.raw("values.items") as { title: string; desc: string }[];

  return (
    <>
      {/* ------------------------------- HERO ------------------------------- */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0">
          <Image
            src="/img/hyperengine.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent" />
        </div>
        <Container className="relative">
          <div className="flex min-h-[78vh] max-w-3xl flex-col justify-center py-24">
            <Reveal>
              <span className="eyebrow text-gold-soft">{t("hero.eyebrow")}</span>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
                {t("hero.title")}
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
                {t("hero.subtitle")}
              </p>
            </Reveal>
            <Reveal delay={240} className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/products/mjy1000"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-gold-soft"
              >
                {t("hero.ctaPrimary")}
                <ArrowRight />
              </Link>
              <Link
                href="/company/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                {t("hero.ctaSecondary")}
              </Link>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ----------------------------- PARTNERS ----------------------------- */}
      <section className="border-b border-paper-200 bg-white py-12">
        <Container>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            {t("partners.eyebrow")}
          </p>
          <div className="mx-auto mt-7 grid max-w-3xl grid-cols-1 gap-4 xs:grid-cols-3">
            {PARTNERS.map((p) => (
              <PartnerWordmark key={p.id} partner={p} />
            ))}
          </div>
        </Container>
      </section>

      {/* ------------------------------ INTRO ------------------------------- */}
      <section className="bg-white py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <span className="eyebrow justify-center text-gold-deep">
                {t("intro.eyebrow")}
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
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

      {/* ----------------------------- PRODUCTS ----------------------------- */}
      <section className="bg-paper-100 py-20 sm:py-28">
        <Container>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow text-gold-deep">
                {t("products.eyebrow")}
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {t("products.title")}
              </h2>
            </div>
            <Link
              href="/products/mjy1000"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-deep hover:text-gold"
            >
              {t("products.all")}
              <ArrowRight />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {products.map((p, i) => (
              <Reveal key={p.href} delay={i * 80}>
                <Link
                  href={p.href}
                  className="group block overflow-hidden rounded-3xl border border-paper-200 bg-white transition-shadow hover:shadow-card"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-ink">
                    <Image
                      src={p.img}
                      alt={p.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 40rem"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-7">
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
                      {p.tag}
                    </p>
                    <h3 className="mt-2 text-2xl font-bold text-ink">{p.name}</h3>
                    <p className="mt-3 text-[15.5px] leading-relaxed text-ink/70">
                      {p.desc}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink group-hover:text-gold-deep">
                      {t("products.learn")}
                      <ArrowRight />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------------------------- TECHNOLOGY ---------------------------- */}
      <section className="bg-white py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center text-gold-deep">
              {t("tech.eyebrow")}
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t("tech.title")}
            </h2>
            <p className="mt-4 text-lg text-ink/70">{t("tech.subtitle")}</p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {tech.map((item, i) => (
              <Reveal
                key={item.title}
                delay={i * 70}
                className="rounded-2xl border border-paper-200 p-7"
              >
                <span className="text-sm font-bold text-gold-deep">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink/70">
                  {item.desc}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------------------------- DATACENTER ---------------------------- */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0">
          <Image
            src="/img/datacenter.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/60" />
        </div>
        <Container className="relative py-24">
          <div className="max-w-2xl">
            <span className="eyebrow text-gold-soft">
              {t("datacenter.eyebrow")}
            </span>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              {t("datacenter.title")}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/75">
              {t("datacenter.body")}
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

      {/* ------------------------------ VALUES ------------------------------ */}
      <section className="bg-white py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center text-gold-deep">
              {t("values.eyebrow")}
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t("values.title")}
            </h2>
          </div>
          <div className="mt-14 grid gap-8 sm:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 80} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-lg font-bold text-gold-deep">
                  {i + 1}
                </div>
                <h3 className="mt-5 text-xl font-semibold text-ink">
                  {v.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink/70">
                  {v.desc}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ------------------------------- CTA -------------------------------- */}
      <section className="bg-ink py-20">
        <Container>
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-line bg-ink-700 p-10 sm:p-14 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                {t("cta.title")}
              </h2>
              <p className="mt-4 text-white/70">{t("cta.text")}</p>
            </div>
            <Link
              href="/company/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gold px-8 py-4 text-sm font-semibold text-ink transition-colors hover:bg-gold-soft"
            >
              {t("cta.button")}
              <ArrowRight />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
