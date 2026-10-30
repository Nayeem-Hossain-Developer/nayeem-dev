import type { MetadataRoute } from "next";

import { siteConfig } from "@data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} — ${siteConfig.role}`,
    short_name: siteConfig.shortName,
    description: siteConfig.seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#07050f",
    theme_color: "#07050f",
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
