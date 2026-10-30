export type Accent = "violet" | "cyan" | "pink" | "emerald" | "amber" | "indigo";

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  description: string;
  stack: string[];
  highlights: string[];
  metrics: { label: string; value: string }[];
  image: string;
  accent: Accent;
  featured: boolean;
  liveUrl?: string;
  repoUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "lumen-commerce",
    title: "Lumen Commerce",
    category: "E-commerce Platform",
    year: "2025",
    summary: "Headless storefront with a Laravel API and a Next.js storefront.",
    description:
      "A multi-tenant commerce platform handling 40k+ SKUs. The storefront renders on the edge with cached product pages, while Laravel owns catalog, pricing rules, and checkout orchestration.",
    stack: ["Next.js", "Laravel", "PostgreSQL", "Redis", "AWS"],
    highlights: [
      "Server-rendered catalog with sub-100ms TTFB at the edge",
      "Rule engine for tiered pricing, coupons and regional tax",
      "Event-driven order pipeline with idempotent retries",
    ],
    metrics: [
      { label: "LCP", value: "0.9s" },
      { label: "Uptime", value: "99.98%" },
      { label: "Orders/day", value: "12k" },
    ],
    image: "/projects/lumen-commerce.svg",
    accent: "violet",
    featured: true,
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/",
  },
  {
    slug: "orbit-analytics",
    title: "Orbit Analytics",
    category: "SaaS Dashboard",
    year: "2024",
    summary: "Realtime product analytics dashboard streaming millions of events.",
    description:
      "A realtime analytics workspace for product teams. Events are ingested through an edge collector, fanned out over queues, and materialized into time-series tables that power sub-second cohort queries.",
    stack: ["Next.js", "TypeScript", "Vue.js", "ClickHouse", "Kubernetes"],
    highlights: [
      "Streaming ingest pipeline with 1M events/minute sustained",
      "Virtualised charts rendering 250k points without frame drops",
      "Saved-cohort sharing with role-based access control",
    ],
    metrics: [
      { label: "Events/min", value: "1M+" },
      { label: "Query p95", value: "180ms" },
      { label: "Dashboards", value: "300+" },
    ],
    image: "/projects/orbit-analytics.svg",
    accent: "cyan",
    featured: true,
    liveUrl: "https://example.com",
  },
  {
    slug: "nimbus-api",
    title: "Nimbus API Platform",
    category: "Developer Platform",
    year: "2024",
    summary: "Public REST and GraphQL API with SDKs and usage analytics.",
    description:
      "A self-serve developer platform exposing a unified API over 40 internal services. Built with PHP and Laravel, documented with OpenAPI, and shipped with generated SDKs for PHP, Node and Python.",
    stack: ["PHP", "Laravel", "CodeIgniter", "Redis", "Docker"],
    highlights: [
      "Unified gateway with per-consumer quotas and API keys",
      "Generated SDKs and live docs from a single schema source",
      "Replayable request tracing for fast incident triage",
    ],
    metrics: [
      { label: "Services", value: "40+" },
      { label: "Docs pages", value: "180" },
      { label: "Errors", value: "-64%" },
    ],
    image: "/projects/nimbus-api.svg",
    accent: "pink",
    featured: true,
    repoUrl: "https://github.com/",
  },
  {
    slug: "atlas-booking",
    title: "Atlas Booking",
    category: "Booking Platform",
    year: "2023",
    summary: "Reservation system for hotels and travel operators.",
    description:
      "A reservation engine handling multi-night stays, room inventory and dynamic pricing. Calendar availability is computed from a normalised inventory model that prevents overbooking under concurrency.",
    stack: ["Laravel", "Vue.js", "MySQL", "AWS S3", "Docker"],
    highlights: [
      "Concurrency-safe inventory with pessimistic room holds",
      "Dynamic nightly rates driven by occupancy forecasting",
      "Self-service guest portal for booking management",
    ],
    metrics: [
      { label: "Bookings", value: "85k" },
      { label: "Overbooking", value: "0" },
      { label: "Mobile Bounce", value: "-38%" },
    ],
    image: "/projects/atlas-booking.svg",
    accent: "emerald",
    featured: true,
    liveUrl: "https://example.com",
  },
  {
    slug: "pulse-status",
    title: "Pulse Status Page",
    category: "Infrastructure Tooling",
    year: "2023",
    summary: "Public status page and on-call alerting for distributed systems.",
    description:
      "An observability front end for service health. Synthetic checks run on a schedule, push results into a time-series store, and page the on-call engineer when incident thresholds break.",
    stack: ["TypeScript", "Next.js", "AWS", "CloudWatch", "Terraform"],
    highlights: [
      "Multi-region synthetic checks with 30s cadence",
      "Alert routing with escalation policies and quiet hours",
      "Branded status pages with a clean public API",
    ],
    metrics: [
      { label: "Checks/min", value: "2.4k" },
      { label: "MTTR", value: "-41%" },
      { label: "Regions", value: "6" },
    ],
    image: "/projects/pulse-status.svg",
    accent: "amber",
    featured: false,
    repoUrl: "https://github.com/",
  },
  {
    slug: "verve-storefront",
    title: "Verve Storefront",
    category: "Design System",
    year: "2022",
    summary: "Reusable design system and storefront kit for retail teams.",
    description:
      "A token-driven design system shipped as a documented component library. It pairs accessible React primitives with Tailwind tokens, so product teams ship consistent, on-brand interfaces in hours.",
    stack: ["React", "Tailwind CSS", "TypeScript", "Storybook"],
    highlights: [
      "60+ accessible primitives with full keyboard support",
      "Design tokens shared between web and native surfaces",
      "Visual regression suite on every pull request",
    ],
    metrics: [
      { label: "Components", value: "60+" },
      { label: "A11y Score", value: "100" },
      { label: "Build time", value: "-52%" },
    ],
    image: "/projects/verve-storefront.svg",
    accent: "indigo",
    featured: false,
    repoUrl: "https://github.com/",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
