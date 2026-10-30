"use client";

import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";

import { siteConfig } from "@data/site";
import { cn } from "@/lib/utils";

export function MobileNav({
  open,
  onClose,
  activeSection,
}: {
  open: boolean;
  onClose: () => void;
  activeSection: string;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-ink-950/70 backdrop-blur-sm lg:hidden"
            aria-hidden="true"
          />
          <motion.div
            key="panel"
            ref={panelRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 z-50 flex w-[min(22rem,88vw)] flex-col border-l border-white/10 bg-ink-950/95 px-6 py-8 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-sm font-semibold tracking-tight text-fg">
                {siteConfig.shortName}
                <span className="text-gradient">.</span>
              </span>
              <button
                ref={buttonRef}
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-muted transition-colors hover:border-violet-400/40 hover:text-fg"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="mt-10 flex flex-col gap-1" aria-label="Mobile">
              {siteConfig.nav.map((item, index) => {
                const id = item.href.slice(1);
                const isActive = activeSection === id;

                return (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 + index * 0.05, duration: 0.4 }}
                    className={cn(
                      "flex items-center justify-between border-b border-white/5 py-4 text-lg transition-colors",
                      isActive ? "text-cyan-300" : "text-fg/80 hover:text-fg",
                    )}
                  >
                    <span className="font-display font-medium">{item.label}</span>
                    <span className="font-mono text-xs text-faint">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="mt-auto space-y-4 pt-8">
              <a
                href={`mailto:${siteConfig.email}`}
                className="block text-sm text-muted transition-colors hover:text-cyan-300"
              >
                {siteConfig.email}
              </a>
              <p className="text-xs text-faint">{siteConfig.availability}</p>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
