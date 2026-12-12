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

function MaskedReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "100%", opacity: 0.01 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.72,
          delay,
          ease: ARCHITECTURAL_EASE,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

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

  const matrixY = useTransform(smoothProgress, [0, 1], [0, 64]);
  const portraitY = useTransform(smoothProgress, [0, 1], [0, -24]);
  const titleY = useTransform(smoothProgress, [0, 1], [0, 18]);

  return (
    <>
      {/* Pinned Full-Viewport Scroll-Choreographed 3D Architectural Stage */}
      <HeroCanvasWrapper />

      {/* Minimal Visual-First Editorial Hero */}
      <section
        ref={heroRef}
        className="relative z-10 overflow-hidden border-b border-border-subtle"
      >
        {/* Cursor-Reactive ASCII Matrix Overlay inside Hero */}
        <motion.div
          aria-hidden="true"
          style={prefersReducedMotion ? undefined : { y: matrixY }}
          className="pointer-events-none absolute -inset-y-12 inset-x-0 z-0"
        >
          <AsciiMatrixBackdrop />
        </motion.div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Oversized Display Typography + Two Minimal Triggers */}
            <motion.div
              style={prefersReducedMotion ? undefined : { y: titleY }}
              className="min-w-0 space-y-8 lg:col-span-7"
            >
              <div className="space-y-4">
                <MaskedReveal>
                  <h1 className="font-pixel text-6xl leading-none font-bold tracking-tight text-foreground sm:text-8xl lg:text-9xl">
                    SHRAU
                  </h1>
                </MaskedReveal>

                <MaskedReveal delay={0.08}>
                  <p className="max-w-xl font-serif text-2xl italic leading-snug text-foreground/90 sm:text-4xl">
                    Engineering reliable systems &amp; sharp interfaces.
                  </p>
                </MaskedReveal>
              </div>

              {/* Two Minimal Triggers */}
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-2 font-mono text-xs tracking-[0.2em]">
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

              {/* On-Demand Expandable Workstation Terminal */}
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
                    className="overflow-hidden pt-2"
                  >
                    <InteractiveTerminal />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Right: Floating ASCII Self-Portrait */}
            <motion.div
              style={prefersReducedMotion ? undefined : { y: portraitY }}
              className="mx-auto w-full max-w-[280px] sm:max-w-[310px] lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-[340px]"
            >
              <AsciiPortraitCard />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 01 // SELECTED WORK with Architectural SVG Schematics */}
      <section className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <MaskedReveal className="mb-10">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border-subtle pb-4">
            <h2 className="font-mono text-xs tracking-[0.22em] text-accent">
              01 {"//"} SELECTED WORK
            </h2>
            <Link
              href="/projects"
              className="font-mono text-xs tracking-[0.18em] text-muted transition-colors hover:text-accent"
            >
              ↗ ALL PROJECTS
            </Link>
          </div>
        </MaskedReveal>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <MaskedReveal key={project.slug} delay={index * 0.08}>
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
            </MaskedReveal>
          ))}
        </div>
      </section>
    </>
  );
}
