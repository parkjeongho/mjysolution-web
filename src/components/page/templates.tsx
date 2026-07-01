import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { PartnerWordmark } from "@/components/PartnerWordmark";
import { COMPANY } from "@/config/company";
import { TEAM } from "@/config/team";
import { PARTNERS } from "@/config/partners";
import type { PageContent } from "@/lib/content";
import { PageHero, ArrowRight } from "./parts";

/* ------------------------------ CEO Message ------------------------------ */
export function CeoTemplate({
  content,
  eyebrow,
}: {
  content: PageContent;
  eyebrow: string;
}) {
  const paragraphs = (content.blocks?.[0]?.body ?? []) as string[];
  const signName = (content.signName as string) ?? "";
  const signTitle = (content.signTitle as string) ?? "";
  return (
    <>
      <PageHero eyebrow={eyebrow} title={content.title} lead={content.lead} />
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[20rem_1fr] lg:gap-16">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-paper-100 shadow-card">
                <Image
                  src="/team/ceo.jpg"
                  alt={signName}
                  fill
                  sizes="20rem"
                  className="object-cover object-top"
                />
              </div>
              <p className="mt-4 text-lg font-semibold text-ink">{signName}</p>
              <p className="text-sm text-gold-deep">{signTitle}</p>
            </Reveal>
            <Reveal className="max-w-2xl">
              {paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="mb-5 text-[16.5px] leading-[1.9] text-ink/80"
                >
                  {p}
                </p>
              ))}
              <div className="mt-10 border-t border-paper-200 pt-6">
                <p className="text-sm text-muted">{signTitle}</p>
                <p className="mt-1 text-2xl font-bold tracking-tight text-ink">
                  {signName}
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}

/* --------------------------- Executive Profiles --------------------------- */
type ExecPerson = {
  name: string;
  title: string;
  field?: string;
  groups?: { label: string; items: string[] }[];
};

