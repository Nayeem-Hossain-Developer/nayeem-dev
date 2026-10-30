export type SkillGroup = {
  title: string;
  summary: string;
  skills: { name: string; level: number; note?: string }[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    summary: "Interfaces that feel instant, accessible and alive.",
    skills: [
      { name: "React", level: 95, note: "Hooks, RSC, suspense" },
      { name: "Next.js", level: 94, note: "App Router, edge, ISR" },
      { name: "TypeScript", level: 92, note: "Strict, typed end-to-end" },
      { name: "Tailwind CSS", level: 96, note: "Design tokens, theming" },
      { name: "Vue.js", level: 82, note: "Composition API" },
      { name: "Accessibility", level: 88, note: "WCAG 2.2 AA" },
    ],
  },
  {
    title: "Backend",
    summary: "APIs with clean contracts and boring reliability.",
    skills: [
      { name: "PHP", level: 94, note: "8.x, strict types" },
      { name: "Laravel", level: 93, note: "Queues, Horizon, policies" },
      { name: "CodeIgniter", level: 80, note: "Legacy migrations" },
      { name: "Node.js", level: 90, note: "REST, GraphQL, workers" },
      { name: "MySQL", level: 89, note: "Query tuning, indexing" },
      { name: "PostgreSQL", level: 85, note: "JSONB, partitioning" },
    ],
  },
  {
    title: "Cloud & Ops",
    summary: "Infrastructure as code, deployed without drama.",
    skills: [
      { name: "AWS", level: 90, note: "ECS, Lambda, RDS, S3" },
      { name: "Docker", level: 92, note: "Multi-stage builds" },
      { name: "Kubernetes", level: 78, note: "Helm, EKS" },
      { name: "CI/CD", level: 91, note: "GitHub Actions, deploy gates" },
      { name: "Terraform", level: 80, note: "IaC, drift detection" },
      { name: "Observability", level: 84, note: "Traces, metrics, alerts" },
    ],
  },
  {
    title: "Practice",
    summary: "The habits that keep a codebase healthy.",
    skills: [
      { name: "Testing", level: 86, note: "Vitest, Playwright" },
      { name: "System Design", level: 87, note: "DDD, event-driven" },
      { name: "Performance", level: 88, note: "Core Web Vitals" },
      { name: "Security", level: 82, note: "OWASP, auth flows" },
      { name: "Code Review", level: 90, note: "Mentoring & standards" },
      { name: "Agile", level: 85, note: "Scrum, async writing" },
    ],
  },
];

export const techStack = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Laravel",
  "PHP",
  "Vue.js",
  "CodeIgniter",
  "Node.js",
  "PostgreSQL",
  "MySQL",
  "Redis",
  "Docker",
  "AWS",
  "Terraform",
  "GraphQL",
  "Playwright",
  "GitHub Actions",
];

export const knowsAbout = Array.from(
  new Set(skillGroups.flatMap((group) => group.skills.map((skill) => skill.name))),
);
