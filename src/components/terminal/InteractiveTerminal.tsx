"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Terminal as TerminalIcon } from "lucide-react";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";

type OutputLine = {
  id: number;
  type: "input" | "output" | "accent" | "error";
  text: string;
};

const QUICK_COMMANDS = [
  "help",
  "whoami",
  "neofetch",
  "skills",
  "projects",
  "status",
  "cd projects",
  "clear",
] as const;

const ROUTE_SHORTCUTS: Record<string, string> = {
  "cd projects": "/projects",
  "cd about": "/about",
  "cd skills": "/skills",
  "cd resume": "/resume",
  "cd contact": "/contact",
};

const INITIAL_LINES: OutputLine[] = [
  {
    id: 1,
    type: "accent",
    text: "SYSTEM / 01 interactive shell ready. Type 'help' or click a command below.",
  },
];

export function InteractiveTerminal() {
  const router = useRouter();
  const [lines, setLines] = useState<OutputLine[]>(INITIAL_LINES);
  const [input, setInput] = useState("");
  const nextIdRef = useRef(2);
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines]);

  const runCommand = (rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    const normalized = trimmed.toLowerCase().replace(/\s+/g, " ");

    if (normalized === "clear") {
      setLines([]);
      setInput("");
      return;
    }

    const appended: OutputLine[] = [
      {
        id: nextIdRef.current++,
        type: "input",
        text: `shrau@system-01:~$ ${trimmed}`,
      },
    ];

    const pushLine = (type: OutputLine["type"], text: string) => {
      appended.push({ id: nextIdRef.current++, type, text });
    };

    if (normalized === "help") {
      pushLine("accent", "Available read-only commands:");
      pushLine("output", "  help        List available commands");
      pushLine("output", "  whoami      Display engineer profile");
      pushLine("output", "  skills      List core engineering domains");
      pushLine("output", "  projects    Show published project modules");
      pushLine("output", "  status      Check SYSTEM / 01 diagnostics");
      pushLine("output", "  neofetch    Display workstation system info");
      pushLine(
        "output",
        "  cd <route>  Navigate (projects | about | skills | resume | contact)"
      );
      pushLine("output", "  clear       Clear terminal output");
    } else if (normalized === "whoami") {
      pushLine("accent", "Shrau — Computer Engineering Student");
      pushLine("output", "Focus: Quality Engineering | Data Engineering");
      pushLine(
        "output",
        "Mission: Turning ideas into reliable, scalable and well-tested solutions."
      );
    } else if (normalized === "skills") {
      pushLine("accent", "Registered Skill Domains:");
      for (const group of skillGroups) {
        const count =
          group.skills.length > 0
            ? `${group.skills.length} listed`
            : "ready to populate";
        pushLine("output", `  • ${group.category} (${count})`);
      }
      pushLine("output", "Run 'cd skills' to open the full skills matrix.");
    } else if (normalized === "projects") {
      const published = projects.filter((project) => project.published);
      if (published.length === 0) {
        pushLine(
          "accent",
          "[ STANDBY ] 0 published modules currently live in archive."
        );
        pushLine("output", "Run 'cd projects' to view the project archive.");
      } else {
        pushLine("accent", `Published Modules (${published.length}):`);
        for (const project of published) {
          pushLine("output", `  • ${project.title} [${project.category}]`);
        }
      }
    } else if (normalized === "status") {
      const publishedCount = projects.filter((p) => p.published).length;
      pushLine("accent", "SYSTEM / 01 // DIAGNOSTICS");
      pushLine("output", "  STATE:   ONLINE (NOMINAL)");
      pushLine("output", `  MODULES: ${publishedCount} published`);
      pushLine("output", `  DOMAINS: ${skillGroups.length} registered`);
      pushLine("output", "  STACK:   Next.js · TypeScript · Tailwind CSS");
    } else if (normalized === "neofetch") {
      const publishedCount = projects.filter((p) => p.published).length;
      pushLine("accent", "shrau@system-01");
      pushLine("output", "-------------------------");
      pushLine("output", "OS:       SYSTEM / 01 (Web Workstation)");
      pushLine("output", "Role:     Computer Engineering Student");
      pushLine("output", "Focus:    Quality Engineering | Data Engineering");
      pushLine(
        "output",
        `Modules:  ${publishedCount} published · ${skillGroups.length} skill domains`
      );
      pushLine("output", "UI:       Next.js 16 · Tailwind v4 · Three.js");
      pushLine("output", "Themes:   Terminal (#090D0C) | Paper Studio (#F2F1ED)");
    } else if (normalized === "uname -a" || normalized === "uname") {
      pushLine(
        "output",
        "SYSTEM-01 16.5.1-next #1 SMP PREEMPT_DYNAMIC x86_64 Quality-Data-Workstation"
      );
    } else if (normalized === "sudo" || normalized.startsWith("sudo ")) {
      pushLine(
        "error",
        "[ACCESS DENIED] Read-only workstation shell. Nice try — incident logged to /dev/null."
      );
    } else if (normalized === "coffee") {
      pushLine("accent", "☕ BREWING...");
      pushLine(
        "output",
        "HTTP 418 I'm a teapot — but test suites still run green on espresso."
      );
    } else if (normalized in ROUTE_SHORTCUTS) {
      const target = ROUTE_SHORTCUTS[normalized];
      pushLine("accent", `Navigating to ${target} ...`);
      setLines((prev) => [...prev, ...appended]);
      setInput("");
      router.push(target);
      return;
    } else {
      pushLine(
        "error",
        `command not found: ${trimmed}. Type 'help' for available commands.`
      );
    }

    setLines((prev) => [...prev, ...appended]);
    setInput("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runCommand(input);
  };

  return (
    <div className="flex w-full flex-col overflow-hidden border border-[#263531] bg-[#141918] text-[#E6F0EC] shadow-xl">
      {/* High-Contrast Dark Slate Window Header */}
      <div className="flex items-center justify-between border-b border-[#263531] bg-[#1B2321] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#31443F]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#A7F3D0]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#7FE3B3]/85" />
        </div>
        <div className="flex items-center gap-1.5 font-mono text-xs text-[#9CB2AA]">
          <TerminalIcon className="h-3.5 w-3.5 text-[#7FE3B3]" />
          <span>shrau@system-01:~</span>
        </div>
        <span className="font-mono text-[10px] tracking-widest text-[#7FE3B3]">
          READ-ONLY
        </span>
      </div>

      {/* Output Area */}
      <div
        ref={outputRef}
        aria-live="polite"
        className="h-56 overflow-y-auto px-4 py-3 font-mono text-xs leading-relaxed sm:h-60"
      >
        {lines.map((line) => (
          <div
            key={line.id}
            className={`break-words whitespace-pre-wrap ${
              line.type === "input"
                ? "mt-2 text-[#E6F0EC] first:mt-0"
                : line.type === "accent"
                  ? "text-[#7FE3B3]"
                  : line.type === "error"
                    ? "text-[#A7F3D0]"
                    : "text-[#9CB2AA]"
            }`}
          >
            {line.text}
          </div>
        ))}
      </div>

      {/* Input Prompt */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-[#263531] bg-[#0F1413] px-4 py-2.5 font-mono text-xs"
      >
        <label htmlFor="terminal-command-input" className="sr-only">
          Terminal command
        </label>
        <span className="shrink-0 text-[#7FE3B3]">shrau@system-01:~$</span>
        <input
          id="terminal-command-input"
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="type 'help'..."
          autoComplete="off"
          spellCheck={false}
          className="min-w-0 flex-1 bg-transparent text-[#E6F0EC] placeholder-[#9CB2AA]/55 focus:outline-none"
        />
      </form>

      {/* Quick Command Chips */}
      <div className="flex flex-wrap items-center gap-1.5 border-t border-[#263531] bg-[#141918] px-4 py-2.5">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runCommand(cmd)}
            className="border border-[#263531] bg-[#1B2321] px-2 py-1 font-mono text-[11px] text-[#9CB2AA] transition-colors hover:border-[#7FE3B3]/70 hover:text-[#7FE3B3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FE3B3]"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
