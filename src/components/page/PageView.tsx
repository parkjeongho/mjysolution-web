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
import { ProductTemplate } from "./ProductTemplate";
import { DatacenterTemplate } from "./DatacenterTemplate";
import { GenerativeAITemplate } from "./GenerativeAITemplate";
import { HyperEngineTemplate } from "./HyperEngineTemplate";
import { WhitePapersTemplate } from "./WhitePapersTemplate";

export async function PageView({ page }: { page: PageDef }) {
  const content = await getPageContent(page.id);
  if (!content) notFound();

  const nav = await getTranslations("nav");
  const eyebrow = nav(page.section);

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
      return (
        <ProductTemplate content={content} eyebrow={eyebrow} image={page.image} />
      );
    case "datacenter":
      return <DatacenterTemplate content={content} eyebrow={eyebrow} />;
    case "generativeAI":
      return <GenerativeAITemplate content={content} eyebrow={eyebrow} />;
    case "hyperEngine":
      return <HyperEngineTemplate content={content} eyebrow={eyebrow} />;
    case "whitePapers":
      return <WhitePapersTemplate content={content} eyebrow={eyebrow} />;
    case "content":
    default:
      return (
        <GenericContent
          content={content}
          eyebrow={eyebrow}
          image={page.image}
          lightImage={/mjy(1000|2000)/.test(page.image ?? "")}
        />
      );
  }
}
