"use client";

import { KeyboardEvent, MouseEvent, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { MapPin, Paperclip } from "lucide-react";

const SPECS = [
  { label: "HANDLE", value: "SHRAU // SYSTEM 01" },
  { label: "TRACK", value: "Quality & Data Engineering" },
  { label: "DEGREE", value: "Computer Engineering" },
  { label: "STACK", value: "Python · SQL · TypeScript · Next.js" },
  { label: "STATUS", value: "● OPEN FOR OPPORTUNITIES" },
] as const;

const GLYPH_OVERLAY_ROWS = [
  "0 + x : . v 0 + x : . v 0 +",
  ": . v 0 + x : . v 0 + x : .",
  "x : . v 0 + x : . v 0 + x :",
  "+ x : . v 0 + x : . v 0 + x",
  "v 0 + x : . v 0 + x : . v 0",
  ". v 0 + x : . v 0 + x : . v",
] as const;

export function EngineerIdCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const [liveMode, setLiveMode] = useState(false);
  const [scanCount, setScanCount] = useState(0);
  const [hovered, setHovered] = useState(false);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 180, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 180, damping: 22 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const portraitX = useTransform(smoothX, [-0.5, 0.5], [-9, 9]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [-9, 9]);

  const handlePointerMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    pointerX.set(0);
    pointerY.set(0);
  };

  const triggerInspectToggle = () => {
    setLiveMode((prev) => !prev);
    setScanCount((prev) => prev + 1);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      triggerInspectToggle();
    }
  };

  return (
    <div style={{ perspective: 950 }}>
      <motion.div
        ref={cardRef}
        role="button"
        tabIndex={0}
        aria-pressed={liveMode}
        aria-label={`Engineer ID card for Shrau. Currently in ${
          liveMode ? "ASCII live inspection" : "ASCII line"
        } mode. Click or press Enter to toggle inspection.`}
        onClick={triggerInspectToggle}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
        style={
          prefersReducedMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        className="group relative cursor-pointer p-4 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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

        {/* Top Pinned Metadata */}
        <div className="mb-3 flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.18em] text-muted">
          <span className="inline-flex items-center gap-1.5 text-accent">
            <Paperclip className="h-3 w-3 -rotate-12" />
            ID_CARD {"//"} 01
          </span>
          <span className={liveMode ? "text-accent" : "text-accent-warm"}>
            {liveMode ? "● ASCII_LIVE" : "ASCII_LINE"}
          </span>
        </div>

        {/* Parallax Portrait Frame */}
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
                : { scale: hovered || liveMode ? 1.04 : 1 }
            }
            transition={{ type: "spring", stiffness: 200, damping: 24 }}
            className="h-full w-full"
          >
            <Image
              src="/images/shrau-ascii.png"
              alt="ASCII portrait of Shrau"
              width={2145}
              height={2760}
              sizes="(max-width: 1024px) 80vw, 320px"
              className="ascii-portrait-img h-full w-full object-cover object-top"
            />
          </motion.div>

          {/* Theme-Adaptive Duotone Tint (terminal mode only) */}
          <div
            aria-hidden="true"
            className="ascii-portrait-tint pointer-events-none absolute inset-0"
          />

          {/* Interactive ASCII_LIVE Glyph Shimmer Overlay */}
          <AnimatePresence>
            {liveMode && (
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
                className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-accent/5 p-3 font-mono text-[10px] tracking-[0.35em] text-accent/45"
              >
                {GLYPH_OVERLAY_ROWS.map((row, idx) => (
                  <p
                    key={idx}
                    className={
                      prefersReducedMotion
                        ? "truncate"
                        : "truncate animate-pulse"
                    }
                  >
                    {row}
                  </p>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Click-Triggered Scanline Sweep */}
          {scanCount > 0 && !prefersReducedMotion && (
            <motion.div
              key={scanCount}
              aria-hidden="true"
              initial={{ y: "-20%", opacity: 0.9 }}
              animate={{ y: "520%", opacity: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-accent/40 to-transparent"
            />
          )}
        </div>

        {/* Identity & Spec Block */}
        <div className="mt-4 space-y-3 border-t border-border-subtle pt-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="font-pixel text-2xl font-bold text-foreground">
                Shrau
              </h2>
              <p className="mt-0.5 font-mono text-[11px] tracking-wider text-accent">
                Quality &amp; Data Engineering
              </p>
              <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                <MapPin className="h-3.5 w-3.5 text-accent-warm" />
                Mumbai, IN
              </p>
            </div>
            <span className="font-mono text-[10px] tracking-widest text-muted">
              {liveMode ? "● VERIFIED // SHRAU-01" : "[ CLICK TO SCAN ]"}
            </span>
          </div>

          <dl className="space-y-2 border-t border-border-subtle pt-3 font-mono text-[11px]">
            {SPECS.map((spec) => (
              <div
                key={spec.label}
                className="flex items-baseline justify-between gap-3"
              >
                <dt className="text-muted">{spec.label}</dt>
                <dd className="text-right text-foreground">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </motion.div>
    </div>
  );
}
