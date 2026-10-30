export type Service = {
  title: string;
  description: string;
  deliverables: string[];
  accent: "violet" | "cyan" | "pink" | "emerald";
};

export const services: Service[] = [
  {
    title: "Web Application Engineering",
    description:
      "Full-cycle product builds with Next.js and Laravel — typed APIs, thoughtful UX and code that stays maintainable after launch.",
    deliverables: ["Architecture & scope", "API + UI implementation", "CI/CD and handover"],
    accent: "violet",
  },
  {
    title: "API & Backend Systems",
    description:
      "Reliable service layers with clean contracts, queued processing, observability and documentation your team can actually use.",
    deliverables: ["Service design", "Auth & rate limiting", "OpenAPI documentation"],
    accent: "cyan",
  },
  {
    title: "Cloud & DevOps",
    description:
      "Infrastructure as code, containerised workloads and automated deployments that make releases boring and repeatable.",
    deliverables: ["Docker & IaC", "Zero-downtime deploys", "Monitoring & alerting"],
    accent: "pink",
  },
  {
    title: "Performance & Scale",
    description:
      "Audits and rewrites that turn sluggish applications into fast ones — measured with Core Web Vitals, not guesses.",
    deliverables: ["Performance audit", "Caching & rendering strategy", "Load testing"],
    accent: "emerald",
  },
];
