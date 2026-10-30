import { Code2, Layers, Rocket, Workflow } from "lucide-react";

import { siteConfig } from "@data/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

const pillars = [
  {
    icon: Code2,
    title: "Typed, tested code",
    body: "Strict TypeScript on the front, disciplined PHP on the back. Tests guard the parts that would hurt if they broke.",
  },
  {
    icon: Layers,
    title: "Designed as a system",
    body: "Models, contracts and data flow are decided before pixels. The result survives the third round of new requirements.",
  },
  {
    icon: Rocket,
    title: "Shipped, not shelved",
    body: "CI pipelines, staging environments and a deploy command. Work lands in production, not in a branch.",
  },
  {
    icon: Workflow,
    title: "Operations included",
    body: "Logs, metrics, alerts and runbooks. I build for the on-call engineer who inherits it six months later.",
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
                {siteConfig.yearsExperience}+ years spent on products that had to work on a real
                Tuesday, not just in a design file.
              </p>
              <p>
                My work sits where React and PHP meet. I&rsquo;ve spent years turning Laravel
                services into APIs that frontends can love, pushing Next.js apps to the edge,
                containerising everything that used to be deployed by a hopeful SSH command, and
                wiring AWS so that scaling is a setting rather than a panic.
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
