export type Service = {
  title: string;
  description: string;
  deliverables: string[];
  accent: "violet" | "cyan" | "pink" | "emerald";
};

export const services: Service[] = [
  {
    title: "Laravel Application Development",
    description:
      "Custom Laravel products built end to end — data modelling, REST APIs, admin panels and the front-end screens that sit on top of them.",
    deliverables: ["Data model & API design", "Admin panel + UI", "Deployment & handover"],
    accent: "violet",
  },
  {
    title: "Multi-Tenant SaaS Platforms",
    description:
      "Laravel SaaS products where several organisations share one codebase but none of their data — tenant isolation, roles and subscriptions handled properly.",
    deliverables: ["Tenant isolation strategy", "Roles, plans & billing", "Onboarding flow"],
    accent: "cyan",
  },
  {
    title: "E-commerce & POS Systems",
    description:
      "Marketplaces, single-vendor stores and point of sale systems — catalogues, carts, checkout, stock and receipts that keep working under a busy counter.",
    deliverables: ["Catalogue & checkout", "Stock & order tracking", "Receipts & reporting"],
    accent: "pink",
  },
  {
    title: "Frontend & Integration Work",
    description:
      "Next.js and Vue interfaces over Laravel APIs, plus Shopify app development and third-party integrations wired into your existing systems.",
    deliverables: ["Next.js / Vue interface", "Shopify apps & webhooks", "Third-party integrations"],
    accent: "emerald",
  },
];
