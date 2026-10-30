import { skillGroups } from "@data/skills";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="relative py-28 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Toolkit"
            title={
              <>
                A stack shaped by{" "}
                <span className="text-gradient-soft">shipping real products, not demos.</span>
              </>
            }
            description="Depth where it counts, breadth where it helps. These are the tools I reach for most often."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {skillGroups.map((group, groupIndex) => (
            <Reveal key={group.title} delay={groupIndex * 0.08}>
              <article className="glass h-full rounded-[var(--radius-card)] p-6 shadow-lift sm:p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl font-semibold text-fg">{group.title}</h3>
                  <span className="font-mono text-xs text-faint">
                    {String(groupIndex + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted">{group.summary}</p>

                <ul className="mt-7 space-y-5">
                  {group.skills.map((skill) => (
                    <li key={skill.name}>
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-sm font-medium text-fg">{skill.name}</span>
                        {skill.note ? (
                          <span className="truncate font-mono text-[0.7rem] text-faint">{skill.note}</span>
                        ) : null}
                      </div>
                      <div
                        className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]"
                        role="img"
                        aria-label={`${skill.name} proficiency ${skill.level} out of 100`}
                      >
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-violet-500 via-cyan-400 to-pink-400 transition-[width] duration-1000"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
