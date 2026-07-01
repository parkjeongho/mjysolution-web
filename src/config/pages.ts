/**
 * Registry of every content route under `[locale]/…`.
 *
 * `id` maps to a block of copy in messages/<locale>.json under `pages.<id>`.
 * `template` selects how that copy is rendered. `section` drives the breadcrumb
 * eyebrow. Adding a page = add an entry here + copy in the message files
 * (+ an entry in config/nav.ts if it should appear in the menu).
 */

export type PageTemplate =
  | "content" // generic: hero + lead + blocks (+ optional specs/stats/gallery)
  | "product" // content + product hero image + spec table
  | "datacenter" // Gijang datacenter — bespoke multi-section layout
  | "generativeAI" // Generative AI — article layout with image sections + NPU tech
  | "hyperEngine" // HyperEngine — hero + intro + accordion of engine features
  | "whitePapers" // White Papers — hero + downloadable document list
  | "partners" // partner logo grid + descriptions
  | "office" // address + building photo + map
  | "contact" // contact details + inquiry form
  | "ceo" // CEO portrait + message
  | "executives" // executive profile grid
  | "brandAssets"; // downloadable logo / usage rules

export type PageDef = {
  path: string; // slug after the locale, no leading slash
  id: string; // messages key
  template: PageTemplate;
  section: "products" | "technology" | "company";
  image?: string; // hero / feature image in /public
};

export const PAGES: PageDef[] = [
  // ---- Products ----
  {
    path: "products/mjy1000",
    id: "mjy1000",
    template: "product",
    section: "products",
    image: "/img/mjy1000-tr2.png",
  },
  {
    path: "products/mjy2000",
    id: "mjy2000",
    template: "product",
    section: "products",
    image: "/img/mjy2000-tr2.png",
  },
  {
    path: "products/datacenter-gijang",
    id: "datacenterGijang",
    template: "datacenter",
    section: "products",
  },

  // ---- Technology ----
  {
    path: "technology/generative-ai",
    id: "generativeAI",
    template: "generativeAI",
    section: "technology",
  },
  {
    path: "technology/hyperengine-6",
    id: "hyperEngine6",
    template: "hyperEngine",
    section: "technology",
  },
  {
    path: "technology/hyperengine-5",
    id: "hyperEngine5",
    template: "hyperEngine",
    section: "technology",
  },
  {
    path: "technology/hyperengine-3",
    id: "hyperEngine3",
    template: "hyperEngine",
    section: "technology",
  },
  {
    path: "technology/imagia-cameras",
    id: "imagiaCameras",
    template: "hyperEngine",
    section: "technology",
  },
  {
    path: "technology/imagia-multicamera",
    id: "imagiaMultiCamera",
    template: "hyperEngine",
    section: "technology",
  },
  {
    path: "technology/imagia-video",
    id: "imagiaVideo",
    template: "hyperEngine",
    section: "technology",
  },
  {
    path: "technology/corepilot",
    id: "corePilot",
    template: "generativeAI",
    section: "technology",
  },
  {
    path: "technology/white-papers",
    id: "whitePapers",
    template: "whitePapers",
    section: "technology",
  },

  // ---- Company ----
  {
    path: "company/about",
    id: "about",
    template: "content",
    section: "company",
  },
  {
    path: "company/ceo-message",
    id: "ceoMessage",
    template: "ceo",
    section: "company",
  },
  {
    path: "company/executive-profile",
    id: "executiveProfile",
    template: "executives",
    section: "company",
  },
  {
    path: "company/office-location",
    id: "officeLocation",
    template: "office",
    section: "company",
  },
  {
    path: "company/contact",
    id: "contact",
    template: "contact",
    section: "company",
  },
  {
    path: "company/partners",
    id: "partners",
    template: "partners",
    section: "company",
  },
];

export function getPageByPath(path: string): PageDef | undefined {
  return PAGES.find((p) => p.path === path);
}
