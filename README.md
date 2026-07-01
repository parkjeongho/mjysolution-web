# MJYSOLUTION — Corporate Website

Renewed marketing site for **MJYSOLUTION CO., LTD.**, a fabless semiconductor
design company (AI accelerators, high-performance computing, and datacenter
infrastructure).

Built as a fully **responsive**, **multilingual** (English default + Korean),
statically-rendered site with a premium **black & gold** identity that reflects
the trust expected of a B2B semiconductor partner.

## Stack

- **Next.js 16** (App Router, Turbopack) · **React 19** · **TypeScript**
- **Tailwind CSS v4** — design tokens in `src/app/globals.css`
- **next-intl** — i18n routing under `/[locale]/…`, messages in `messages/`
- Static export–friendly: every page is prerendered (`generateStaticParams`).

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000  → redirects to /en
npm run build    # production build (49 prerendered pages)
npm run start    # serve the production build
```

## Project structure

```
src/
  app/[locale]/
    layout.tsx            # <html>, fonts, providers, header/footer
    page.tsx              # home (hero + partners + sections)
    [...slug]/page.tsx    # catch-all -> renders any page in config/pages.ts
    not-found.tsx
  components/
    Header.tsx            # responsive mega-menu + mobile drawer + lang switch
    Footer.tsx
    page/                 # page templates (parts, templates, PageView)
  config/
    nav.ts               # SINGLE SOURCE OF TRUTH for the menu tree
    pages.ts             # every content route + its template + hero image
    company.ts, team.ts, partners.ts
  i18n/                  # routing / navigation / request config
messages/
  en.json, ko.json       # all copy, keyed per page under `pages.<id>`
public/
  brand/  img/  team/    # logo, section imagery, executive photos
```

## How to add a **new language**

1. Add the locale code to `src/i18n/routing.ts` (`locales` + `localeNames`).
2. Copy `messages/en.json` -> `messages/<code>.json` and translate the values.

That's it — routing, the language switcher, and every page pick it up
automatically.

## How to add a **new page**

1. Add an entry to `src/config/pages.ts` (`path`, `id`, `template`, `section`,
   optional `image`).
2. Add the copy under `pages.<id>` in **every** `messages/<locale>.json`.
3. (Optional) add it to `src/config/nav.ts` to surface it in the menu.

Templates available: `content`, `product`, `ceo`, `executives`, `partners`,
`office`, `contact`, `brandAssets`.

## Content notes / assumptions

- **Executives** (`/company/executive-profile`): Lee Jeong-in (CEO),
  Lee Tae-hyun (COO), Lee Jae-hyun (CSO), An Chang-ho (CTO). CEO/COO/CTO bios
  come from the supplied deck and profile sheet; the CSO entry is role-based
  (no biography was supplied). Adjust in `messages/*.json -> pages.executiveProfile`.
- **Prices are intentionally omitted** everywhere (per brief). Product pages
  say "Contact us" for evaluation/availability. The only "$" figures are the
  COO's export-tower *awards* (US$5M/US$10M), which are credentials, not prices.
- **Partner logos** (NAVER / KT / SK telecom) are rendered as branded
  wordmarks. Drop official logo files into `public/partners/` and update
  `src/components/PartnerWordmark.tsx` to use them if desired.
- **Office building photo**: the Office Location page currently uses an
  embedded map. Add a building photo to `public/` and render it there if wanted.
- Contact form composes a `mailto:` to `contact@mjysolution.kr` (see
  `src/config/company.ts`). Swap for an API route when a backend is available.

## Deployment

Optimized for Vercel (zero-config Next.js). `npm run build` also produces a
fully static site suitable for any static host.
