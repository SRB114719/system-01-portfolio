"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, Layers } from "lucide-react";
import { HeroCanvasWrapper } from "@/components/3d/HeroCanvasWrapper";
import { AsciiMatrixBackdrop } from "@/components/hero/AsciiMatrixBackdrop";
import { AsciiPortraitCard } from "@/components/hero/AsciiPortraitCard";
import { WorkstationDesktop } from "@/components/navigation/WorkstationDesktop";
import { InteractiveTerminal } from "@/components/terminal/InteractiveTerminal";
import type { Project } from "@/data/projects";

const MANIFESTO_ROWS = [
  { left: "RELIABILITY", bridge: "OVER", right: "HYPE" },
  { left: "CURIOSITY", bridge: "OVER", right: "ROUTINE" },
  { left: "CRAFT", bridge: "OVER", right: "TEMPLATES" },
] as const;

const ROLE_PILLS = [
  "QUALITY ENGINEERING",
  "DATA ENGINEERING",
  "FULL STACK",
] as const;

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
  const portraitY = useTransform(smoothProgress, [0, 1], [0, -28]);
  const terminalY = useTransform(smoothProgress, [0, 1], [0, 22]);

  return (
    <>
      {/* Pinned Full-Viewport Scroll-Choreographed 3D Architectural Stage */}
      <HeroCanvasWrapper />

      {/* Editorial-Brutalist Studio Hero */}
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

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          {/* Top Display Header Band */}
          <div className="mb-10 border-b border-border-subtle pb-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] tracking-widest">
              <span className="inline-flex items-center gap-2 border border-border-subtle bg-surface/90 px-3 py-1 text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                WORKSTATION {"//"} ACTIVE
              </span>
              <span className="text-muted">
                PRESS <span className="text-accent-warm">I</span> TO INVERT
                PALETTE
              </span>
            </div>

            <MaskedReveal>
              <h1 className="font-pixel text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                SHRAU <span className="text-accent">{"//"}</span> SYSTEM 01
              </h1>
            </MaskedReveal>

            <MaskedReveal delay={0.08}>
              <p className="mt-4 max-w-3xl font-serif text-2xl italic leading-snug text-foreground/95 sm:text-4xl">
                I build, test, &amp; explore reliable systems.
              </p>
            </MaskedReveal>
          </div>

          {/* Asymmetric Studio Grid with Staggered Spring Parallax */}
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Column 1: ASCII Self-Portrait Vignette with Damped 3D Hover Tilt */}
            <motion.div
              style={prefersReducedMotion ? undefined : { y: portraitY }}
              className="mx-auto w-full max-w-[300px] sm:max-w-[320px] lg:col-span-4 lg:mx-0 lg:max-w-none"
            >
              <AsciiPortraitCard />
            </motion.div>

            {/* Column 2: Introduction, Pills, Directional CTAs & Terminal */}
            <motion.div
              style={prefersReducedMotion ? undefined : { y: terminalY }}
              className="min-w-0 space-y-6 lg:col-span-8"
            >
              <div className="border border-border-subtle bg-surface/85 p-5 backdrop-blur-xs sm:p-6">
                <div className="mb-4 flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-wider">
                  {ROLE_PILLS.map((pill) => (
                    <span
                      key={pill}
                      className="rounded-full border border-border-subtle bg-background/90 px-3 py-1 text-accent"
                    >
                      {pill}
                    </span>
                  ))}
                  <span className="border border-border-subtle bg-background/90 px-2.5 py-1 text-accent-warm">
                    Computer Engineering Student
                  </span>
                </div>

                <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                  Turning ideas into reliable, scalable, and well-tested
                  solutions — combining automated verification, structured data
                  workflows, and crisp engineering interfaces.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 border border-accent bg-accent/15 px-4 py-2.5 font-mono text-xs font-semibold tracking-wider text-accent transition-colors hover:bg-accent/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span>▶ EXPLORE PROJECTS</span>
                  </Link>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 border border-border-subtle bg-background/90 px-4 py-2.5 font-mono text-xs font-medium tracking-wider text-foreground transition-colors hover:border-accent/60 hover:bg-elevated hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span>▶ SYSTEM DOSSIER</span>
                  </Link>
                  <a
                    href="https://github.com/SRB114719"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-border-subtle bg-background/90 px-4 py-2.5 font-mono text-xs font-medium tracking-wider text-muted transition-colors hover:border-accent-warm/60 hover:text-accent-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span>▶ GITHUB</span>
                  </a>
                </div>
              </div>

              <InteractiveTerminal />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Waypoint 2: Justified 3-Column Brutalist Manifesto Strip */}
      <section
        aria-label="Engineering manifesto"
        className="relative z-10 border-b border-border-subtle bg-surface/75 backdrop-blur-xs"
      >
        <div className="mx-auto max-w-7xl divide-y divide-border-subtle px-4 sm:px-6 lg:px-8">
          {MANIFESTO_ROWS.map((row, idx) => (
            <MaskedReveal key={row.left} delay={idx * 0.08}>
              <div className="grid grid-cols-3 items-center py-4 sm:py-5">
                <span className="font-pixel text-base font-semibold tracking-wider text-foreground sm:text-2xl">
                  {row.left}
                </span>
                <span className="text-center font-serif text-base italic text-accent-warm sm:text-2xl">
                  {row.bridge}
                </span>
                <span className="text-right font-mono text-xs tracking-widest text-muted sm:text-base">
                  {row.right}
                </span>
              </div>
            </MaskedReveal>
          ))}
        </div>
      </section>

      {/* Waypoint 3: Optional Workstation Explorer */}
      <div className="relative z-10 bg-background/70 backdrop-blur-xs">
        <MaskedReveal>
          <WorkstationDesktop />
        </MaskedReveal>
      </div>

      {/* Waypoint 4: Featured Modules Preview */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <MaskedReveal className="mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="font-mono text-xs tracking-widest text-accent-warm">
                01 {"//"} FEATURED_MODULES
              </p>
              <h2 className="font-pixel text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Selected Engineering Systems
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-accent transition-colors hover:text-foreground"
            >
              VIEW FULL ARCHIVE
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </MaskedReveal>

        {featuredProjects.length === 0 ? (
          <MaskedReveal>
            <Link
              href="/projects"
              className="group flex flex-col items-start justify-between gap-4 border border-dashed border-border-subtle bg-surface/90 p-6 backdrop-blur-xs transition-colors hover:border-accent/60 hover:bg-elevated sm:flex-row sm:items-center sm:p-8"
            >
              <div className="flex items-start gap-4">
                <div className="border border-border-subtle bg-elevated p-2.5 text-accent-warm">
                  <Layers className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <p className="font-mono text-xs font-semibold tracking-wider text-accent-warm sm:text-sm">
                    [ STANDBY {"//"} MODULES INITIALIZING — VIEW ARCHIVE ]
                  </p>
                  <p className="text-sm text-muted">
                    Featured case studies will appear here automatically once
                    published in the project registry.
                  </p>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-accent transition-transform group-hover:translate-x-0.5">
                OPEN /projects
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </MaskedReveal>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <MaskedReveal key={project.slug} delay={index * 0.08}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="group flex h-full flex-col justify-between border border-border-subtle bg-surface/90 p-6 backdrop-blur-xs transition-colors hover:border-accent/70 hover:bg-elevated"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="text-accent">{project.category}</span>
                      <span className="border border-border-subtle bg-background px-2 py-0.5 text-accent-warm">
                        {project.status}
                      </span>
                    </div>
                    <h3 className="font-mono text-lg font-semibold text-foreground group-hover:text-accent">
                      {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-border-subtle bg-background px-2 py-0.5 font-mono text-[11px] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Link>
              </MaskedReveal>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
