"use client";

import { MouseEvent, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

export function AsciiPortraitCard() {
  const cardRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 22 });

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    rawRotateX.set(-y * 9);
    rawRotateY.set(x * 9);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <div style={{ perspective: 900 }}>
      <motion.figure
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReducedMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        className="group relative flex flex-col p-3"
      >
        {/* Crisp L-Shaped Registration Marks (┌ ┐ └ ┘) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 font-mono text-sm leading-none text-accent/80 transition-colors group-hover:text-accent"
        >
          ┌
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 font-mono text-sm leading-none text-accent/80 transition-colors group-hover:text-accent"
        >
          ┐
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 font-mono text-sm leading-none text-accent/80 transition-colors group-hover:text-accent"
        >
          └
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 font-mono text-sm leading-none text-accent/80 transition-colors group-hover:text-accent"
        >
          ┘
        </span>

        {/* Borderless Top Metadata */}
        <div className="mb-2.5 flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.18em] text-muted">
          <span className="text-foreground">SUBJECT {"//"} SHRAU</span>
          <span className="text-accent-warm">ASCII_LINE {"//"} 01</span>
        </div>

        {/* Floating Portrait Canvas */}
        <div className="ascii-portrait-frame relative aspect-[2145/2760] w-full overflow-hidden">
          <Image
            src="/images/shrau-ascii.png"
            alt="ASCII line-art self-portrait of Shrau"
            width={2145}
            height={2760}
            priority
            sizes="(max-width: 768px) 80vw, (max-width: 1200px) 32vw, 340px"
            className="ascii-portrait-img h-full w-full object-cover object-top"
          />

          {/* Theme-Adaptive Duotone Tint (terminal mode only) */}
          <div
            aria-hidden="true"
            className="ascii-portrait-tint pointer-events-none absolute inset-0"
          />

          {/* Subtle Hover Scanline Sweep */}
          <div
            aria-hidden="true"
            className="portrait-scanline pointer-events-none absolute inset-x-0 top-0 h-16 -translate-y-full bg-gradient-to-b from-transparent via-accent/25 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          />
        </div>

        {/* Borderless Bottom Telemetry */}
        <figcaption className="mt-2.5 flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.18em] text-muted">
          <span>2145×2760</span>
          <span className="text-accent">● VERIFIED</span>
        </figcaption>
      </motion.figure>
    </div>
  );
}
