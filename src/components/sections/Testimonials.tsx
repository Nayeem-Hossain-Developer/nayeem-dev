"use client";

import { AnimatePresence, motion } from "motion/react";
import { Quote } from "lucide-react";
import { useState } from "react";

import { testimonials } from "@data/testimonials";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const accentMap = {
  violet: "from-violet-400 to-violet-600",
  cyan: "from-cyan-400 to-cyan-600",
  pink: "from-pink-400 to-pink-600",
  emerald: "from-emerald-400 to-emerald-600",
} as const;

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const active = testimonials[index];

  const goTo = (next: number) => {
    setDirection(next > index || (index === testimonials.length - 1 && next === 0) ? 1 : -1);
    setIndex(next);
  };

  const previous = () => goTo(index === 0 ? testimonials.length - 1 : index - 1);
  const next = () => goTo(index === testimonials.length - 1 ? 0 : index + 1);

  return (
    <section id="testimonials" className="relative py-28 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Testimonials"
            title={
              <>
                What the people who{" "}
                <span className="text-gradient-soft">hired me say.</span>
              </>
            }
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="glass relative mx-auto mt-14 max-w-3xl overflow-hidden rounded-[var(--radius-card)] p-7 shadow-lift sm:p-10">
            <Quote
              className="absolute -right-2 -top-2 h-28 w-28 text-violet-400/10"
              aria-hidden="true"
            />

            <div className="relative min-h-[13rem] sm:min-h-[11rem]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.figure
                  key={active.name}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 32 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -32 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <blockquote className="font-display text-lg leading-relaxed text-fg sm:text-xl sm:leading-relaxed">
                    &ldquo;{active.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-7 flex items-center gap-4">
                    <span
                      aria-hidden="true"
                      className={`flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br ${accentMap[active.accent]} text-sm font-semibold text-ink-950`}
                    >
                      {active.initials}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-fg">{active.name}</span>
                      <span className="block text-sm text-muted">
                        {active.role}, {active.company}
                      </span>
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
              <div className="flex gap-2" role="tablist" aria-label="Choose testimonial">
                {testimonials.map((testimonial, dotIndex) => (
                  <button
                    key={testimonial.name}
                    type="button"
                    role="tab"
                    aria-selected={dotIndex === index}
                    aria-label={`Testimonial from ${testimonial.name}`}
                    onClick={() => goTo(dotIndex)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      dotIndex === index
                        ? "w-8 bg-gradient-to-r from-violet-400 to-cyan-400"
                        : "w-2 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={previous}
                  aria-label="Previous testimonial"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-muted transition-colors hover:border-violet-400/40 hover:text-fg"
                >
                  <span aria-hidden="true">←</span>
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-muted transition-colors hover:border-violet-400/40 hover:text-fg"
                >
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
