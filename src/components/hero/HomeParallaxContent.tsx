"use client";

import { useRef, useState } from "react";
import Link from "next/link";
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
import { ProjectSchematic } from "@/components/projects/ProjectSchematic";
import { InteractiveTerminal } from "@/components/terminal/InteractiveTerminal";
import type { Project } from "@/data/projects";

const ARCHITECTURAL_EASE = [0.16, 1, 0.3, 1] as const;

type HomeParallaxContentProps = {
  featuredProjects: Project[];
};

export function HomeParallaxContent({
  featuredProjects,
}: HomeParallaxContentProps) {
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
    : { opacity: 0, y: 14 };

  return (
    <>
      {/* Pinned Full-Viewport Scroll-Choreographed 3D Architectural Stage */}
      <HeroCanvasWrapper />

      {/* Balanced Editorial Hero */}
      <section
        ref={heroRef}
        className="relative z-10 overflow-x-clip border-b border-border-subtle"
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

          {/* Balanced 2-Column Split: Left Portrait (280px) + Clean Right Column */}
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

            {/* Right Column: Clean Discipline Line, Two Triggers & On-Demand Terminal */}
            <motion.div
              initial={fadeUpInitial}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.55,
                delay: prefersReducedMotion ? 0 : 0.16,
                ease: ARCHITECTURAL_EASE,
              }}
              style={prefersReducedMotion ? undefined : { y: rightColY }}
              className="min-w-0 space-y-7 pt-1"
            >
              <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
                Quality Engineering{" "}
                <span className="mx-1.5 text-muted">/</span> Data Engineering
              </p>

              {/* Two Primary Triggers */}
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-xs tracking-[0.2em]">
                <Link
                  href="/projects"
                  className="group relative pb-1 font-semibold text-accent transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>↗ EXPLORE WORK</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px bg-accent"
                  />
                </Link>

                <button
                  type="button"
                  onClick={() => setTerminalOpen((open) => !open)}
                  aria-expanded={terminalOpen}
                  aria-controls="hero-terminal-drawer"
                  className="group relative pb-1 text-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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

      {/* 01 // SELECTED WORK with Architectural SVG Schematics */}
      <section className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <motion.div
          initial={fadeUpInitial}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.5,
            ease: ARCHITECTURAL_EASE,
          }}
          className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-border-subtle pb-4"
        >
          <h2 className="font-mono text-xs tracking-[0.22em] text-accent">
            01 {"//"} SELECTED WORK
          </h2>
          <Link
            href="/projects"
            className="font-mono text-xs tracking-[0.18em] text-muted transition-colors hover:text-accent"
          >
            ↗ ALL PROJECTS
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.slug}
              initial={fadeUpInitial}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.5,
                delay: prefersReducedMotion ? 0 : index * 0.08,
                ease: ARCHITECTURAL_EASE,
              }}
            >
              <Link
                href={`/projects/${project.slug}`}
                className="group flex h-full flex-col justify-between border-y border-border-subtle py-6 transition-colors hover:border-accent/70 hover:bg-surface/50 sm:px-3"
              >
                <div>
                  <ProjectSchematic slug={project.slug} />

                  <h3 className="font-mono text-lg font-semibold text-foreground transition-colors group-hover:text-accent">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {project.tagline ?? project.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-2 pt-2 font-mono text-[11px]">
                  <span className="text-muted">
                    {project.technologies.slice(0, 3).join(" · ")}
                  </span>
                  <span className="shrink-0 text-accent transition-transform group-hover:translate-x-0.5">
                    ↗
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
