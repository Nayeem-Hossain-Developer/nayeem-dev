import { ArrowUpRight, GitFork, Globe } from "lucide-react";

import { projects } from "@data/projects";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AuroraCard } from "@/components/ui/AuroraCard";

export function Projects() {
  return (
    <section id="work" className="relative py-28 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Selected Work"
            title={
              <>
                Products shipped, measured, and{" "}
                <span className="text-gradient-soft">still running in production.</span>
              </>
            }
            description="A selection of recent platforms and systems I designed, built and operated end to end."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {projects.map((project, index) => (
            <Reveal
              key={project.slug}
              delay={(index % 3) * 0.08}
              className={index % 3 === 0 ? "lg:col-span-7" : "lg:col-span-5"}
            >
              <AuroraCard accent={project.accent} className="h-full">
                <article
                  id={project.slug}
                  className="flex h-full flex-col p-6 sm:p-8"
                  aria-labelledby={`${project.slug}-title`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-muted">
                        {project.category}
                      </span>
                      <span className="font-mono text-faint">{project.year}</span>
                    </div>
                    <span className="font-display text-sm font-semibold text-faint">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3
                    id={`${project.slug}-title`}
                    className="mt-5 font-display text-2xl font-semibold text-fg"
                  >
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-cyan-300/90">{project.summary}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{project.description}</p>

                  <ul className="mt-6 space-y-2.5">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3 text-sm text-muted">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-violet-400 to-cyan-400"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <dl className="mt-7 grid grid-cols-3 gap-3 border-t border-white/10 pt-6">
                    {project.metrics.map((metric) => (
                      <div key={metric.label}>
                        <dt className="text-[0.65rem] uppercase tracking-[0.14em] text-faint">
                          {metric.label}
                        </dt>
                        <dd className="mt-1 font-display text-base font-semibold text-fg sm:text-lg">
                          {metric.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/8 bg-white/[0.03] px-2.5 py-1 text-[0.7rem] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center gap-4 pt-7">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 transition-colors hover:text-cyan-200"
                      >
                        <Globe className="h-4 w-4" aria-hidden="true" />
                        Live site
                      </a>
                    ) : null}
                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-fg"
                      >
                        <GitFork className="h-4 w-4" aria-hidden="true" />
                        Source
                      </a>
                    ) : null}
                    <ArrowUpRight
                      className="ml-auto h-4 w-4 text-faint transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300"
                      aria-hidden="true"
                    />
                  </div>
                </article>
              </AuroraCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
