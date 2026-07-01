import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { PAGES, getPageByPath } from "@/config/pages";
import { getPageContent } from "@/lib/content";
import { PageView } from "@/components/page/PageView";

type Params = { locale: string; slug: string[] };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    PAGES.map((p) => ({ locale, slug: p.path.split("/") })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const page = getPageByPath(slug.join("/"));
  if (!page) return {};
  const content = await getPageContent(page.id);
  return {
    title: content?.title,
    description: content?.lead,
  };
}

export default async function CatchAllPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const page = getPageByPath(slug.join("/"));
  if (!page) notFound();
  // Touch translations to ensure locale is loaded before rendering.
  await getTranslations("nav");
  return <PageView page={page} />;
}
