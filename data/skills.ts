export type SkillGroup = {
  title: string;
  summary: string;
  skills: { name: string; level: number; note?: string }[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    summary: "Interfaces that stay fast and usable on every screen.",
    skills: [
      { name: "JavaScript", level: 92, note: "ES6+, async patterns" },
      { name: "jQuery", level: 82, note: "Legacy admin panels" },
      { name: "AJAX", level: 85, note: "Async requests, partial updates" },
      { name: "Bootstrap", level: 88, note: "Responsive admin UI" },
      { name: "Tailwind CSS", level: 86, note: "Utility-first styling" },
      { name: "TypeScript", level: 80, note: "Typed front-end code" },
      { name: "Vue.js", level: 82, note: "Component-driven interfaces" },
      { name: "React JS", level: 84, note: "Component architecture" },
      { name: "Next.js", level: 85, note: "App Router, SSR" },
      { name: "Inertia", level: 78, note: "SPA feel with server routing" },
    ],
  },
  {
    title: "Backend",
    summary: "Laravel applications with clean models and dependable logic.",
    skills: [
      { name: "PHP", level: 93, note: "8.x, strict types" },
      { name: "Laravel", level: 92, note: "Eloquent, queues, policies" },
      { name: "CodeIgniter", level: 78, note: "Legacy codebase maintenance" },
      { name: "Shopify App Development", level: 80, note: "Store apps, webhooks" },
      { name: "MySQL", level: 85, note: "Schema design, query tuning" },
    ],
  },
  {
    title: "Cloud & Ops",
    summary: "Infrastructure that ships the same way every time.",
    skills: [
      { name: "Docker", level: 82, note: "Containerised environments" },
      { name: "Git", level: 88, note: "Branching, code review" },
      { name: "CI/CD", level: 84, note: "Automated build and deploy" },
      { name: "AWS", level: 80, note: "EC2, S3, RDS, deployment" },
      { name: "Linux", level: 85, note: "Server administration" },
    ],
  },
  {
    title: "Practice",
    summary: "The habits that keep a codebase healthy.",
    skills: [
      { name: "Multi-Tenant SaaS", level: 88, note: "Tenant isolation, billing" },
      { name: "System Design", level: 85, note: "Data models, service boundaries" },
      { name: "Performance", level: 82, note: "Query and payload tuning" },
      { name: "Security", level: 78, note: "Auth, validation, sanitisation" },
      { name: "Code Review", level: 85, note: "Reviewing and extending code" },
      { name: "Mentoring", level: 84, note: "Teaching web development" },
    ],
  },
];

export const techStack = [
  "Laravel",
  "PHP",
  "Next.js",
  "JavaScript",
  "TypeScript",
  "Vue.js",
  "React JS",
  "jQuery",
  "AJAX",
  "Bootstrap",
  "Tailwind CSS",
  "Inertia",
  "CodeIgniter",
  "Shopify Apps",
  "MySQL",
  "Docker",
  "Git",
  "CI/CD",
  "AWS",
  "Linux",
];

export const knowsAbout = Array.from(
  new Set(skillGroups.flatMap((group) => group.skills.map((skill) => skill.name))),
);
