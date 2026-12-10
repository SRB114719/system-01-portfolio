"use client";

import dynamic from "next/dynamic";

function HeroGridFallback() {
  return (
    <div
      className="h-full w-full"
      style={{
        backgroundColor: "#0B0F0E",
        backgroundImage:
          "radial-gradient(ellipse 75% 60% at 50% 40%, rgba(127, 227, 179, 0.12), rgba(22, 34, 31, 0.35) 45%, rgba(11, 15, 14, 0.98) 80%), linear-gradient(to right, rgba(127, 227, 179, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(127, 227, 179, 0.06) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 40px 40px, 40px 40px",
      }}
    />
  );
}

const WireframeWorld = dynamic(
  () => import("@/components/3d/WireframeWorld"),
  {
    ssr: false,
    loading: () => <HeroGridFallback />,
  }
);

export function HeroCanvasWrapper() {
  return <WireframeWorld />;
}
