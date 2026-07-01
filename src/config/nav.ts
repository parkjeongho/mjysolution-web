/**
 * Single source of truth for the site navigation + which routes exist.
 *
 * Labels are translation keys resolved against messages/<locale>.json under
 * the `nav` namespace, so adding a language never touches this file.
 *
 * The catch-all route (`[locale]/[...slug]`) and the header both read this,
 * so a new page = one entry here + its copy in the message files.
 */

export type NavLink = {
  /** translation key under `nav` */
  labelKey: string;
  /** locale-agnostic path, e.g. "/products/mjy1000" */
  href: string;
};

export type NavGroup = {
  titleKey: string;
  /** optional: makes the group heading itself a link */
  href?: string;
  links?: NavLink[];
};

export type NavMenu = {
  key: string;
  labelKey: string;
  href?: string;
  groups: NavGroup[];
};

export const NAV: NavMenu[] = [
  {
    key: "products",
    labelKey: "products",
    groups: [
      {
        titleKey: "graphics",
        links: [
          { labelKey: "mjy1000", href: "/products/mjy1000" },
          { labelKey: "mjy2000", href: "/products/mjy2000" },
        ],
      },
      {
        titleKey: "datacenter",
        links: [
          {
            labelKey: "gijangDatacenter",
            href: "/products/datacenter-gijang",
          },
        ],
      },
    ],
  },
  {
    key: "technology",
    labelKey: "technology",
    groups: [
      {
        titleKey: "ai",
        links: [
          { labelKey: "generativeAI", href: "/technology/generative-ai" },
        ],
      },
      {
        titleKey: "hyperEngine",
        links: [
          { labelKey: "hyperEngine6", href: "/technology/hyperengine-6" },
          { labelKey: "hyperEngine5", href: "/technology/hyperengine-5" },
          { labelKey: "hyperEngine3", href: "/technology/hyperengine-3" },
        ],
      },
      {
        titleKey: "smartMedia",
        links: [
          { labelKey: "imagiaCameras", href: "/technology/imagia-cameras" },
          {
            labelKey: "imagiaMultiCamera",
            href: "/technology/imagia-multicamera",
          },
          { labelKey: "imagiaVideo", href: "/technology/imagia-video" },
        ],
      },
      { titleKey: "corePilot", href: "/technology/corepilot" },
      { titleKey: "whitePapers", href: "/technology/white-papers" },
    ],
  },
  {
    key: "company",
    labelKey: "company",
    groups: [
      {
        titleKey: "overview",
        links: [
          { labelKey: "about", href: "/company/about" },
          { labelKey: "ceoMessage", href: "/company/ceo-message" },
          { labelKey: "executiveProfile", href: "/company/executive-profile" },
          { labelKey: "awards", href: "/company/awards" },
          { labelKey: "careers", href: "/company/careers" },
        ],
      },
      {
        titleKey: "connect",
        links: [
          { labelKey: "officeLocation", href: "/company/office-location" },
          { labelKey: "contact", href: "/company/contact" },
        ],
      },
      {
        titleKey: "brand",
        links: [
          { labelKey: "brandStory", href: "/company/brand-story" },
          { labelKey: "brandAssets", href: "/company/brand-assets" },
        ],
      },
      {
        titleKey: "partners",
        href: "/company/partners",
        links: [
          { labelKey: "naver", href: "/company/partners#naver" },
          { labelKey: "kt", href: "/company/partners#kt" },
          { labelKey: "skt", href: "/company/partners#skt" },
        ],
      },
    ],
  },
];
