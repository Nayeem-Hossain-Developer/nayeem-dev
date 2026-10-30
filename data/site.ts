export type SocialLink = {
  label: string;
  href: string;
  handle: string;
};

export const siteConfig = {
  name: "Nayeem Ahmed",
  shortName: "Nayeem",
  role: "Full-Stack Developer",
  roles: ["Full-Stack Developer", "Cloud & DevOps Engineer", "API Architect"],
  tagline: "I engineer digital products end to end.",
  headline: "Full-stack engineering with an eye for craft and a obsession for shipping.",
  subheadline:
    "From pixel-perfect React interfaces to resilient Laravel APIs and cloud infrastructure that survives real traffic. I design, build, and operate software that stays fast under load.",
  location: "Dhaka, Bangladesh · Available worldwide (UTC+6)",
  availability: "Open to select freelance & full-time roles",
  yearsExperience: 8,
  projectsShipped: 60,
  teamsLed: 12,
  email: "hello@example.com",
  phone: "+880 1700 000000",
  resumeUrl: "/resume.pdf",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/",
      handle: "@yourhandle",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/",
      handle: "in/yourhandle",
    },
    {
      label: "X",
      href: "https://x.com/",
      handle: "@yourhandle",
    },
    {
      label: "Dev",
      href: "https://dev.to/",
      handle: "@yourhandle",
    },
  ] satisfies SocialLink[],
  nav: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Services", href: "#services" },
    { label: "Insights", href: "#insights" },
    { label: "Contact", href: "#contact" },
  ],
  seo: {
    title: "Nayeem Ahmed — Full-Stack Developer",
    description:
      "Full-stack developer building high-performance web applications with Next.js, React, Tailwind CSS, Laravel, PHP, Docker and AWS.",
    keywords: [
      "full stack developer",
      "Next.js developer",
      "React developer",
      "Laravel developer",
      "Tailwind CSS",
      "AWS",
      "Docker",
      "PHP developer",
      "Vue.js developer",
      "CodeIgniter developer",
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;
