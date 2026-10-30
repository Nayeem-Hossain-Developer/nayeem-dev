"use client";

import { motion } from "motion/react";
import { Menu } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { siteConfig } from "@data/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";
import { MobileNav } from "@/components/layout/MobileNav";

const NAV_IDS = siteConfig.nav.map((item) => item.href.slice(1));

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(NAV_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "py-2" : "py-4",
        )}
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Primary"
            className={cn(
              "flex items-center justify-between gap-4 rounded-full px-4 py-2.5 transition-all duration-500 sm:px-5",
              scrolled
                ? "glass-strong shadow-lift"
                : "border border-transparent bg-transparent",
            )}
          >
            <a
              href="#top"
              className="font-display text-base font-semibold tracking-tight text-fg"
            >
              {siteConfig.shortName}
              <span className="text-gradient">.</span>
              <span className="ml-2 hidden text-xs font-normal tracking-[0.18em] text-faint uppercase sm:inline">
                dev
              </span>
            </a>

            <ul className="hidden items-center gap-1 lg:flex">
              {siteConfig.nav.map((item) => {
                const id = item.href.slice(1);
                const isActive = activeSection === id;

                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className={cn(
                        "relative block rounded-full px-3.5 py-2 text-sm transition-colors",
                        isActive ? "text-fg" : "text-muted hover:text-fg",
                      )}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 -z-10 rounded-full border border-violet-400/25 bg-violet-500/10"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      ) : null}
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2">
              <a
                href={`mailto:${siteConfig.email}`}
                className="hidden rounded-full bg-aurora px-5 py-2.5 text-sm font-semibold text-ink-950 shadow-glow transition-transform duration-300 hover:-translate-y-0.5 sm:inline-flex"
              >
                Let&rsquo;s talk
              </a>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-fg transition-colors hover:border-violet-400/40 lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </nav>
        </div>
      </header>

      <MobileNav open={menuOpen} onClose={close} activeSection={activeSection} />
    </>
  );
}
