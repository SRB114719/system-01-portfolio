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
        <div className="border border-border-subtle bg-surface p-6">
          <p className="mb-4 font-mono text-xs tracking-widest text-accent-warm">
            DIRECT_CHANNELS
          </p>

          <div className="space-y-3">
            {/* GitHub */}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between border border-border-subtle bg-background p-4 transition-colors hover:border-accent/60 hover:bg-elevated"
            >
              <div className="flex items-center gap-3">
                <div className="border border-border-subtle bg-surface p-2 text-accent">
                  <GitBranch className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-xs font-semibold text-foreground group-hover:text-accent">
                    GitHub
                  </p>
                  <p className="font-mono text-[11px] text-muted">
                    github.com/SRB114719
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-muted group-hover:text-accent" />
            </a>

            {/* LinkedIn Placeholder Slot */}
            <div className="flex items-center justify-between border border-dashed border-border-subtle bg-background/70 p-4">
              <div className="flex items-center gap-3">
                <div className="border border-border-subtle bg-surface p-2 text-accent-warm">
                  <Briefcase className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-xs font-semibold text-foreground">
                    LinkedIn
                  </p>
                  <p className="font-mono text-[11px] text-muted">
                    [ PROFILE URL READY TO UPDATE ]
                  </p>
                </div>
              </div>
              <span className="border border-accent-warm/40 bg-accent-warm/10 px-2 py-0.5 font-mono text-[10px] text-accent-warm">
                STANDBY
              </span>
            </div>

            {/* Email One-Click Copy */}
            <div className="flex items-center justify-between gap-3 border border-border-subtle bg-background p-4">
              <div className="flex min-w-0 items-center gap-3">
                <div className="border border-border-subtle bg-surface p-2 text-accent">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-xs font-semibold text-foreground">
                    Email
                  </p>
                  <p className="truncate font-mono text-[11px] text-muted">
                    {CONTACT_EMAIL}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex shrink-0 items-center gap-1.5 border border-border-subtle bg-elevated px-3 py-1.5 font-mono text-[11px] text-accent transition-colors hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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
          className="border border-border-subtle bg-surface p-6"
        >
          <div className="mb-5 flex items-center justify-between border-b border-border-subtle pb-3">
            <span className="font-mono text-xs tracking-widest text-accent">
              QUICK_DISPATCH {"//"} MAILTO_HANDOFF
            </span>
            <span className="font-mono text-[10px] text-muted">
              NO BACKEND SECRETS
            </span>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs text-muted"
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
                  className="w-full border border-border-subtle bg-background px-3.5 py-2.5 text-sm text-foreground placeholder-muted/50 focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-xs text-muted"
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
                  className="w-full border border-border-subtle bg-background px-3.5 py-2.5 text-sm text-foreground placeholder-muted/50 focus:border-accent focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block font-mono text-xs text-muted"
              >
                SUBJECT
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Quality Engineering / Data Engineering inquiry"
                className="w-full border border-border-subtle bg-background px-3.5 py-2.5 text-sm text-foreground placeholder-muted/50 focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-xs text-muted"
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
                className="w-full resize-y border border-border-subtle bg-background px-3.5 py-2.5 text-sm text-foreground placeholder-muted/50 focus:border-accent focus:outline-none"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="border border-accent-warm/40 bg-accent-warm/10 px-3 py-2 font-mono text-xs text-accent-warm"
              >
                [ERROR] {error}
              </p>
            )}

            {statusMessage && (
              <p
                role="status"
                className="border border-accent/40 bg-accent/10 px-3 py-2 font-mono text-xs text-accent"
              >
                [OK] {statusMessage}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-2 border border-accent bg-accent/15 px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-accent transition-colors hover:bg-accent/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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
