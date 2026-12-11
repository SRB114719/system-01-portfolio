"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { useTheme } from "@/components/navigation/ThemeProvider";

const HUD_ROUTES = [
  { key: "h", badge: "^H", label: "HOME", href: "/" },
  { key: "p", badge: "^P", label: "PROJECTS", href: "/projects" },
  { key: "s", badge: "^S", label: "SKILLS", href: "/skills" },
  { key: "a", badge: "^A", label: "ABOUT", href: "/about" },
] as const;

const KEYBOARD_ROUTES: Record<string, string> = {
  h: "/",
  p: "/projects",
  s: "/skills",
  a: "/about",
  r: "/resume",
  c: "/contact",
};

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable
  );
}

export function KeyboardHudBar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [scrollPercent, setScrollPercent] = useState(0);

  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothScroll, "change", (latest) => {
    const clamped = Math.max(0, Math.min(100, Math.round(latest * 100)));
    setScrollPercent(clamped);
  });

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) {
        return;
      }
      if (isEditableElement(event.target)) return;

      const key = event.key.toLowerCase();
      if (key in KEYBOARD_ROUTES) {
        event.preventDefault();
        router.push(KEYBOARD_ROUTES[key]);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [router]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <aside
      aria-label="Keyboard navigation HUD"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border-subtle bg-background/95 backdrop-blur-md print:hidden"
    >
      {/* Hairline Precision Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-border-subtle/50"
      >
        <motion.div
          style={{ scaleX: smoothScroll }}
          className="h-full origin-left bg-accent"
        />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2 font-mono text-[11px] sm:px-6 lg:px-8">
        {/* Route Shortcuts */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {HUD_ROUTES.map((item) => {
            const active = isActive(item.href);
            return (
              <button
                key={item.href}
                type="button"
                onClick={() => router.push(item.href)}
                aria-current={active ? "page" : undefined}
                className={`inline-flex items-center gap-1.5 rounded-sm border px-2 py-1 tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  active
                    ? "border-accent bg-elevated text-accent"
                    : "border-border-subtle bg-surface text-muted hover:border-accent/60 hover:text-foreground"
                }`}
              >
                <kbd
                  className={`rounded-xs border px-1 text-[10px] font-semibold ${
                    active
                      ? "border-accent/50 bg-background text-accent"
                      : "border-border-subtle bg-background text-accent-warm"
                  }`}
                >
                  {item.badge}
                </kbd>
                <span className="hidden xs:inline sm:inline">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right: Live Scroll Telemetry + Mode + ^I INVERT */}
        <div className="flex items-center gap-3">
          <span
            aria-label={`Scroll progress ${scrollPercent} percent`}
            className="hidden text-[10px] tracking-widest text-muted sm:inline"
          >
            SCROLL {"//"}{" "}
            <span className="text-accent">
              {String(scrollPercent).padStart(2, "0")}%
            </span>
          </span>

          <span className="hidden text-[10px] tracking-widest text-muted md:inline">
            MODE:{" "}
            <span className="text-foreground">
              {theme === "terminal" ? "TERMINAL" : "PAPER_STUDIO"}
            </span>
          </span>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${
              theme === "terminal" ? "paper studio" : "terminal"
            } theme`}
            aria-pressed={theme === "paper"}
            className="inline-flex items-center gap-1.5 rounded-sm border border-accent/60 bg-elevated px-2.5 py-1 font-semibold tracking-wider text-accent transition-colors hover:border-accent hover:bg-accent/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span className="text-accent-warm">[</span>
            <kbd className="text-[10px]">^I</kbd>
            <span>INVERT</span>
            <span className="text-accent-warm">]</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
