import { Check } from "lucide-react";

import { services } from "@data/services";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AuroraCard } from "@/components/ui/AuroraCard";

const accentMap = {
  violet: { ring: "from-violet-400 to-cyan-400", text: "text-violet-300" },
  cyan: { ring: "from-cyan-400 to-emerald-400", text: "text-cyan-300" },
  pink: { ring: "from-pink-400 to-violet-400", text: "text-pink-300" },
  emerald: { ring: "from-emerald-400 to-cyan-400", text: "text-emerald-300" },
} as const;

export function Services() {
  return (
    <section id="services" className="relative py-28 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Services"
            title={
              <>
                How I can <span className="text-gradient-soft">help your team ship.</span>
              </>
            }
            description="Whether you need a single module built or a platform brought to life, these are the engagements I take on."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {services.map((service, index) => {
            const accent = accentMap[service.accent];

            return (
              <Reveal key={service.title} delay={index * 0.08}>
                <AuroraCard accent={service.accent} className="h-full">
                  <article className="flex h-full flex-col p-7 sm:p-8">
                    <div className="flex items-center gap-4">
                      <span
                        aria-hidden="true"
                        className={`h-10 w-10 rounded-xl bg-gradient-to-br ${accent.ring} opacity-80`}
                      />
                      <h3 className="font-display text-xl font-semibold text-fg">{service.title}</h3>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-muted">{service.description}</p>

                    <ul className="mt-6 space-y-2.5">
                      {service.deliverables.map((deliverable) => (
                        <li key={deliverable} className="flex items-center gap-3 text-sm text-muted">
                          <span
                            aria-hidden="true"
                            className={`flex h-5 w-5 items-center justify-center rounded-full bg-white/[0.06] ${accent.text}`}
                          >
                            <Check className="h-3 w-3" />
                          </span>
                          {deliverable}
                        </li>
                      ))}
                    </ul>
                  </article>
                </AuroraCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
