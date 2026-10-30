"use client";

import { motion } from "motion/react";
import { ArrowRight, Download, MapPin, Sparkles } from "lucide-react";

import { siteConfig } from "@data/site";
import { techStack } from "@data/skills";
import { Marquee } from "@/components/ui/Marquee";
import { ButtonLink } from "@/components/ui/Button";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const EASE = [0.22, 1, 0.36, 1] as const;

const stats = [
  { value: `${siteConfig.yearsExperience}+`, label: "Years shipping" },
  { value: `${siteConfig.projectsShipped}+`, label: "Projects delivered" },
  { value: `${siteConfig.teamsLed}`, label: "Teams worked with" },
];

export function Hero() {
  const reduced = useReducedMotion();

  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24 lg:pt-44">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/[0.08] px-4 py-1.5 text-xs font-medium text-emerald-300"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {siteConfig.availability}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: EASE, delay: 0.08 }}
              className="mt-7 font-display text-[2.6rem] font-semibold leading-[1.03] text-fg sm:text-6xl lg:text-[4.25rem]"
            >
              Laravel &amp; Next.js
              <br />
              products, built{" "}
              <span className="relative inline-block">
                <span className="text-gradient">end to end</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 20"
                  className="absolute -bottom-1 left-0 h-3 w-full text-cyan-400/70"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 14C60 6 120 4 298 8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              and shipped to production.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.18 }}
              className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            >
              {siteConfig.subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.26 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <ButtonLink href="#work" size="lg">
                View selected work
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href={siteConfig.resumeUrl} download variant="secondary" size="lg">
                <Download className="h-4 w-4" aria-hidden="true" />
                Download résumé
              </ButtonLink>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.42 }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-faint"
            >
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-violet-400" aria-hidden="true" />
                {siteConfig.location}
              </span>
              <span className="inline-flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                {siteConfig.roles.slice(0, 2).join(" · ")}
              </span>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.34 }}
              className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-8"
            >
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-display text-2xl font-semibold text-fg sm:text-3xl">
                      {stat.value}
                    </span>
                    <span className="mt-1 block text-xs leading-snug text-faint sm:text-sm">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div className="relative aspect-[4/5] w-full">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-violet-500/40 via-cyan-400/20 to-pink-500/35 blur-2xl"
              />
              <div className="glass relative flex h-full flex-col justify-between overflow-hidden rounded-[2.5rem] p-7 shadow-lift">
                <div
                  aria-hidden="true"
                  className="aurora-grid absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
                />
                <div className="relative">
                  <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
                    Currently
                  </p>
                  <p className="mt-3 font-display text-2xl font-semibold leading-tight text-fg">
                    Building Laravel &amp; Next.js web products
                  </p>
                </div>

                <div className="relative space-y-3">
                  {[
                    { label: "Frontend", value: "Next.js · Vue.js · Bootstrap", accent: "from-violet-400 to-violet-600" },
                    { label: "Backend", value: "Laravel · PHP · CodeIgniter", accent: "from-cyan-400 to-cyan-600" },
                    { label: "Platform", value: "AWS · Docker · CI/CD", accent: "from-pink-400 to-pink-600" },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3"
                    >
                      <span
                        aria-hidden="true"
                        className={`h-9 w-1 shrink-0 rounded-full bg-gradient-to-b ${row.accent}`}
                      />
                      <span>
                        <span className="block text-xs uppercase tracking-[0.16em] text-faint">
                          {row.label}
                        </span>
                        <span className="mt-0.5 block text-sm font-medium text-fg">{row.value}</span>
                      </span>
                    </div>
                  ))}
                </div>

                <div className="relative flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="text-xs text-faint">{siteConfig.location}</span>
                  <span className="text-xs text-faint">UTC+6</span>
                </div>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="animate-float absolute -bottom-6 -left-6 hidden rounded-2xl border border-white/10 bg-ink-900/90 px-4 py-3 backdrop-blur-xl sm:block"
            >
              <p className="text-[0.65rem] uppercase tracking-[0.18em] text-faint">Availability</p>
              <p className="mt-1 font-display text-sm font-semibold text-emerald-300">Open to new projects</p>
            </div>
          </motion.div>
        </div>
      </div>

      {!reduced ? (
        <div className="mt-24 border-y border-white/5 bg-white/[0.015] py-5">
          <Marquee items={techStack} />
        </div>
      ) : (
        <div className="mt-24 flex flex-wrap justify-center gap-2 border-y border-white/5 bg-white/[0.015] px-4 py-6">
          {techStack.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted"
            >
              {item}
            </span>
          ))}
        </div>
      )}
    </section>
  );
}
