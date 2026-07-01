import Image from "next/image";
import { Container } from "@/components/Container";
import { Accordion, type AccordionItem } from "@/components/Accordion";
import type { PageContent } from "@/lib/content";

type HE = {
  title: string;
  lead: string;
  banner: string;
  introHeading: string;
  introBody: string[];
  enginesTitle?: string;
  engines: AccordionItem[];
};

export function HyperEngineTemplate({
  content,
  eyebrow,
}: {
  content: PageContent;
  eyebrow: string;
}) {
  const c = content as unknown as HE;

  return (
    <>
      {/* ------------------------------ HERO ------------------------------- */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0">
          <Image
            src={c.banner}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/35 to-transparent" />
        </div>
        <Container className="relative py-24 sm:py-32">
          <div className="max-w-2xl">
            <span className="eyebrow text-gold-soft">{eyebrow}</span>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              {c.title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-white/85 sm:text-xl">
              {c.lead}
            </p>
          </div>
        </Container>
      </section>

      {/* ------------------------------ INTRO ------------------------------ */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {c.introHeading}
            </h2>
            <div className="mt-6 space-y-4">
              {c.introBody.map((p, i) => (
                <p key={i} className="text-[16px] leading-relaxed text-ink/75">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* --------------------------- ENGINES (accordion) ------------------- */}
      <section className="bg-paper-100 py-20 sm:py-24">
        <Container>
          {c.enginesTitle && (
            <h2 className="mb-12 text-center text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {c.enginesTitle}
            </h2>
          )}
          <Accordion items={c.engines} />
        </Container>
      </section>
    </>
  );
}
