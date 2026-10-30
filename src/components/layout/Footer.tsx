import { AtSign, Code2, Download, GitFork, Globe2, Mail } from "lucide-react";

import { siteConfig } from "@data/site";

const iconMap = {
  GitHub: GitFork,
  LinkedIn: Globe2,
  X: AtSign,
  Dev: Code2,
} as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-32 border-t border-white/10 bg-ink-950/60 backdrop-blur-sm">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl font-semibold tracking-tight text-fg">
              {siteConfig.shortName}
              <span className="text-gradient">.</span>
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {siteConfig.subheadline}
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-cyan-300 transition-colors hover:text-cyan-200"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {siteConfig.email}
            </a>
          </div>

          <nav aria-label="Footer">
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-fg">
              Explore
            </h2>
            <ul className="mt-5 space-y-3">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-cyan-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-fg">
              Elsewhere
            </h2>
            <ul className="mt-5 space-y-3">
              {siteConfig.socials.map((social) => {
                const Icon = iconMap[social.label as keyof typeof iconMap] ?? GitFork;

                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group inline-flex items-center gap-2.5 text-sm text-muted transition-colors hover:text-cyan-300"
                    >
                      <Icon
                        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                      {social.label}
                      <span className="text-xs text-faint">{social.handle}</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <a
              href={siteConfig.resumeUrl}
              download
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-violet-400/30 px-4 py-2 text-sm font-medium text-violet-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download résumé
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>Built with Next.js, React and Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
