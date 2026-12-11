import Link from "next/link";
import { AlertTriangle, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-1 flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <div className="w-full border border-border-subtle bg-surface p-8 sm:p-10">
        <div className="mx-auto mb-5 inline-flex border border-accent-warm/40 bg-accent-warm/10 p-3 text-accent-warm">
          <AlertTriangle className="h-6 w-6" />
        </div>

        <p className="font-mono text-xs font-semibold tracking-widest text-accent-warm">
          404 {"//"} MODULE_NOT_FOUND
        </p>

        <h1 className="mt-2 font-pixel text-2xl font-bold text-foreground sm:text-4xl">
          Requested Route Offline
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
          The requested path does not exist or corresponds to an unpublished
          system module. Return to the main workstation to continue exploring.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 border border-accent bg-accent/15 px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-accent transition-colors hover:bg-accent/25"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to SYSTEM / 01
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 border border-border-subtle bg-background px-5 py-2.5 font-mono text-xs font-medium tracking-wider text-foreground transition-colors hover:border-accent/60 hover:text-accent"
          >
            View Archive
          </Link>
        </div>
      </div>
    </div>
  );
}
