import type { Metadata } from "next";
import { ContactTerminal } from "@/components/contact/ContactTerminal";

export const metadata: Metadata = {
  title: "Contact — SYSTEM / 01",
  description:
    "Connect with Shrau for Quality Engineering, Data Engineering, and software engineering opportunities.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="mb-10 space-y-3 border-b border-border-subtle pb-8">
        <p className="font-mono text-xs tracking-widest text-accent-warm">
          06 {"//"} COMMUNICATION_TERMINAL
        </p>
        <h1 className="font-pixel text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
          Get in Touch
        </h1>
        <p className="max-w-2xl font-serif text-lg italic text-muted sm:text-xl">
          Open to internships, entry-level roles, and collaborations across
          Quality Engineering, Data Engineering, and reliable software systems.
        </p>
      </header>

      <ContactTerminal />
    </div>
  );
}
