"use client";

import { KeyboardEvent, MouseEvent, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

export function AsciiPortraitCard() {
  const cardRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [scanCount, setScanCount] = useState(0);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 180, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 180, damping: 22 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const portraitX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(x);
    pointerY.set(y);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    pointerX.set(0);
    pointerY.set(0);
  };

  const triggerScan = () => {
    setScanCount((count) => count + 1);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      triggerScan();
    }
  };

  return (
    <div style={{ perspective: 900 }}>
      <motion.figure
        ref={cardRef}
        role="button"
        tabIndex={0}
        aria-label="Interactive ASCII self-portrait of Shrau. Click or press Enter to pulse scanline."
        onClick={triggerScan}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
        style={
          prefersReducedMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        className="group relative flex cursor-pointer flex-col p-3 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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

        {/* Top Registration Label */}
        <figcaption className="mb-2 flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.2em] text-muted">
          <span className="text-foreground">SUBJECT {"//"} SHRAU</span>
          <span className="text-accent">01</span>
        </figcaption>

        {/* Floating Portrait Canvas with Hover ASCII Depth-Shift */}
        <div className="ascii-portrait-frame relative aspect-[2145/2760] w-full overflow-hidden">
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { x: portraitX, y: portraitY }
            }
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: hovered ? 1.04 : 1 }
            }
            transition={{ type: "spring", stiffness: 200, damping: 24 }}
            className="h-full w-full"
          >
            <Image
              src="/images/shrau-ascii.png"
              alt="ASCII line-art self-portrait of Shrau"
              width={2145}
              height={2760}
              priority
              sizes="(max-width: 768px) 280px, 280px"
              className="ascii-portrait-img h-full w-full object-cover object-top"
            />
          </motion.div>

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

          {/* Click Scanline Pulse */}
          {scanCount > 0 && !prefersReducedMotion && (
            <motion.div
              key={scanCount}
              aria-hidden="true"
              initial={{ y: "-20%", opacity: 0.9 }}
              animate={{ y: "520%", opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-accent/45 to-transparent"
            />
          )}
        </div>
      </motion.figure>
    </div>
  );
}
