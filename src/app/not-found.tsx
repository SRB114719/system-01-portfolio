import Link from "next/link";
import { AlertTriangle, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-1 flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <div className="w-full rounded-lg border border-[#22332E] bg-[#111917] p-8 sm:p-10">
        <div className="mx-auto mb-5 inline-flex rounded-md border border-[#F5B041]/40 bg-[#F5B041]/10 p-3 text-[#F5B041]">
          <AlertTriangle className="h-6 w-6" />
        </div>

        <p className="font-mono text-xs font-semibold tracking-widest text-[#F5B041]">
          404 {"//"} MODULE_NOT_FOUND
        </p>

        <h1 className="mt-2 font-mono text-2xl font-semibold text-[#E6F0EC] sm:text-3xl">
          Requested Route Offline
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#8FA69E]">
          The requested path does not exist or corresponds to an unpublished
          system module. Return to the main workstation to continue exploring.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md border border-[#7FE3B3] bg-[#7FE3B3]/15 px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#7FE3B3] transition-colors hover:bg-[#7FE3B3]/25"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to SYSTEM / 01
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-md border border-[#22332E] bg-[#0B0F0E] px-5 py-2.5 font-mono text-xs font-medium tracking-wider text-[#E6F0EC] transition-colors hover:border-[#7FE3B3]/60 hover:text-[#7FE3B3]"
          >
            View Archive
          </Link>
        </div>
      </div>
    </div>
  );
}
