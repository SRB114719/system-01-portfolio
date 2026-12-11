"use client";

import dynamic from "next/dynamic";

function StageLoadingFallback() {
  return (
    <div
      className="h-full w-full bg-background"
      style={{
        backgroundImage:
          "linear-gradient(to right, color-mix(in srgb, var(--accent-primary) 7%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--accent-primary) 7%, transparent) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    />
  );
}

const WireframeWorld = dynamic(
  () => import("@/components/3d/WireframeWorld"),
  {
    ssr: false,
    loading: () => <StageLoadingFallback />,
  }
);

export function HeroCanvasWrapper() {
  return (
    <div
      id="hero-3d-canvas"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    >
      <WireframeWorld />
    </div>
  );
}
