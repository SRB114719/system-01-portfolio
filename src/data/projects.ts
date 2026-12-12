export type ProjectCategory =
  | "Quality Engineering"
  | "Data Engineering"
  | "Other";

export type ProjectStatus = "In Progress" | "Completed";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  tagline?: string;
  description: string;
  technologies: string[];
  status: ProjectStatus;
  featured: boolean;
  published: boolean;
  github?: string;
  image?: string;
  problem?: string;
  objectives?: string[];
  architecture?: string;
  challenges?: string[];
  results?: string[];
};

export const projects: Project[] = [
  {
    slug: "quarantinecare-ops",
    title: "QuarantineCare Ops",
    category: "Other",
    tagline: "Multi-role clinical triage workflow for Nurse, Doctor, and Admin teams.",
    description:
      "Role-based clinical triage and quarantine operations application supporting distinct Nurse, Doctor, and Admin workflows.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    status: "Completed",
    featured: true,
    published: true,
    github: "https://github.com/SRB114719/factwise-quarantine-app",
    problem:
      "Quarantine and triage teams coordinate intake, daily health monitoring, clinical reviews, and discharge approvals across multiple staff roles. Without clear role boundaries and structured status tracking, handoffs become error-prone and difficult to audit.",
    objectives: [
      "Separate operational responsibilities cleanly across Nurse, Doctor, and Admin views.",
      "Provide structured patient intake, vitals tracking, and status transitions with minimal UI friction.",
      "Ensure responsive usability and predictable TypeScript data contracts across all operational screens.",
    ],
    architecture:
      "Built with Next.js App Router and strict TypeScript using modular role-scoped views and centralized state/domain models. Tailwind CSS powers a clean, scannable clinical dashboard layout deployed on Vercel.",
    challenges: [
      "Modeling role-specific permissions and state transitions without duplicating UI logic across Nurse, Doctor, and Admin workflows.",
      "Keeping patient status updates and triage queues clear and legible on smaller viewports.",
    ],
    results: [
      "Delivered a complete, deployed multi-role triage operations workflow covering intake through clinical review and administration.",
      "Established clean, typed component boundaries suitable for straightforward functional and UI regression testing.",
    ],
  },
  {
    slug: "dzap-forensics",
    title: "DZap Forensics",
    category: "Other",
    tagline: "Digital forensics recovery and NIST SP 800-88 media sanitization suite.",
    description:
      "Integrated digital forensics recovery and media sanitization platform aligned with NIST SP 800-88 guidance.",
    technologies: ["Python", "Digital Forensics", "NIST SP 800-88"],
    status: "Completed",
    featured: true,
    published: true,
    problem:
      "Organizations handling sensitive storage media often treat forensic artifact recovery and secure data sanitization as disconnected manual tasks, increasing the risk of incomplete erasure or inconsistent documentation.",
    objectives: [
      "Combine structured forensic inspection/recovery steps with standards-aligned sanitization workflows.",
      "Align media sanitization procedures with NIST SP 800-88 Clear and Purge principles.",
      "Produce clear operational logs to support verification and auditability.",
    ],
    architecture:
      "Python-driven modular workflow separating read-only forensic analysis stages from explicit, confirmation-gated sanitization routines, with structured logging for each operation.",
    challenges: [
      "Designing strict safety boundaries so recovery/inspection modules remain isolated from destructive sanitization actions.",
      "Translating NIST SP 800-88 sanitization guidelines into clear, repeatable software steps.",
    ],
    results: [
      "Built a unified Python platform demonstrating both structured artifact recovery concepts and standards-aligned media sanitization.",
      "Reinforced defensive engineering practices around data integrity, verification logs, and safe operational guardrails.",
    ],
  },
  {
    slug: "checkoutguard",
    title: "CheckoutGuard",
    category: "Quality Engineering",
    tagline: "Automated checkout verification and release-readiness QA platform.",
    description:
      "E-commerce checkout and release-readiness verification platform combining typed backend APIs with automated Pytest and Playwright validation.",
    technologies: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "Pytest",
      "Playwright",
    ],
    status: "In Progress",
    featured: true,
    published: true,
    problem:
      "Checkout flows are high-risk surfaces where subtle pricing, inventory, validation, or state-transition regressions directly break revenue and user trust. Ad-hoc manual checks rarely catch edge cases reliably before a release.",
    objectives: [
      "Build a realistic, testable checkout backend with FastAPI and SQLAlchemy relational models.",
      "Design layered verification covering API contracts, database state integrity, and end-to-end checkout journeys.",
      "Establish repeatable release-readiness checks using Pytest and Playwright.",
    ],
    architecture:
      "FastAPI service backed by SQLAlchemy models for cart, pricing, and order state transitions, paired with a dedicated QA harness running Pytest API/integration checks and Playwright browser flows.",
    challenges: [
      "Designing deterministic test fixtures and isolated database state so automated suites remain reliable and non-flaky.",
      "Covering both happy-path checkout flows and negative edge cases such as invalid coupons, stock limits, and malformed payloads.",
    ],
    results: [
      "Actively developing the core API models and layered Pytest/Playwright verification suite as a flagship Quality Engineering reference system.",
    ],
  },
  {
    slug: "placeholder-system-module",
    title: "Placeholder System Module",
    category: "Data Engineering",
    description:
      "Unpublished placeholder entry verifying that draft modules remain hidden from public listings.",
    technologies: ["Python", "SQL"],
    status: "In Progress",
    featured: false,
    published: false,
    problem: "Draft module placeholder.",
    objectives: ["Verify unpublished filtering across public routes."],
    architecture: "Draft architecture.",
    challenges: ["Draft challenge."],
    results: ["Draft result."],
  },
];
