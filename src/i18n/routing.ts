import { defineRouting } from "next-intl/routing";

// To add a new language: add its code here and create messages/<code>.json.
// English is the default locale (served without a prefix rewrite fallback).
export const routing = defineRouting({
  locales: ["en", "ko"],
  defaultLocale: "en",
  localePrefix: "always",
});

export type Locale = (typeof routing.locales)[number];

export const localeNames: Record<Locale, string> = {
  en: "English",
  ko: "한국어",
};
