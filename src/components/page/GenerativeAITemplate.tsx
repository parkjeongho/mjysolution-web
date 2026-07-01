import Image from "next/image";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { clsx } from "@/lib/clsx";
import type { PageContent } from "@/lib/content";

type Section = {
  heading: string;
  body: string[];
  img?: string;
  imageSide?: string;
};
type NpuBlock = { heading: string; body: string[]; bullets: string[] };
type GenAI = {
  title: string;
  lead: string;
  banner?: string;
  tagline?: string;
  sections: Section[];
  npuTitle?: string;
  npu?: NpuBlock[];
};

export function GenerativeAITemplate({
  content,
  eyebrow,
}: {
  content: PageContent;
  eyebrow: string;
}) {
  const c = content as unknown as GenAI;

  return (
    <>
      {/* ------------------------------ HERO ------------------------------- */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0">
          <Image
            src={c.banner ?? "/img/tech_banner1.webp"}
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
            <p className="mt-6 text-lg text-white/85 sm:text-xl">{c.lead}</p>
          </div>
        </Container>
      </section>

      {/* ----------------------------- INTRO ------------------------------- */}
      {c.tagline && (
        <section className="bg-white pt-16 sm:pt-20">
          <Container>
            <p className="mx-auto max-w-3xl text-center text-2xl font-semibold leading-snug text-ink sm:text-3xl">
              {c.tagline}
            </p>
          </Container>
        </section>
      )}

      {/* ---------------------------- SECTIONS ----------------------------- */}
      {c.sections.map((s, i) =>
        s.img ? (
          <section
            key={s.heading}
            className={clsx("py-16 sm:py-20", i % 2 ? "bg-paper-100" : "bg-white")}
          >
            <Container>
              <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <Reveal
                  className={s.imageSide === "left" ? "lg:order-1" : "lg:order-2"}
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-paper-200 bg-white">
                    <Image
                      src={s.img}
                      alt={s.heading}
                      fill
                      sizes="(max-width: 1024px) 100vw, 36rem"
                      className="object-cover"
                    />
                  </div>
                </Reveal>
                <div
                  className={s.imageSide === "left" ? "lg:order-2" : "lg:order-1"}
                >
                  <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">
                    {s.heading}
                  </h2>
                  <div className="mt-5 space-y-4">
                    {s.body.map((p, j) => (
                      <p
                        key={j}
                        className="text-[16px] leading-relaxed text-ink/75"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </Container>
          </section>
        ) : (
          <section
            key={s.heading}
            className={clsx("py-16 sm:py-20", i % 2 ? "bg-paper-100" : "bg-white")}
          >
            <Container>
              <div className="mx-auto max-w-3xl text-center">
                <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">
                  {s.heading}
                </h2>
                <div className="mt-5 space-y-4">
                  {s.body.map((p, j) => (
                    <p key={j} className="text-[16px] leading-relaxed text-ink/75">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            </Container>
          </section>
        ),
      )}

      {/* -------------------------- NPU TECHNOLOGIES ----------------------- */}
      {c.npuTitle && c.npu && c.npu.length > 0 && (
      <section className="bg-ink py-20 text-white sm:py-24">
        <Container>
          <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
            {c.npuTitle}
          </h2>
          <div className="mx-auto mt-14 max-w-4xl space-y-6">
            {c.npu.map((n) => (
              <Reveal
                key={n.heading}
                className="rounded-2xl border border-line bg-ink-700 p-8"
              >
                <h3 className="text-xl font-semibold text-gold-soft">
                  {n.heading}
                </h3>
                {n.body.map((p, j) => (
                  <p
                    key={j}
                    className="mt-4 text-[15.5px] leading-relaxed text-white/75"
                  >
                    {p}
                  </p>
                ))}
                {n.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2.5">
                    {n.bullets.map((b, j) => (
                      <li
                        key={j}
                        className="flex gap-3 text-[15px] leading-relaxed text-white/70"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      )}
    </>
  );
}
