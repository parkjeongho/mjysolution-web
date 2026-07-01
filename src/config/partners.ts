// Strategic partners shown on the home page and the Partners page.
// Brand-approximate accent colors; official logos can replace the wordmarks.
export const PARTNERS = [
  { id: "naver", name: "NAVER", color: "#03C75A" },
  { id: "kt", name: "kt", color: "#E4002B" },
  { id: "skt", name: "SK telecom", color: "#EA002C" },
] as const;

export type Partner = (typeof PARTNERS)[number];
