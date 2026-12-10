"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const BOOT_STORAGE_KEY = "system-01-boot-seen";

const BOOT_LINES = [
  { tag: "[OK]", text: "MOUNTING KERNEL: SYSTEM / 01", accent: "text-[#7FE3B3]" },
  {
    tag: "[OK]",
    text: "LOADING QUALITY & DATA MODULES",
    accent: "text-[#7FE3B3]",
  },
  {
    tag: "[READY]",
    text: "WORKSTATION ONLINE",
    accent: "text-[#F5B041]",
  },
] as const;

export function BootSequence() {
  const [visible, setVisible] = useState(false);
  const [stepCount, setStepCount] = useState(0);

  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem(BOOT_STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
    setVisible(false);
  }, []);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(BOOT_STORAGE_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    if (prefersReducedMotion || alreadySeen) {
      return;
    }

    const startTimer = window.setTimeout(() => {
      setVisible(true);
      setStepCount(1);
    }, 0);

    const step2Timer = window.setTimeout(() => {
      setStepCount(2);
    }, 450);

    const step3Timer = window.setTimeout(() => {
      setStepCount(3);
    }, 950);

    const finishTimer = window.setTimeout(() => {
      dismiss();
    }, 1500);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(step2Timer);
      window.clearTimeout(step3Timer);
      window.clearTimeout(finishTimer);
    };
  }, [dismiss]);

  useEffect(() => {
    if (!visible) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter") {
        event.preventDefault();
        dismiss();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [visible, dismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="System boot sequence"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0F0E] px-4"
        >
          <div className="w-full max-w-xl rounded-lg border border-[#22332E] bg-[#111917] p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between border-b border-[#22332E] pb-3">
              <span className="font-mono text-xs tracking-widest text-[#8FA69E]">
                BOOT // SYSTEM / 01
              </span>
              <button
                type="button"
                onClick={dismiss}
                className="rounded border border-[#7FE3B3]/50 bg-[#16221F] px-3 py-1 font-mono text-xs font-medium tracking-wider text-[#7FE3B3] transition-colors hover:border-[#7FE3B3] hover:bg-[#7FE3B3]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FE3B3]"
              >
                [ SKIP INTRO ]
              </button>
            </div>

            <div className="space-y-2.5 font-mono text-xs sm:text-sm">
              {BOOT_LINES.slice(0, stepCount).map((line) => (
                <div key={line.text} className="flex items-start gap-2.5">
                  <span className={`shrink-0 font-semibold ${line.accent}`}>
                    {line.tag}
                  </span>
                  <span className="text-[#E6F0EC]">{line.text}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#22332E] pt-3 font-mono text-[11px] text-[#8FA69E]">
              <span>Press Enter or Esc to skip</span>
              <span className="text-[#7FE3B3]">
                {Math.min(100, Math.round((stepCount / BOOT_LINES.length) * 100))}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
