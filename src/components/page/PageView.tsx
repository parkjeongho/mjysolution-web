import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import type { PageDef } from "@/config/pages";
import { getPageContent } from "@/lib/content";
import { GenericContent } from "./parts";
import {
  CeoTemplate,
  ExecutivesTemplate,
  PartnersTemplate,
  OfficeTemplate,
  ContactTemplate,
  BrandAssetsTemplate,
} from "./templates";

export async function PageView({ page }: { page: PageDef }) {
  const content = await getPageContent(page.id);
  if (!content) notFound();

  const nav = await getTranslations("nav");
  const common = await getTranslations("common");
  const eyebrow = nav(page.section);
  const defaultCta = {
    title: common("ctaTitle"),
    text: common("ctaText"),
    button: common("ctaButton"),
  };

  switch (page.template) {
    case "ceo":
      return <CeoTemplate content={content} eyebrow={eyebrow} />;
    case "executives":
      return <ExecutivesTemplate content={content} eyebrow={eyebrow} />;
    case "partners":
      return <PartnersTemplate content={content} eyebrow={eyebrow} />;
    case "office":
      return <OfficeTemplate content={content} eyebrow={eyebrow} />;
    case "contact":
      return <ContactTemplate content={content} eyebrow={eyebrow} />;
    case "brandAssets":
      return <BrandAssetsTemplate content={content} eyebrow={eyebrow} />;
    case "product":
    case "content":
    default:
      return (
        <GenericContent
          content={content}
          eyebrow={eyebrow}
          image={page.image}
          defaultCta={defaultCta}
        />
      );
  }
}
