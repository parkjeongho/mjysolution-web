import Image from "next/image";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { Link } from "@/i18n/navigation";
import type { ContentBlock, PageContent } from "@/lib/content";

/** Dark hero band used at the top of every content page. */
export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  lightImage = false,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  image?: string;
  /** true for product photos with light backgrounds → framed as a lit card */
  lightImage?: boolean;
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute inset-0 opacity-[0.18]">
        <div className="absolute -right-32 top-1/2 h-[42rem] w-[42rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,162,75,0.55),transparent_62%)]" />
      </div>
      <Container className="relative py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="eyebrow text-gold-soft">{eyebrow}</span>
            <h1 className="mt-5 text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl lg:text-[3.25rem]">
              {title}
            </h1>
            {lead && (
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
                {lead}
              </p>
            )}
          </div>
          {image &&
            (lightImage ? (
              // Transparent product chip floating on the dark hero
              <Reveal className="relative">
                <div className="pointer-events-none absolute inset-0 -z-10 mx-auto my-auto h-[70%] w-[80%] rounded-full bg-[radial-gradient(circle,rgba(201,162,75,0.30),transparent_65%)] blur-2xl" />
                <div className="relative mx-auto aspect-[4/3] w-full max-w-md lg:max-w-xl">
                  <Image
                    src={image}
                    alt={title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 36rem"
                    className="object-contain drop-shadow-[0_30px_45px_rgba(0,0,0,0.6)]"
                    priority
                  />
                </div>
              </Reveal>
            ) : (
              <Reveal className="relative">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-white/10">
                  <Image
                    src={image}
                    alt={title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42rem"
                    className="object-cover"
                    priority
                  />
                </div>
              </Reveal>
            ))}
        </div>
      </Container>
    </section>
  );
}

/** Editorial content blocks: heading on the left, body on the right. */
export function ContentSections({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <section className="bg-white py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-3xl space-y-14">
          {blocks.map((block, i) => (
            <Reveal
              key={i}
              className="border-t border-paper-200 pt-10"
            >
              {block.heading && (
                <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                  {block.heading}
                </h2>
              )}
              <div className={block.heading ? "mt-5" : ""}>
                {block.body?.map((p, j) => (
                  <p
                    key={j}
                    className="mb-4 text-[15.5px] leading-relaxed text-ink/75 last:mb-0"
                  >
                    {p}
                  </p>
                ))}
                {block.bullets && (
                  <ul className="mt-5 space-y-3">
                    {block.bullets.map((b, j) => (
                      <li key={j} className="flex gap-3 text-[15.5px] text-ink/75">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/** Metric strip (dark). Numbers should never imply price. */
export function StatBand({
  stats,
}: {
  stats: { value: string; label: string }[];
}) {
  return (
    <section className="bg-ink-800 py-14">
      <Container>
        <dl className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal as="div" key={i} delay={i * 60}>
              <dt className="text-3xl font-bold text-gold-soft sm:text-4xl">
                {s.value}
              </dt>
              <dd className="mt-2 text-sm text-white/60">{s.label}</dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}

/** Spec table for product pages. */
export function SpecTable({
  title,
  specs,
}: {
  title: string;
  specs: { label: string; value: string }[];
}) {
  return (
    <section className="bg-paper-100 py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-4xl">
          <span className="eyebrow">{title}</span>
          <dl className="mt-8 divide-y divide-paper-200 border-y border-paper-200">
            {specs.map((s, i) => (
              <div
                key={i}
                className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[16rem_1fr] sm:gap-6"
              >
                <dt className="text-sm font-semibold text-ink">{s.label}</dt>
                <dd className="text-[15.5px] text-ink/75">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}

/** Closing call-to-action band. */
export function CtaBand({
  title,
  text,
  button,
  href = "/company/contact",
}: {
  title: string;
  text: string;
  button: string;
  href?: string;
}) {
  return (
    <section className="bg-ink py-16 sm:py-20">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-line bg-ink-700 p-8 sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">{title}</h2>
            <p className="mt-3 text-white/65">{text}</p>
          </div>
          <Link
            href={href}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-gold-soft"
          >
            {button}
            <ArrowRight />
          </Link>
        </div>
      </Container>
    </section>
  );
}

export function ArrowRight() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Fallback: render whatever generic content a page provides. */
export function GenericContent({
  content,
  eyebrow,
  image,
  lightImage = false,
}: {
  content: PageContent;
  eyebrow: string;
  image?: string;
  lightImage?: boolean;
}) {
  const banner = (content as { banner?: string }).banner;
  return (
    <>
      {banner ? (
        <section className="relative overflow-hidden bg-ink text-white">
          <div className="absolute inset-0">
            <Image
              src={banner}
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
                {content.title}
              </h1>
              {content.lead && (
                <p className="mt-6 text-lg leading-relaxed text-white/85 sm:text-xl">
                  {content.lead}
                </p>
              )}
            </div>
          </Container>
        </section>
      ) : (
        <PageHero
          eyebrow={eyebrow}
          title={content.title}
          lead={content.lead}
          image={image}
          lightImage={lightImage}
        />
      )}
      {content.stats && content.stats.length > 0 && (
        <StatBand stats={content.stats} />
      )}
      {content.blocks && content.blocks.length > 0 && (
        <ContentSections blocks={content.blocks} />
      )}
      {content.specs && content.specs.length > 0 && (
        <SpecTable title="Specifications" specs={content.specs} />
      )}
    </>
  );
}
