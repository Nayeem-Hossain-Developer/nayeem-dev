import { skillGroups } from "@data/skills";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const groupAccent = [
  {
    dot: "bg-violet-400",
    bar: "from-violet-500 to-violet-300",
    ring: "group-hover:border-violet-400/30",
    chip: "border-violet-400/20 bg-violet-500/10 text-violet-200",
  },
  {
    dot: "bg-cyan-400",
    bar: "from-cyan-500 to-cyan-300",
    ring: "group-hover:border-cyan-400/30",
    chip: "border-cyan-400/20 bg-cyan-500/10 text-cyan-200",
  },
  {
    dot: "bg-pink-400",
    bar: "from-pink-500 to-pink-300",
    ring: "group-hover:border-pink-400/30",
    chip: "border-pink-400/20 bg-pink-500/10 text-pink-200",
  },
  {
    dot: "bg-emerald-400",
    bar: "from-emerald-500 to-emerald-300",
    ring: "group-hover:border-emerald-400/30",
    chip: "border-emerald-400/20 bg-emerald-500/10 text-emerald-200",
  },
] as const;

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

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, groupIndex) => {
            const accent = groupAccent[groupIndex % groupAccent.length];

            return (
              <Reveal key={group.title} delay={groupIndex * 0.08}>
                <article className="glass group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] shadow-lift transition-colors duration-500">
                  <div className="flex items-center gap-3 border-b border-white/8 px-6 py-5 sm:px-7">
                    <span
                      aria-hidden="true"
                      className={`h-2.5 w-2.5 shrink-0 rounded-full ${accent.dot}`}
                    />
                    <h3 className="font-display text-lg font-semibold text-fg">{group.title}</h3>
                    <span className="ml-auto font-mono text-xs text-faint">
                      {String(groupIndex + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="flex-1 px-6 py-6 sm:px-7">
                    <p className="text-sm leading-relaxed text-muted">{group.summary}</p>

                    <ul className="mt-6 flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <li key={skill.name}>
                          <span
                            className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium text-fg/90 transition-colors duration-300 ${accent.chip}`}
                            title={skill.note}
                          >
                            {skill.name}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-white/8 px-6 py-5 sm:px-7">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[0.65rem] uppercase tracking-[0.16em] text-faint">
                        Proficient
                      </span>
                      <span className="font-mono text-xs text-faint">
                        {group.skills.filter((skill) => skill.level >= 85).length}/
                        {group.skills.length} core
                      </span>
                    </div>
                    <div
                      className="mt-3 flex h-1.5 gap-1"
                      role="img"
                      aria-label={`${group.title}: ${group.skills.length} skills`}
                    >
                      {group.skills.map((skill) => (
                        <span
                          key={skill.name}
                          className={`h-full flex-1 rounded-full bg-gradient-to-r ${accent.bar} opacity-80 transition-opacity duration-300 group-hover:opacity-100`}
                          style={{ opacity: 0.25 + (skill.level / 100) * 0.75 }}
                        />
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
