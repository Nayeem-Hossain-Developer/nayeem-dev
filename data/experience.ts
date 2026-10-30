export type ExperienceEntry = {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experience: ExperienceEntry[] = [
  {
    role: "Senior Full-Stack Engineer",
    company: "Northwind Labs",
    location: "Remote",
    period: "2023 — Present",
    type: "Full-time",
    summary:
      "Lead the product engineering team for a B2B analytics platform used by 30k monthly active users.",
    highlights: [
      "Architected a Laravel-to-EventBridge ingestion pipeline processing 1M events per minute",
      "Cut p95 page load from 4.2s to 1.1s through rendering strategy and edge caching",
      "Mentor 6 engineers and introduced a design review practice adopted org-wide",
    ],
    stack: ["Next.js", "Laravel", "AWS", "Kubernetes", "PostgreSQL"],
  },
  {
    role: "Full-Stack Developer",
    company: "Studio Meridian",
    location: "Dhaka, Bangladesh",
    period: "2021 — 2023",
    type: "Full-time",
    summary:
      "Built custom web platforms and design systems for retail, logistics and fintech clients.",
    highlights: [
      "Delivered 14 client projects end to end, from API design to deployment",
      "Introduced Docker-based local environments that cut onboarding time by half",
      "Built a shared component library now used across four product teams",
    ],
    stack: ["React", "Vue.js", "PHP", "Docker", "Tailwind CSS"],
  },
  {
    role: "Backend Engineer",
    company: "Coreline Systems",
    location: "Dhaka, Bangladesh",
    period: "2019 — 2021",
    type: "Full-time",
    summary:
      "Owned the PHP services powering a subscription commerce platform and its billing integrations.",
    highlights: [
      "Migrated a CodeIgniter monolith to Laravel with zero downtime",
      "Rebuilt the recurring-billing engine around idempotent, replayable webhooks",
      "Reduced infrastructure spend 27% by right-sizing containers and storage tiers",
    ],
    stack: ["PHP", "Laravel", "CodeIgniter", "MySQL", "Redis"],
  },
  {
    role: "Freelance Web Developer",
    company: "Independent",
    location: "Remote",
    period: "2017 — 2019",
    type: "Contract",
    summary:
      "Designed and shipped marketing sites, e-commerce builds and internal tools for small businesses.",
    highlights: [
      "Shipped 20+ projects with a 100% on-time delivery record",
      "Became the go-to engineer for last-minute launch support",
    ],
    stack: ["PHP", "JavaScript", "MySQL", "CodeIgniter"],
  },
];

export const education = [
  {
    degree: "B.Sc. in Computer Science & Engineering",
    institution: "Example University",
    period: "2013 — 2017",
  },
  {
    degree: "AWS Certified Solutions Architect — Associate",
    institution: "Amazon Web Services",
    period: "2023",
  },
];
