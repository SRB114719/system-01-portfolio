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
      <header className="mb-10 space-y-3 border-b border-[#22332E] pb-8">
        <p className="font-mono text-xs tracking-widest text-[#F5B041]">
          06 {"//"} COMMUNICATION_TERMINAL
        </p>
        <h1 className="font-mono text-3xl font-semibold tracking-tight text-[#E6F0EC] sm:text-4xl">
          Get in Touch
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-[#8FA69E]">
          Open to internships, entry-level roles, and collaborations across
          Quality Engineering, Data Engineering, and reliable software systems.
        </p>
      </header>

      <ContactTerminal />
    </div>
  );
}
