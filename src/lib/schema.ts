import { projects } from "@data/projects";
import { knowsAbout } from "@data/skills";
import { siteConfig } from "@data/site";
import { absoluteUrl } from "@/lib/site";

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: siteConfig.role,
    description: siteConfig.seo.description,
    url: absoluteUrl("/"),
    email: `mailto:${siteConfig.email}`,
    knowsAbout,
    sameAs: siteConfig.socials.map((social) => social.href),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: absoluteUrl("/"),
    description: siteConfig.seo.description,
    inLanguage: "en",
  };
}

export function projectListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${siteConfig.name} — Selected Work`,
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        name: project.title,
        description: project.summary,
        url: absoluteUrl(`/#${project.slug}`),
        dateCreated: project.year,
        keywords: project.stack.join(", "),
      },
    })),
  };
}
