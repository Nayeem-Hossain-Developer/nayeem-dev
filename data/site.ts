export type SocialLink = {
  label: string;
  href: string;
  handle: string;
};

export const siteConfig = {
  name: "Md. Nayeem Hossain",
  shortName: "Nayeem",
  role: "Full Stack Web Developer",
  roles: ["Full Stack Web Developer", "Laravel Developer", "Next.js Developer"],
  tagline: "Full stack web developer building Laravel and Next.js products.",
  headline: "Full-stack web development with Laravel, Next.js and a obsession for shipping.",
  subheadline:
    "From multi-tenant Laravel SaaS to Next.js storefronts — I design, build and ship web products across HRM, e-commerce, POS and logistics platforms that teams run every day.",
  location: "Mogbazar, Dhaka, Bangladesh · Available worldwide (UTC+6)",
  availability: "Open to freelance & full-time roles",
  yearsExperience: 6,
  projectsShipped: 13,
  teamsLed: 4,
  email: "nayeem214004@gmail.com",
  phone: "+880 1533-142326",
  resumeUrl: "/resume.pdf",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/Nayeem-Hossain-Developer",
      handle: "@Nayeem-Hossain-Developer",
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
    title: "Md. Nayeem Hossain — Full Stack Web Developer",
    description:
      "Full stack web developer building Laravel and Next.js applications — multi-tenant SaaS platforms, HRM systems, multi-vendor e-commerce, POS and logistics software.",
    keywords: [
      "full stack web developer",
      "Laravel developer",
      "Next.js developer",
      "PHP developer",
      "CodeIgniter developer",
      "Vue.js developer",
      "Tailwind CSS developer",
      "Shopify app development",
      "Inertia.js",
      "Bootstrap developer",
      "jQuery developer",
      "AWS",
      "Docker",
      "CI/CD",
      "HRM software",
      "POS system",
      "multi vendor ecommerce",
      "Laravel SaaS",
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;
