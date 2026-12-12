"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { HeroCanvasWrapper } from "@/components/3d/HeroCanvasWrapper";
import { AsciiMatrixBackdrop } from "@/components/hero/AsciiMatrixBackdrop";
import { AsciiPortraitCard } from "@/components/hero/AsciiPortraitCard";
import { InteractiveTerminal } from "@/components/terminal/InteractiveTerminal";

const ARCHITECTURAL_EASE = [0.16, 1, 0.3, 1] as const;

export function HomeParallaxContent() {
  const heroRef = useRef<HTMLElement>(null);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.5,
  });

  const matrixY = useTransform(smoothProgress, [0, 1], [0, 56]);
  const portraitY = useTransform(smoothProgress, [0, 1], [0, -18]);
  const rightColY = useTransform(smoothProgress, [0, 1], [0, 14]);

  const fadeUpInitial = prefersReducedMotion
    ? { opacity: 1, y: 0 }
    : { opacity: 0, y: 16 };

  return (
    <>
      {/* Pinned Full-Viewport Scroll-Choreographed 3D Architectural Stage */}
      <HeroCanvasWrapper />

      {/* Stage 00: Decluttered Editorial Hero */}
      <section
        ref={heroRef}
        className="relative z-10 overflow-x-clip border-b border-border-subtle/70"
      >
        {/* Cursor-Reactive ASCII Matrix Overlay inside Hero */}
        <motion.div
          aria-hidden="true"
          style={prefersReducedMotion ? undefined : { y: matrixY }}
          className="pointer-events-none absolute -inset-y-12 inset-x-0 z-0"
        >
          <AsciiMatrixBackdrop />
        </motion.div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          {/* Full-Width Top Display Header */}
          <div className="mb-10 border-b border-border-subtle pb-8">
            <motion.h1
              initial={fadeUpInitial}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.55,
                ease: ARCHITECTURAL_EASE,
              }}
              className="font-pixel text-4xl leading-none font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl"
            >
              SHRAU <span className="text-accent">{"//"}</span> SYSTEM 01
            </motion.h1>

            <motion.p
              initial={fadeUpInitial}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.55,
                delay: prefersReducedMotion ? 0 : 0.08,
                ease: ARCHITECTURAL_EASE,
              }}
              className="mt-4 max-w-3xl font-serif text-2xl italic leading-snug text-foreground/90 sm:text-4xl"
            >
              I build, test, &amp; explore reliable systems.
            </motion.p>
          </div>

          {/* Balanced 2-Column Split: Left Portrait (280px) + Minimal Right Column */}
          <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[280px_1fr]">
            {/* Left Column: Compact Left-Anchored Portrait */}
            <motion.div
              initial={fadeUpInitial}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.55,
                delay: prefersReducedMotion ? 0 : 0.12,
                ease: ARCHITECTURAL_EASE,
              }}
              style={prefersReducedMotion ? undefined : { y: portraitY }}
              className="w-full max-w-[280px]"
            >
              <AsciiPortraitCard />
            </motion.div>

            {/* Right Column: Quiet Discipline Line + Single Terminal Toggle */}
            <motion.div
              initial={fadeUpInitial}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.55,
                delay: prefersReducedMotion ? 0 : 0.16,
                ease: ARCHITECTURAL_EASE,
              }}
              style={prefersReducedMotion ? undefined : { y: rightColY }}
              className="min-w-0 space-y-6 pt-1"
            >
              <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
                Quality Engineering{" "}
                <span className="mx-1.5 text-muted">/</span> Data Engineering
              </p>

              <div>
                <button
                  type="button"
                  onClick={() => setTerminalOpen((open) => !open)}
                  aria-expanded={terminalOpen}
                  aria-controls="hero-terminal-drawer"
                  className="group relative pb-1 font-mono text-xs tracking-[0.2em] text-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>
                    {terminalOpen ? "[ × CLOSE TERMINAL ]" : "[ >_ TERMINAL ]"}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100"
                  />
                </button>
              </div>

              {/* Collapsible Workstation Terminal Drawer */}
              <AnimatePresence initial={false}>
                {terminalOpen && (
                  <motion.div
                    id="hero-terminal-drawer"
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, height: 0 }
                    }
                    animate={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 1, height: "auto" }
                    }
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, height: 0 }
                    }
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.32,
                      ease: ARCHITECTURAL_EASE,
                    }}
                    className="overflow-hidden pt-1"
                  >
                    <InteractiveTerminal />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stage 01: Open Spatial Scroll Zone — Verification & Data Rigor */}
      <section
        aria-label="Verification and data rigor"
        className="relative z-10 flex min-h-[70vh] items-center"
      >
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <motion.div
            initial={fadeUpInitial}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.65,
              ease: ARCHITECTURAL_EASE,
            }}
            className="max-w-3xl space-y-4"
          >
            <p className="font-mono text-xs tracking-[0.24em] text-accent">
              01 {"//"} VERIFICATION &amp; DATA RIGOR
            </p>
            <h2 className="font-serif text-3xl italic leading-tight text-foreground sm:text-5xl lg:text-6xl">
              Deterministic testing, resilient pipelines, clean architecture.
            </h2>
          </motion.div>
        </div>
      </section>

      {/* Stage 02: Open Spatial Scroll Zone — Tactile Interface Craft */}
      <section
        aria-label="Tactile interface craft"
        className="relative z-10 flex min-h-[70vh] items-center"
      >
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <motion.div
            initial={fadeUpInitial}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.65,
              ease: ARCHITECTURAL_EASE,
            }}
            className="ml-auto max-w-3xl space-y-4 text-left md:text-right"
          >
            <p className="font-mono text-xs tracking-[0.24em] text-accent-warm">
              02 {"//"} TACTILE INTERFACE CRAFT
            </p>
            <h2 className="font-serif text-3xl italic leading-tight text-foreground sm:text-5xl lg:text-6xl">
              Spatial motion, brutalist clarity, dual-theme precision.
            </h2>
          </motion.div>
        </div>
      </section>

      {/* Bottom Colophon Strip */}
      <section
        aria-label="Currently colophon"
        className="relative z-10 mx-auto max-w-6xl px-4 pb-14 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col gap-3 border-t border-border-subtle pt-5 font-mono text-[11px] tracking-[0.16em] text-muted sm:flex-row sm:items-center sm:justify-between">
          <span className="text-accent">CURRENTLY</span>
          <p className="leading-relaxed text-foreground/90">
            <span className="text-muted">ACTIVE //</span> CheckoutGuard &amp;
            Security Labs{" "}
            <span className="mx-2 text-border-subtle">·</span>{" "}
            <span className="text-muted">BASE //</span> Mumbai{" "}
            <span className="mx-2 text-border-subtle">·</span>{" "}
            <span className="text-muted">STACK //</span> Python · Next.js ·
            Three.js
          </p>
        </div>
      </section>
    </>
  );
}
