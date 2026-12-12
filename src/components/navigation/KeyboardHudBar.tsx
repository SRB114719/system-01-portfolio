"use client";

import { Fragment, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { useTheme } from "@/components/navigation/ThemeProvider";

const HUD_ROUTES = [
  { key: "h", badge: "[H]", label: "HOME", href: "/" },
  { key: "p", badge: "[P]", label: "PROJECTS", href: "/projects" },
  { key: "s", badge: "[S]", label: "SKILLS", href: "/skills" },
  { key: "a", badge: "[A]", label: "ABOUT", href: "/about" },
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
    const clamped = Math.min(100, Math.max(0, Math.round(latest * 100)));
    setScrollPercent(clamped);
  });

  useEffect(() => {
    const resetTimer = window.setTimeout(() => {
      setScrollPercent(0);
    }, 0);
    return () => window.clearTimeout(resetTimer);
  }, [pathname]);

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
      aria-label="Keyboard telemetry footer"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border-subtle bg-background/85 backdrop-blur-md print:hidden"
    >
      {/* Whisper-Thin Hairline Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-border-subtle/40"
      >
        <motion.div
          style={{ scaleX: smoothScroll }}
          className="h-full origin-left bg-accent"
        />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 font-mono text-[11px] tracking-widest sm:px-6 lg:px-8">
        {/* Left: Inline Bracketed Shortcuts (Zero Boxes) */}
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-muted">
          {HUD_ROUTES.map((item, idx) => {
            const active = isActive(item.href);
            return (
              <Fragment key={item.href}>
                {idx > 0 && (
                  <span aria-hidden="true" className="text-border-subtle">
                    ·
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => router.push(item.href)}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex items-center gap-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    active ? "text-accent" : "text-muted hover:text-foreground"
                  }`}
                >
                  <span className={active ? "text-accent" : "text-accent-warm"}>
                    {item.badge}
                  </span>
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              </Fragment>
            );
          })}
        </div>

        {/* Right: Minimal Scroll Telemetry | [I] INVERT */}
        <div className="flex items-center gap-3 text-[11px] text-muted">
          <span
            aria-label={`Scroll progress ${scrollPercent} percent`}
            className="hidden sm:inline"
          >
            SCROLL{" "}
            <span className="text-foreground">
              {String(scrollPercent).padStart(2, "0")}%
            </span>
          </span>

          <span aria-hidden="true" className="hidden text-border-subtle sm:inline">
            |
          </span>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${
              theme === "terminal" ? "paper studio" : "terminal"
            } theme`}
            aria-pressed={theme === "paper"}
            className="inline-flex items-center gap-1 text-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span className="text-accent">[I]</span>
            <span>INVERT</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
