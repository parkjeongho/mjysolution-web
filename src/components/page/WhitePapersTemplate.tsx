import Image from "next/image";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { ArrowRight } from "./parts";
import type { PageContent } from "@/lib/content";

type Paper = {
  title: string;
  date: string;
  url: string;
  summary?: string;
  highlights?: string[];
};
type WP = {
  title: string;
  lead?: string;
  banner?: string;
  downloadLabel: string;
  papers: Paper[];
};

export function WhitePapersTemplate({
  content,
  eyebrow,
}: {
  content: PageContent;
  eyebrow: string;
}) {
  const c = content as unknown as WP;

  return (
    <>
      {/* ------------------------------ HERO ------------------------------- */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0">
          <Image
            src={c.banner ?? "/img/tech_banner16.webp"}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
        </div>
        <Container className="relative py-24 sm:py-32">
          <div className="max-w-2xl">
            <span className="eyebrow text-gold-soft">{eyebrow}</span>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              {c.title}
            </h1>
            {c.lead && (
              <p className="mt-6 text-lg leading-relaxed text-white/85 sm:text-xl">
                {c.lead}
              </p>
            )}
          </div>
        </Container>
      </section>

      {/* ----------------------------- PAPERS ------------------------------ */}
      <section className="bg-paper-100 py-20 sm:py-24">
        <Container>
          <div className="mx-auto max-w-4xl space-y-8">
            {c.papers.map((p) => (
              <Reveal
                as="article"
                key={p.title}
                className="rounded-3xl border border-ink/10 bg-white p-8 shadow-sm sm:p-10"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
                  {p.date}
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                  {p.title}
                </h2>
                {p.summary && (
                  <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-ink/75">
                    {p.summary}
                  </p>
                )}
                {p.highlights && p.highlights.length > 0 && (
                  <ul className="mt-7 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                    {p.highlights.map((h, i) => (
                      <li
                        key={i}
                        className="flex gap-2.5 text-[15px] leading-relaxed text-ink/80"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        {h}
                      </li>
                    ))}
                  </ul>
                )}
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mx-auto mt-8 flex w-fit items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink-700"
                >
                  {c.downloadLabel}
                  <ArrowRight />
                </a>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
