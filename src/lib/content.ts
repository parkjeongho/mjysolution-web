import { getMessages } from "next-intl/server";

export type ContentBlock = {
  heading?: string;
  body?: string[];
  bullets?: string[];
};

export type PageContent = {
  title: string;
  lead?: string;
  intro?: string;
  blocks?: ContentBlock[];
  specs?: { label: string; value: string }[];
  stats?: { value: string; label: string }[];
  cta?: { title: string; text: string; button: string };
  // template-specific extras (partners, executives, etc.)
  [key: string]: unknown;
};

export async function getPageContent(id: string): Promise<PageContent | null> {
  const messages = await getMessages();
  const pages = (messages as Record<string, unknown>).pages as
    | Record<string, PageContent>
    | undefined;
  return pages?.[id] ?? null;
}
