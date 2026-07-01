import Image from "next/image";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import type { PageContent } from "@/lib/content";

type Card = { icon: string; title: string; body: string };
type Item = { title: string; body: string };

type DC = {
  title: string;
  lead: string;
  intro: string[];
  missionLabel: string;
  mission: string;
  introMore: string[];
  busanTitle: string;
  busanQuote: string;
  busanCards: Card[];
  gatewayTitle: string;
  gatewayCards: Card[];
  locationTitle: string;
  locationImg: string;
  locationAddress: string;
  powerTitle: string;
  powerItems: Item[];
  diagramImg: string;
  diagramCaption: string;
  fiberWaterTitle: string;
  fiberTitle: string;
  fiberItems: string[];
  waterTitle: string;
  waterItems: string[];
  costTitle: string;
  costItems: Item[];
};

function IconCard({ card }: { card: Card }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-paper-200 bg-white p-7">
      <div className="relative h-12 w-12">
        <Image src={card.icon} alt="" fill sizes="48px" className="object-contain" />
      </div>
      <h3 className="mt-5 text-lg font-semibold leading-snug text-ink">
        {card.title}
      </h3>
      {card.body && (
        <p className="mt-3 text-[15px] leading-relaxed text-ink/70">
          {card.body}
        </p>
      )}
    </div>
  );
}

function Bullets({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-paper-200 bg-white p-8">
      <h3 className="text-lg font-semibold text-ink">{title}</h3>
      <ul className="mt-4 space-y-3">
        {items.map((it, i) => (
          <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-ink/75">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function DatacenterTemplate({
  content,
  eyebrow,
}: {
  content: PageContent;
  eyebrow: string;
}) {
  const c = content as unknown as DC;

  return (
    <>
      {/* ------------------------------ HERO ------------------------------- */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0">
          <Image
            src="/img/datacenter1.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/55 to-ink" />
        </div>
        <Container className="relative py-24 text-center sm:py-32">
          <span className="eyebrow justify-center text-gold-soft">{eyebrow}</span>
          <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {c.title}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80 sm:text-xl">
            {c.lead}
          </p>
        </Container>
      </section>

      {/* ------------------------------ INTRO ------------------------------ */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            {c.intro.map((p, i) => (
              <p
                key={i}
                className="mb-4 text-lg leading-relaxed text-ink/75 last:mb-0"
              >
                {p}
              </p>
            ))}
            <p className="mt-8 text-sm font-semibold uppercase tracking-wider text-gold-deep">
              {c.missionLabel}
            </p>
            <p className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              “{c.mission}”
            </p>
            <div className="mt-8 space-y-3 border-t border-paper-200 pt-8">
              {c.introMore.map((p, i) => (
                <p key={i} className="text-[15.5px] leading-relaxed text-ink/70">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ------------------------- BUSAN GIJANG ---------------------------- */}
      <section className="bg-paper-100 py-20 sm:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {c.busanTitle}
            </h2>
            <p className="mt-4 text-lg italic text-ink/70">“{c.busanQuote}”</p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {c.busanCards.map((card) => (
              <Reveal key={card.title}>
                <IconCard card={card} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* --------------------------- GATEWAY ------------------------------- */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <h2 className="text-center text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {c.gatewayTitle}
          </h2>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {c.gatewayCards.map((card) => (
              <Reveal key={card.title}>
                <IconCard card={card} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* --------------------------- LOCATION ------------------------------ */}
      <section className="bg-paper-100 py-20 sm:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {c.locationTitle}
            </h2>
            <p className="mt-4 text-[15.5px] text-ink/70">{c.locationAddress}</p>
          </div>
          <Reveal className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-2xl border border-paper-200 bg-white">
            <div className="relative aspect-[16/9]">
              <Image
                src={c.locationImg}
                alt={c.locationTitle}
                fill
                sizes="(max-width: 1024px) 100vw, 64rem"
                className="object-cover"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ----------------------- POWER INFRASTRUCTURE ---------------------- */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <h2 className="text-center text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {c.powerTitle}
          </h2>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {c.powerItems.map((it) => (
              <Reveal
                key={it.title}
                className="rounded-2xl border border-paper-200 p-7"
              >
                <h3 className="text-lg font-semibold text-ink">{it.title}</h3>
                {it.body && (
                  <p className="mt-3 text-[15px] leading-relaxed text-ink/70">
                    {it.body}
                  </p>
                )}
              </Reveal>
            ))}
          </div>
          <Reveal className="mx-auto mt-12 max-w-4xl">
            <div className="overflow-hidden rounded-2xl border border-paper-200 bg-white">
              <div className="relative aspect-[16/9]">
                <Image
                  src={c.diagramImg}
                  alt={c.diagramCaption}
                  fill
                  sizes="(max-width: 1024px) 100vw, 56rem"
                  className="object-contain p-4"
                />
              </div>
            </div>
            <p className="mt-3 text-center text-sm text-muted">
              {c.diagramCaption}
            </p>
          </Reveal>
        </Container>
      </section>

      {/* --------------------- FIBER & WATER ------------------------------- */}
      <section className="bg-paper-100 py-20 sm:py-24">
        <Container>
          <h2 className="text-center text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {c.fiberWaterTitle}
          </h2>
          <div className="mx-auto mt-14 grid max-w-4xl gap-6 lg:grid-cols-2">
            <Bullets title={c.fiberTitle} items={c.fiberItems} />
            <Bullets title={c.waterTitle} items={c.waterItems} />
          </div>
        </Container>
      </section>

      {/* ------------------------- COST ADVANTAGE -------------------------- */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <h2 className="text-center text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {c.costTitle}
          </h2>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {c.costItems.map((it) => (
              <Reveal
                key={it.title}
                className="rounded-2xl border border-paper-200 p-8"
              >
                <h3 className="text-lg font-semibold text-ink">{it.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/70">
                  {it.body}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
