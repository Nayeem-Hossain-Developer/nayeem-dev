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
    role: "Laravel Developer",
    company: "SmartWebSource",
    location: "Mogbazar, Dhaka",
    period: "2024 — Present",
    type: "Full-time",
    summary:
      "Building and maintaining web products with Laravel and Next.js — API design, database modelling and front-end delivery for live platforms.",
    highlights: [
      "Develop Laravel back ends and Next.js front ends that ship to production clients",
      "Model databases, queues and integrations for business-critical workflows",
      "Review and extend existing codebases, keeping releases predictable",
    ],
    stack: ["Laravel", "PHP", "Next.js", "JavaScript", "MySQL", "AWS"],
  },
  {
    role: "Laravel Developer",
    company: "Wanit",
    location: "Mogbazar, Dhaka",
    period: "2022 — 2023",
    type: "Full-time",
    summary:
      "Delivered Laravel applications for business clients, covering custom features, third-party integrations and deployment.",
    highlights: [
      "Built Laravel features end to end — route, controller, model, view and validation",
      "Integrated external APIs and payment workflows into client applications",
      "Worked directly with clients to translate requirements into shipped features",
    ],
    stack: ["Laravel", "PHP", "MySQL", "JavaScript", "jQuery", "Bootstrap"],
  },
  {
    role: "Laravel Developer",
    company: "Marhaba",
    location: "Mogbazar, Dhaka",
    period: "2022 — 2023",
    type: "Full-time",
    summary:
      "Developed Laravel web applications and SaaS products, including multi-tenant platforms handling school, course and tuition management.",
    highlights: [
      "Developed Laravel SaaS platforms serving multiple organisations from one codebase",
      "Implemented multi-tenant data isolation, roles and subscription handling",
      "Maintained existing modules while adding new customer-facing features",
    ],
    stack: ["Laravel", "PHP", "MySQL", "AJAX", "jQuery", "Bootstrap"],
  },
  {
    role: "Trainer, Web Design & Development",
    company: "HTi Computer Education",
    location: "Mogbazar, Dhaka",
    period: "2020 — 2021",
    type: "Full-time",
    summary:
      "Taught web design and development to students — HTML, CSS, JavaScript and the fundamentals of building for the browser.",
    highlights: [
      "Trained students in HTML, CSS, JavaScript and responsive web design",
      "Built hands-on class projects that took students from static pages to working sites",
      "Set the groundwork for a full-time career building production web applications",
    ],
    stack: ["JavaScript", "jQuery", "AJAX", "Bootstrap", "HTML", "CSS"],
  },
];

export const education = [
  {
    degree: "B.Sc. in Computer Science & Engineering",
    institution: "Dhaka International University",
    period: "2021 — 2024",
  },
  {
    degree: "Diploma in Computer",
    institution: "Naogaon Polytechnic Institute",
    period: "2015 — 2019",
  },
];
