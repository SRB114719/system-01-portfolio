"use client";

import { useEffect, useRef } from "react";

const GLYPHS = ["0", "+", "x", ":", ".", "v"] as const;
const CELL_SIZE = 30;
const TARGET_FPS = 30;
const FRAME_INTERVAL = 1000 / TARGET_FPS;
const MOBILE_BREAKPOINT = 768;

function resolveAccentColor(): string {
  if (typeof window === "undefined") return "#7FE3B3";
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue("--accent-primary")
    .trim();
  return value || "#7FE3B3";
}

export function AsciiMatrixBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let accentColor = resolveAccentColor();
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let rafId: number | null = null;
    let lastFrameTime = 0;

    const pointer = { x: -9999, y: -9999, active: false };

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const shouldAnimate = () =>
      !mediaQuery.matches && window.innerWidth >= MOBILE_BREAKPOINT;

    const resize = () => {
      const parent = canvas.parentElement;
      const rect = parent
        ? parent.getBoundingClientRect()
        : { width: window.innerWidth, height: window.innerHeight };

      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / CELL_SIZE) + 1;
      rows = Math.ceil(height / CELL_SIZE) + 1;
    };

    const drawFrame = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = '12px "JetBrains Mono", ui-monospace, monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = accentColor;

      const radius = 150;
      const radiusSq = radius * radius;

      for (let r = 0; r < rows; r++) {
        const y = r * CELL_SIZE + CELL_SIZE * 0.5;
        for (let c = 0; c < cols; c++) {
          const x = c * CELL_SIZE + CELL_SIZE * 0.5;

          const wave = Math.sin(c * 0.35 + timeSec * 0.9) * Math.cos(r * 0.35 - timeSec * 0.65);
          let alpha = 0.09 + (wave + 1) * 0.045;
          let glyphIndex = Math.abs(Math.floor((c * 3 + r * 5 + Math.floor(timeSec * 0.7)) % GLYPHS.length));

          if (pointer.active) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < radiusSq) {
              const proximity = 1 - Math.sqrt(distSq) / radius;
              alpha = Math.min(0.58, alpha + proximity * 0.42);
              if (proximity > 0.45) {
                glyphIndex = (c + r) % 3; // '0', '+', 'x' near cursor
              }
            }
          }

          ctx.globalAlpha = alpha;
          ctx.fillText(GLYPHS[glyphIndex], x, y);
        }
      }

      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      if (now - lastFrameTime >= FRAME_INTERVAL) {
        lastFrameTime = now;
        drawFrame(now * 0.001);
      }
      rafId = window.requestAnimationFrame(loop);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const syncMode = () => {
      resize();
      stopLoop();
      if (shouldAnimate()) {
        lastFrameTime = 0;
        rafId = window.requestAnimationFrame(loop);
      } else {
        drawFrame(0);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active =
        pointer.x >= -120 &&
        pointer.x <= rect.width + 120 &&
        pointer.y >= -120 &&
        pointer.y <= rect.height + 120;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const themeObserver = new MutationObserver(() => {
      accentColor = resolveAccentColor();
      if (!shouldAnimate()) {
        drawFrame(0);
      }
    });

    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    window.addEventListener("resize", syncMode, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    mediaQuery.addEventListener("change", syncMode);

    syncMode();

    return () => {
      stopLoop();
      themeObserver.disconnect();
      window.removeEventListener("resize", syncMode);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      mediaQuery.removeEventListener("change", syncMode);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none h-full w-full"
    />
  );
}
