"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId: number | null = null;
    let resizeObserver: ResizeObserver | null = null;

    const destroyLenis = () => {
      if (resizeObserver) {
        resizeObserver.disconnect();
        resizeObserver = null;
      }
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };

    const initLenis = () => {
      destroyLenis();
      if (mediaQuery.matches) return;

      const lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
      });

      lenisRef.current = lenis;

      if (typeof ResizeObserver !== "undefined") {
        resizeObserver = new ResizeObserver(() => {
          lenis.resize();
        });
        resizeObserver.observe(document.body);
      }

      const raf = (time: number) => {
        lenis.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };

      rafId = window.requestAnimationFrame(raf);
    };

    initLenis();
    mediaQuery.addEventListener("change", initLenis);

    return () => {
      mediaQuery.removeEventListener("change", initLenis);
      destroyLenis();
    };
  }, []);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
      lenisRef.current.resize();
    } else {
      window.scrollTo(0, 0);
    }

    const settleTimer = window.setTimeout(() => {
      lenisRef.current?.resize();
    }, 120);

    return () => window.clearTimeout(settleTimer);
  }, [pathname]);

  return <>{children}</>;
}
