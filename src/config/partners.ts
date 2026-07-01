// Strategic partners shown on the home page and the Partners page.
// Official logos live in /public/partners (transparent PNGs, tightly cropped);
// `w`/`h` are their natural pixel dimensions so next/image keeps the ratio.
export const PARTNERS = [
  // `barClass` tunes each logo's height individually so they read at a similar
  // optical size despite very different aspect ratios (wide wordmark vs square).
  // `barClass` = home hero strip · `cardClass` = Partners page cards. Both tune
  // each logo's height individually so they read at a similar optical size
  // despite very different aspect ratios (wide wordmark vs square).
  {
    id: "naver",
    name: "NAVER",
    color: "#03C75A",
    logo: "/partners/naver.png",
    w: 1280,
    h: 246,
    barClass: "h-9 sm:h-11 lg:h-12",
    cardClass: "max-h-9 w-auto max-w-[10rem]",
  },
  {
    id: "kt",
    name: "KT",
    color: "#E4002B",
    logo: "/partners/kt.png",
    w: 2180,
    h: 1779,
    barClass: "h-14 sm:h-16 lg:h-20",
    cardClass: "h-16 w-auto",
  },
  {
    id: "skt",
    name: "SK telecom",
    color: "#EA002C",
    logo: "/partners/skt.png",
    w: 1326,
    h: 511,
    barClass: "h-16 sm:h-20 lg:h-24",
    cardClass: "h-12 w-auto",
  },
] as const;

export type Partner = (typeof PARTNERS)[number];
