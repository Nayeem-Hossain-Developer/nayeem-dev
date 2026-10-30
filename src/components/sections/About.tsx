import { Code2, Layers, Rocket, Workflow } from "lucide-react";

import { siteConfig } from "@data/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

const pillars = [
  {
    icon: Code2,
    title: "Clean data models first",
    body: "Eloquent relationships, migrations and validation designed before the screens. The schema is the part that is expensive to change later.",
  },
  {
    icon: Layers,
    title: "SaaS that isolates tenants",
    body: "Multi-tenant Laravel products where each organisation gets its own data, its own roles and its own space inside one codebase.",
  },
  {
    icon: Rocket,
    title: "Shipped to production",
    body: "Git, CI/CD and a repeatable deployment on AWS. Work lands on a live URL, not in a branch that never merges.",
  },
  {
    icon: Workflow,
    title: "Built to be extended",
    body: "Readable code, sensible naming and documentation that matches reality — so the next developer can add features without a rewrite.",
  },
];

export function About() {
  return (
    <section id="about" className="relative py-28 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="About"
            title={
              <>
                I build the whole thing —{" "}
                <span className="text-gradient-soft">interface, API, and the pipes in between.</span>
              </>
            }
          />
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal delay={0.05}>
            <div className="space-y-5 text-base leading-relaxed text-muted">
              <p className="text-lg leading-relaxed text-fg/90">
                I&rsquo;m {siteConfig.name}, a {siteConfig.role.toLowerCase()} with{" "}
                {siteConfig.yearsExperience}+ years spent building products that had to work on a
                real Tuesday, not just in a design file.
              </p>
              <p>
                My work sits where Laravel meets the browser. I&rsquo;ve spent years building
                multi-tenant SaaS platforms, HR and attendance systems, multi-vendor marketplaces
                and point of sale software — backing them with Laravel and PHP, then pairing them
                with Next.js and Vue interfaces that stay fast on a slow connection.
              </p>
              <p>
                I care about the unglamorous parts: readable code, honest estimates, migrations
                without downtime, and documentation that matches reality. The goal is simple —
                software the team is proud to hand over.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="#contact" variant="outline">
                Start a conversation
              </ButtonLink>
              <ButtonLink href={siteConfig.resumeUrl} download variant="ghost">
                Résumé
              </ButtonLink>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={0.08 + index * 0.07}>
                <article className="glass group h-full rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1 hover:border-violet-400/25">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/25 to-cyan-400/20 text-cyan-300 transition-transform duration-500 group-hover:scale-110">
                    <pillar.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-base font-semibold text-fg">{pillar.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{pillar.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
