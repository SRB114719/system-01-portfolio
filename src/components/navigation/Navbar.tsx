"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { useTheme } from "@/components/navigation/ThemeProvider";

const NAV_LINKS = [
  { href: "/", code: "01", label: "HOME" },
  { href: "/projects", code: "02", label: "PROJECTS" },
  { href: "/skills", code: "03", label: "SKILLS" },
  { href: "/about", code: "04", label: "ABOUT" },
  { href: "/resume", code: "05", label: "RESUME" },
  { href: "/contact", code: "06", label: "CONTACT" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const { theme, toggleTheme } = useTheme();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Floating Unboxed Corner Masthead */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          {/* Top-Left: Borderless SYSTEM / 01 Wordmark + Pulsing Status Dot */}
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5 font-mono text-xs font-semibold tracking-[0.22em] text-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span
              aria-hidden="true"
              className={`text-sm leading-none text-accent ${
                prefersReducedMotion ? "" : "animate-pulse"
              }`}
            >
              ◉
            </span>
            <span>SYSTEM / 01</span>
          </Link>

          {/* Top-Right: Coordinate Tag + Typographic Theme Toggle */}
          <div className="flex items-center gap-5 font-mono text-[11px] tracking-[0.16em]">
            <span className="hidden text-muted sm:inline">
              BOM {"//"} 19.07°N
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Invert palette to ${
                theme === "terminal" ? "paper studio" : "terminal"
              } mode`}
              aria-pressed={theme === "paper"}
              className="group relative inline-flex items-center gap-1.5 pb-0.5 text-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span aria-hidden="true" className="text-accent">
                ◐
              </span>
              <span>INVERT</span>
              <span className="text-muted">[I]</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px bg-border-subtle transition-colors group-hover:bg-accent"
              />
            </button>
          </div>
        </div>

        {/* Minimal Floating Index Strip (Mobile & Tablet < lg) */}
        <nav
          aria-label="Mobile index navigation"
          className="border-y border-border-subtle/70 px-4 py-2 sm:px-6 lg:hidden"
        >
          <div className="flex items-center gap-5 overflow-x-auto font-mono text-[11px] tracking-widest whitespace-nowrap">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative inline-flex items-center gap-1.5 py-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    active
                      ? "text-accent"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {active && (
                    <span aria-hidden="true" className="text-accent">
                      ▸
                    </span>
                  )}
                  <span className="text-muted/75">{item.code}</span>
                  <span>{item.label}</span>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-accent"
                    />
                  )}
                </Link>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Vertical Left-Margin Index Rail (Desktop lg+) */}
      <nav
        aria-label="Primary index navigation"
        className="fixed top-28 left-6 z-40 hidden w-36 flex-col gap-3.5 font-mono text-[11px] tracking-[0.16em] lg:flex print:hidden"
      >
        <p className="mb-1 border-b border-border-subtle pb-2 text-[10px] tracking-[0.22em] text-muted">
          INDEX {"//"} 01–06
        </p>

        {NAV_LINKS.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`group relative flex items-center gap-2 py-1 pl-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                active ? "text-accent" : "text-muted hover:text-foreground"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="active-nav-cursor"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 320, damping: 30 }
                  }
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-[1.5px] bg-accent"
                />
              )}

              <span
                aria-hidden="true"
                className={`w-2.5 text-[10px] transition-opacity ${
                  active
                    ? "text-accent opacity-100"
                    : "text-muted opacity-0 group-hover:opacity-60"
                }`}
              >
                ▸
              </span>
              <span className={active ? "text-accent-warm" : "text-muted/70"}>
                {item.code}
              </span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
