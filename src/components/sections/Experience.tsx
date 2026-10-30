import { education, experience } from "@data/experience";
import { siteConfig } from "@data/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="relative py-28 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title={
              <>
                {siteConfig.yearsExperience} years of{" "}
                <span className="text-gradient-soft">building, breaking, and rebuilding better.</span>
              </>
            }
          />
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.5fr_0.6fr] lg:gap-16">
          <ol className="relative border-l border-white/10 pl-6 sm:pl-8">
            <span
              aria-hidden="true"
              className="absolute left-0 top-1 h-full w-px bg-gradient-to-b from-violet-400/60 via-cyan-400/30 to-transparent"
            />
            {experience.map((entry, index) => (
              <Reveal key={`${entry.company}-${entry.period}`} as="li" delay={index * 0.06}>
                <article className="group relative pb-12 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[1.85rem] top-1.5 h-3 w-3 rounded-full border-2 border-ink-950 bg-gradient-to-br from-violet-400 to-cyan-400 sm:-left-[2.35rem] sm:h-3.5 sm:w-3.5"
                  />
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-lg font-semibold text-fg">{entry.role}</h3>
                    <span className="rounded-full border border-violet-400/25 bg-violet-500/10 px-2.5 py-0.5 text-[0.7rem] text-violet-200">
                      {entry.type}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-cyan-300/90">
                    {entry.company}
                    <span className="text-faint"> · {entry.location}</span>
                  </p>
                  <p className="mt-1 font-mono text-xs text-faint">{entry.period}</p>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">{entry.summary}</p>

                  <ul className="mt-4 space-y-2">
                    {entry.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3 text-sm text-muted">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/80"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {entry.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/8 bg-white/[0.03] px-2.5 py-1 text-[0.7rem] text-faint"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={0.15}>
            <aside className="glass rounded-[var(--radius-card)] p-6 shadow-lift lg:sticky lg:top-28">
              <h3 className="font-display text-base font-semibold text-fg">Education &amp; Credentials</h3>
              <ul className="mt-6 space-y-6">
                {education.map((item) => (
                  <li key={item.degree}>
                    <p className="text-sm font-medium text-fg">{item.degree}</p>
                    <p className="mt-1 text-sm text-cyan-300/90">{item.institution}</p>
                    <p className="mt-1 font-mono text-xs text-faint">{item.period}</p>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="text-sm leading-relaxed text-muted">
                  Continuously learning — currently deepening my Laravel SaaS architecture, Shopify
                  app development and the deployment tooling that keeps a product on AWS.
                </p>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
