"use client";

import { FormEvent, useState } from "react";
import {
  Briefcase,
  Check,
  Copy,
  ExternalLink,
  GitBranch,
  Mail,
  Send,
} from "lucide-react";

const CONTACT_EMAIL = "shrau@system-01.dev";
const GITHUB_URL = "https://github.com/SRB114719";

export function ContactTerminal() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setStatusMessage(null);

    const trimmedName = name.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError("Please fill in your name, email address, and message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    const mailSubject =
      trimmedSubject || `SYSTEM / 01 Inquiry from ${trimmedName}`;
    const mailBody = `From: ${trimmedName} (${trimmedEmail})\n\n${trimmedMessage}`;
    const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(mailBody)}`;

    setStatusMessage(
      "Message validated — opening your default mail client via mailto handoff."
    );
    window.location.href = mailtoHref;
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Direct Channels */}
      <div className="space-y-4 lg:col-span-5">
        <div className="rounded-lg border border-[#22332E] bg-[#111917] p-6">
          <p className="mb-4 font-mono text-xs tracking-widest text-[#F5B041]">
            DIRECT_CHANNELS
          </p>

          <div className="space-y-3">
            {/* GitHub */}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-md border border-[#22332E] bg-[#0B0F0E] p-4 transition-colors hover:border-[#7FE3B3]/60 hover:bg-[#16221F]"
            >
              <div className="flex items-center gap-3">
                <div className="rounded border border-[#22332E] bg-[#111917] p-2 text-[#7FE3B3]">
                  <GitBranch className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-xs font-semibold text-[#E6F0EC] group-hover:text-[#7FE3B3]">
                    GitHub
                  </p>
                  <p className="font-mono text-[11px] text-[#8FA69E]">
                    github.com/SRB114719
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-[#8FA69E] group-hover:text-[#7FE3B3]" />
            </a>

            {/* LinkedIn Placeholder Slot */}
            <div className="flex items-center justify-between rounded-md border border-dashed border-[#22332E] bg-[#0B0F0E]/70 p-4">
              <div className="flex items-center gap-3">
                <div className="rounded border border-[#22332E] bg-[#111917] p-2 text-[#F5B041]">
                  <Briefcase className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-xs font-semibold text-[#E6F0EC]">
                    LinkedIn
                  </p>
                  <p className="font-mono text-[11px] text-[#8FA69E]">
                    [ PROFILE URL READY TO UPDATE ]
                  </p>
                </div>
              </div>
              <span className="rounded border border-[#F5B041]/40 bg-[#F5B041]/10 px-2 py-0.5 font-mono text-[10px] text-[#F5B041]">
                STANDBY
              </span>
            </div>

            {/* Email One-Click Copy */}
            <div className="flex items-center justify-between gap-3 rounded-md border border-[#22332E] bg-[#0B0F0E] p-4">
              <div className="flex min-w-0 items-center gap-3">
                <div className="rounded border border-[#22332E] bg-[#111917] p-2 text-[#7FE3B3]">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-xs font-semibold text-[#E6F0EC]">
                    Email
                  </p>
                  <p className="truncate font-mono text-[11px] text-[#8FA69E]">
                    {CONTACT_EMAIL}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex shrink-0 items-center gap-1.5 rounded border border-[#22332E] bg-[#16221F] px-3 py-1.5 font-mono text-[11px] text-[#7FE3B3] transition-colors hover:border-[#7FE3B3]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Message Composer */}
      <div className="lg:col-span-7">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-lg border border-[#22332E] bg-[#111917] p-6"
        >
          <div className="mb-5 flex items-center justify-between border-b border-[#22332E] pb-3">
            <span className="font-mono text-xs tracking-widest text-[#7FE3B3]">
              QUICK_DISPATCH {"//"} MAILTO_HANDOFF
            </span>
            <span className="font-mono text-[10px] text-[#8FA69E]">
              NO BACKEND SECRETS
            </span>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs text-[#8FA69E]"
                >
                  NAME *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-md border border-[#22332E] bg-[#0B0F0E] px-3.5 py-2.5 text-sm text-[#E6F0EC] placeholder-[#8FA69E]/50 focus:border-[#7FE3B3] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-xs text-[#8FA69E]"
                >
                  EMAIL *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full rounded-md border border-[#22332E] bg-[#0B0F0E] px-3.5 py-2.5 text-sm text-[#E6F0EC] placeholder-[#8FA69E]/50 focus:border-[#7FE3B3] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block font-mono text-xs text-[#8FA69E]"
              >
                SUBJECT
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Quality Engineering / Data Engineering inquiry"
                className="w-full rounded-md border border-[#22332E] bg-[#0B0F0E] px-3.5 py-2.5 text-sm text-[#E6F0EC] placeholder-[#8FA69E]/50 focus:border-[#7FE3B3] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-xs text-[#8FA69E]"
              >
                MESSAGE *
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a brief note..."
                className="w-full resize-y rounded-md border border-[#22332E] bg-[#0B0F0E] px-3.5 py-2.5 text-sm text-[#E6F0EC] placeholder-[#8FA69E]/50 focus:border-[#7FE3B3] focus:outline-none"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded border border-[#F5B041]/40 bg-[#F5B041]/10 px-3 py-2 font-mono text-xs text-[#F5B041]"
              >
                [ERROR] {error}
              </p>
            )}

            {statusMessage && (
              <p
                role="status"
                className="rounded border border-[#7FE3B3]/40 bg-[#7FE3B3]/10 px-3 py-2 font-mono text-xs text-[#7FE3B3]"
              >
                [OK] {statusMessage}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-md border border-[#7FE3B3] bg-[#7FE3B3]/15 px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#7FE3B3] transition-colors hover:bg-[#7FE3B3]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FE3B3]"
            >
              <Send className="h-3.5 w-3.5" />
              Open in Mail Client
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
