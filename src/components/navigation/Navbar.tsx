"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", code: "01", label: "HOME" },
  { href: "/projects", code: "02", label: "PROJECTS" },
  { href: "/skills", code: "03", label: "SKILLS" },
  { href: "/about", code: "04", label: "ABOUT" },
  { href: "/resume", code: "05", label: "RESUME" },
  { href: "/contact", code: "06", label: "CONTACT" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#22332E] bg-[#0B0F0E]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: SYSTEM / 01 Status Badge */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-3 font-mono text-sm tracking-wider text-[#E6F0EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FE3B3]/60 rounded-sm"
        >
          <span className="font-semibold text-[#E6F0EC] transition-colors group-hover:text-[#7FE3B3]">
            SYSTEM / 01
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22332E] bg-[#111917] px-2.5 py-0.5 text-[11px] font-medium tracking-widest text-[#7FE3B3]">
            <span className="relative flex h-2 w-2">
              {!prefersReducedMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7FE3B3] opacity-50" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#7FE3B3]" />
            </span>
            ONLINE
          </span>
        </Link>

        {/* Right: Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-md px-3 py-1.5 font-mono text-xs tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FE3B3]/60 ${
                  active
                    ? "border border-[#22332E] bg-[#16221F] text-[#7FE3B3]"
                    : "border border-transparent text-[#8FA69E] hover:border-[#22332E]/80 hover:bg-[#111917] hover:text-[#E6F0EC]"
                }`}
              >
                <span className={active ? "text-[#F5B041]" : "text-[#8FA69E]/70"}>
                  {item.code}
                </span>{" "}
                <span className="text-[#22332E]">{"//"}</span> {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center justify-center rounded-md border border-[#22332E] bg-[#111917] p-2 text-[#E6F0EC] transition-colors hover:border-[#7FE3B3]/50 hover:text-[#7FE3B3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FE3B3]/60 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, height: "auto" }
            }
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
            className="overflow-hidden border-t border-[#22332E] bg-[#111917] md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between rounded-md px-3 py-2.5 font-mono text-xs tracking-wider transition-colors ${
                      active
                        ? "border border-[#22332E] bg-[#16221F] text-[#7FE3B3]"
                        : "text-[#8FA69E] hover:bg-[#16221F]/60 hover:text-[#E6F0EC]"
                    }`}
                  >
                    <span>
                      <span
                        className={active ? "text-[#F5B041]" : "text-[#8FA69E]/70"}
                      >
                        {item.code}
                      </span>{" "}
                      <span className="text-[#22332E]">{"//"}</span> {item.label}
                    </span>
                    {active && (
                      <span className="text-[10px] text-[#7FE3B3]">ACTIVE</span>
                    )}
                  </Link>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
