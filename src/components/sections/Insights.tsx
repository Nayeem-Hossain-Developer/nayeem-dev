import { ArrowUpRight, CalendarDays, Clock } from "lucide-react";

import { posts } from "@data/posts";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Insights() {
  return (
    <section id="insights" className="relative py-28 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Insights"
            title={
              <>
                Notes from the{" "}
                <span className="text-gradient-soft">workbench.</span>
              </>
            }
            description="Writing about the decisions, trade-offs and unglamorous details that rarely fit in a case study."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {posts.map((post, index) => (
            <Reveal key={post.slug} delay={index * 0.08}>
              <article className="glass group relative h-full overflow-hidden rounded-[var(--radius-card)] p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-violet-400/25">
                <div
                  aria-hidden="true"
                  className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br from-violet-500/20 to-cyan-400/10 blur-2xl transition-transform duration-700 group-hover:scale-125"
                />

                <div className="relative flex items-center gap-3 text-xs">
                  <span className="rounded-full border border-cyan-400/25 bg-cyan-400/[0.08] px-3 py-1 text-cyan-300">
                    {post.category}
                  </span>
                </div>

                <h3 className="relative mt-5 font-display text-lg font-semibold leading-snug text-fg">
                  <a href={`/insights/${post.slug}`} className="after:absolute after:inset-0">
                    {post.title}
                  </a>
                </h3>

                <p className="relative mt-3 text-sm leading-relaxed text-muted">{post.excerpt}</p>

                <div className="relative mt-6 flex items-center gap-4 border-t border-white/10 pt-5 text-xs text-faint">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                    {new Date(post.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {post.readTime}
                  </span>
                  <ArrowUpRight
                    className="ml-auto h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300"
                    aria-hidden="true"
                  />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