export function ExecutivesTemplate({
  content,
  eyebrow,
}: {
  content: PageContent;
  eyebrow: string;
}) {
  const people = (content.people ?? {}) as Record<string, ExecPerson>;
  return (
    <>
      <PageHero eyebrow={eyebrow} title={content.title} lead={content.lead} />
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="space-y-16">
            {TEAM.map((member, idx) => {
              const p = people[member.id];
              if (!p) return null;
              return (
                <Reveal
                  key={member.id}
                  className="grid gap-8 border-t border-paper-200 pt-12 md:grid-cols-[16rem_1fr] md:gap-12 first:border-t-0 first:pt-0"
                >
                  <div>
                    <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-paper-100 shadow-card">
                      <Image
                        src={member.photo}
                        alt={p.name}
                        fill
                        sizes="16rem"
                        className="object-cover object-top"
                        priority={idx === 0}
                      />
                    </div>
                    <p className="mt-4 text-xl font-bold text-ink">{p.name}</p>
                    <p className="text-sm font-semibold text-gold-deep">
                      {p.title}
                    </p>
                    {p.field && (
                      <p className="mt-1 text-sm text-muted">{p.field}</p>
                    )}
                  </div>
                  <div className="grid gap-8 sm:grid-cols-2">
                    {p.groups?.map((g, i) => (
                      <div key={i}>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
                          {g.label}
                        </h3>
                        <ul className="mt-3 space-y-2">
                          {g.items.map((it, j) => (
                            <li
                              key={j}
                              className="flex gap-2.5 text-[14.5px] leading-relaxed text-ink/75"
                            >
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                              {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}

/* -------------------------------- Partners -------------------------------- */
export function PartnersTemplate({
  content,
  eyebrow,
}: {
  content: PageContent;
  eyebrow: string;
}) {
  const desc = (content.partners ?? {}) as Record<
    string,
    { blurb: string; scope: string }
  >;
  return (
    <>
      <PageHero eyebrow={eyebrow} title={content.title} lead={content.lead} />
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="space-y-6">
            {PARTNERS.map((partner) => {
              const d = desc[partner.id];
              return (
                <Reveal
                  key={partner.id}
                  as="div"
                  className="scroll-mt-28"
                >
                  <div
                    id={partner.id}
                    className="grid items-center gap-6 rounded-2xl border border-paper-200 p-6 sm:grid-cols-[14rem_1fr] sm:gap-10 sm:p-8"
                  >
                    <PartnerWordmark partner={partner} className="h-24" />
                    <div>
                      <h2 className="text-xl font-bold text-ink">
                        {partner.name}
                      </h2>
                      {d?.scope && (
                        <p className="mt-1 text-sm font-medium text-gold-deep">
                          {d.scope}
                        </p>
                      )}
                      {d?.blurb && (
                        <p className="mt-3 text-[15.5px] leading-relaxed text-ink/75">
                          {d.blurb}
                        </p>
                      )}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}

/* ----------------------------- Office Location ---------------------------- */
export async function OfficeTemplate({
  content,
  eyebrow,
}: {
  content: PageContent;
  eyebrow: string;
}) {
  const t = await getTranslations("office");
  const info = content as unknown as {
    title: string;
    lead?: string;
    building?: string;
    addressLabel: string;
    address: string;
    telLabel: string;
    transitLabel: string;
    transit: string[];
  };
  const mapQuery = encodeURIComponent("서울특별시 강남구 언주로 729");
  return (
    <>
      {/* --------------------------- HERO --------------------------- */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0">
          <Image
            src="/img/building.png"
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
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <Reveal>
              {info.building && (
                <div className="mb-8 h-[360px] overflow-hidden rounded-2xl border border-paper-200 sm:h-[460px]">
                  <Image
                    src={info.building}
                    alt={info.address}
                    width={540}
                    height={690}
                    sizes="(max-width: 1024px) 100vw, 32rem"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
              <dl className="space-y-6">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
                    {info.addressLabel}
                  </dt>
                  <dd className="mt-2 text-[15.5px] leading-relaxed text-ink/80">
                    {info.address}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
                    {info.telLabel}
                  </dt>
                  <dd className="mt-2 text-[15.5px] text-ink/80">
                    <a href={`tel:${COMPANY.telHref}`} className="hover:text-ink">
                      {COMPANY.tel}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
                    {info.transitLabel}
                  </dt>
                  <dd className="mt-2">
                    <ul className="space-y-2">
                      {info.transit?.map((line, i) => (
                        <li
                          key={i}
                          className="flex gap-2.5 text-[15.5px] text-ink/80"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                          {line}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
            </Reveal>
            <Reveal className="overflow-hidden rounded-2xl border border-paper-200">
              <iframe
                title={t("mapTitle")}
                src={`https://www.google.com/maps?q=${mapQuery}&hl=${t("mapLang")}&z=17&output=embed`}
                className="h-[360px] w-full sm:h-[460px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}

/* -------------------------------- Contact --------------------------------- */
export function ContactTemplate({
  content,
  eyebrow,
}: {
  content: PageContent;
  eyebrow: string;
}) {
  const info = content as unknown as {
    title: string;
    lead?: string;
    directTitle: string;
    emailLabel: string;
    telLabel: string;
    addressLabel: string;
    address: string;
    hoursLabel: string;
    hours: string;
    interestTitle: string;
    interestLead: string;
    interests: string[];
    messageNote: string;
  };
  return (
    <>
      {/* --------------------------- HERO --------------------------- */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0">
          <Image
            src="/img/contact1.png"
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
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Reach us directly — now the primary column */}
            <Reveal>
              <h2 className="text-xl font-semibold text-ink">
                {info.directTitle}
              </h2>
              <dl className="mt-6 space-y-5 text-[15px]">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
                    {info.emailLabel}
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="text-ink/80 hover:text-ink"
                    >
                      {COMPANY.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
                    {info.telLabel}
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={`tel:${COMPANY.telHref}`}
                      className="text-ink/80 hover:text-ink"
                    >
                      {COMPANY.tel}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
                    {info.addressLabel}
                  </dt>
                  <dd className="mt-1.5 leading-relaxed text-ink/80">
                    {info.address}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
                    {info.hoursLabel}
                  </dt>
                  <dd className="mt-1.5 text-ink/80">{info.hours}</dd>
                </div>
              </dl>
            </Reveal>

            {/* Areas of interest + message guidance */}
            <Reveal className="rounded-2xl bg-paper-100 p-8">
              <h2 className="text-xl font-semibold text-ink">
                {info.interestTitle}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/70">
                {info.interestLead}
              </p>
              <ul className="mt-5 space-y-2.5">
                {info.interests.map((it, i) => (
                  <li
                    key={i}
                    className="flex gap-2.5 text-[15px] text-ink/80"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                    {it}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-paper-200 pt-6 text-[15px] leading-relaxed text-ink/70">
                {info.messageNote}
              </p>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}

/* ------------------------------ Brand Assets ------------------------------ */
export function BrandAssetsTemplate({
  content,
  eyebrow,
}: {
  content: PageContent;
  eyebrow: string;
}) {
  const info = content as unknown as {
    title: string;
    lead?: string;
    logoTitle: string;
    logoNote: string;
    download: string;
    paletteTitle: string;
    usageTitle: string;
    dos: string[];
    donts: string[];
    dosLabel: string;
    dontsLabel: string;
  };
  const palette = [
    { name: "Ink", hex: "#0A0A0B" },
    { name: "Gold", hex: "#C9A24B" },
    { name: "Gold Soft", hex: "#E0C37E" },
    { name: "Paper", hex: "#FFFFFF" },
  ];
  return (
    <>
      <PageHero eyebrow={eyebrow} title={content.title} lead={content.lead} />
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="space-y-16">
            {/* Logo */}
            <Reveal>
              <h2 className="text-xl font-semibold text-ink">
                {info.logoTitle}
              </h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="flex h-40 items-center justify-center rounded-2xl border border-paper-200 bg-white">
                  <Image
                    src="/brand/mjylogo.png"
                    alt="MJYSOLUTION logo on light"
                    width={220}
                    height={39}
                    className="h-9 w-auto"
                  />
                </div>
                <div className="flex h-40 items-center justify-center rounded-2xl bg-ink">
                  <Image
                    src="/brand/mjylogo.png"
                    alt="MJYSOLUTION logo on dark"
                    width={220}
                    height={39}
                    className="h-9 w-auto brightness-0 invert"
                  />
                </div>
              </div>
              <p className="mt-4 text-sm text-muted">{info.logoNote}</p>
              <a
                href="/brand/mjylogo.png"
                download
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink-700"
              >
                {info.download}
                <ArrowRight />
              </a>
            </Reveal>

            {/* Palette */}
            <Reveal className="border-t border-paper-200 pt-12">
              <h2 className="text-xl font-semibold text-ink">
                {info.paletteTitle}
              </h2>
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {palette.map((c) => (
                  <div
                    key={c.hex}
                    className="overflow-hidden rounded-xl border border-paper-200"
                  >
                    <div className="h-24" style={{ background: c.hex }} />
                    <div className="px-4 py-3">
                      <p className="text-sm font-semibold text-ink">{c.name}</p>
                      <p className="text-xs uppercase text-muted">{c.hex}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Usage */}
            <Reveal className="border-t border-paper-200 pt-12">
              <h2 className="text-xl font-semibold text-ink">
                {info.usageTitle}
              </h2>
              <div className="mt-6 grid gap-8 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
                    {info.dosLabel}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {info.dos?.map((d, i) => (
                      <li
                        key={i}
                        className="flex gap-2.5 text-[15px] text-ink/75"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
                    {info.dontsLabel}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {info.donts?.map((d, i) => (
                      <li
                        key={i}
                        className="flex gap-2.5 text-[15px] text-ink/75"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
