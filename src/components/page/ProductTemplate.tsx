import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { Link } from "@/i18n/navigation";
import type { PageContent } from "@/lib/content";
import { ArrowRight } from "./parts";

type Feature = { title: string; img: string; body: string };

/**
 * Product detail page — mirrors the original site's structure: hero, an
 * intro statement, and the "Explore the Inner Workings" feature sections,
 * rebuilt responsively. Content comes straight from the message files.
 */
export async function ProductTemplate({
  content,
  eyebrow,
  image,
}: {
  content: PageContent;
  eyebrow: string;
  image?: string;
}) {
  const c = content as unknown as {
    title: string;
    tagline: string;
    lead: string;
    docs: string;
    introTitle: string;
    introBody: string;
    featuresTitle: string;
    features: Feature[];
  };
  const nav = await getTranslations("nav");

  return (
    <>
      {/* ------------------------------ HERO ------------------------------- */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="pointer-events-none absolute inset-0 opacity-70">
          <div className="absolute -right-24 top-1/2 h-[40rem] w-[40rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,162,75,0.28),transparent_62%)]" />
        </div>
        <Container className="relative py-16 sm:py-20 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="eyebrow text-gold-soft">{eyebrow}</span>
              <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                {c.title}
              </h1>
              <p className="mt-4 text-base font-medium text-gold-soft sm:text-lg">
                {c.tagline}
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
                {c.lead}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/technology/white-papers"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-gold-soft"
                >
                  {c.docs}
                  <ArrowRight />
                </Link>
                <Link
                  href="/company/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  {nav("contactCta")}
                </Link>
              </div>
            </div>
            {image && (
              <Reveal className="relative">
                <div className="pointer-events-none absolute inset-0 -z-10 mx-auto my-auto h-[70%] w-[80%] rounded-full bg-[radial-gradient(circle,rgba(201,162,75,0.3),transparent_65%)] blur-2xl" />
                <div className="relative mx-auto aspect-square w-full max-w-[16rem] lg:max-w-sm">
                  <Image
                    src={image}
                    alt={c.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 16rem, 24rem"
                    className="object-contain drop-shadow-[0_30px_45px_rgba(0,0,0,0.6)]"
                  />
                </div>
              </Reveal>
            )}
          </div>
        </Container>
      </section>

      {/* ------------------------------ INTRO ------------------------------ */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                {c.introTitle}
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-6 text-lg leading-relaxed text-ink/75">
                {c.introBody}
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ----------------------------- FEATURES ---------------------------- */}
      <section className="bg-paper-100 py-20 sm:py-28">
        <Container>
          <h2 className="text-center text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {c.featuresTitle}
          </h2>
          <div className="mt-16 space-y-16 sm:mt-20 sm:space-y-24">
            {c.features.map((f, i) => (
              <Reveal
                key={f.title}
                className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
              >
                {/* image — alternates side on desktop */}
                <div className={i % 2 === 1 ? "lg:order-2" : "lg:order-1"}>
                  <div className="relative mx-auto aspect-square w-full max-w-[18rem]">
                    <Image
                      src={f.img}
                      alt={f.title}
                      fill
                      sizes="(max-width: 1024px) 18rem, 18rem"
                      className="object-contain"
                    />
                  </div>
                </div>
                <div className={i % 2 === 1 ? "lg:order-1" : "lg:order-2"}>
                  <span className="text-sm font-bold text-gold-deep">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                    {f.title}
                  </h3>
                  <p className="mt-4 text-[16px] leading-relaxed text-ink/75">
                    {f.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
