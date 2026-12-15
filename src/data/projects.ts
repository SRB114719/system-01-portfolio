export type ProjectCategory =
  | "Quality Engineering"
  | "Data Engineering"
  | "Other";

export type ProjectDomain = "QA & BACKEND" | "FORENSICS" | "FULL STACK";

export type ProjectStatus = "In Progress" | "Completed";

export type ProjectMetric = {
  label: string;
  value: string;
};

export type InteractiveStage = {
  id: string;
  code: string;
  label: string;
  summary: string;
  telemetry: string[];
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  category: ProjectCategory;
  domain: ProjectDomain;
  year: string;
  role: string;
  thesis: string;
  tagline?: string;
  description: string;
  technologies: string[];
  status: ProjectStatus;
  featured: boolean;
  published: boolean;
  github?: string;
  image?: string;
  metrics: ProjectMetric[];
  interactiveStages: InteractiveStage[];
  problem?: string;
  objectives?: string[];
  architecture?: string;
  challenges?: string[];
  results?: string[];
};

export const projects: Project[] = [
  {
    slug: "checkoutguard",
    index: "01",
    title: "CheckoutGuard",
    category: "Quality Engineering",
    domain: "QA & BACKEND",
    year: "2026",
    role: "QA & Backend Engineer",
    thesis:
      "Deterministic checkout verification combining typed FastAPI contracts with automated Pytest and Playwright release gates.",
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
    metrics: [
      { label: "VERIFICATION", value: "PYTEST + PLAYWRIGHT" },
      { label: "CONTRACTS", value: "FASTAPI + SQLALCHEMY" },
      { label: "STATUS", value: "ACTIVE BUILD" },
    ],
    interactiveStages: [
      {
        id: "ingest",
        code: "01",
        label: "CART INGEST",
        summary:
          "Validates cart payloads, SKU inventory bounds, and pricing invariants via typed Pydantic schemas.",
        telemetry: [
          "[INGEST] POST /api/v1/checkout/session -> schema_valid=true",
          "[MODEL]  SQLAlchemy transaction isolated (cart_items=3, stock_lock=OK)",
          "[CHECK]  Negative-path guard: coupon_expired -> HTTP 422 rejected cleanly",
        ],
      },
      {
        id: "api",
        code: "02",
        label: "API CONTRACT",
        summary:
          "Exercises state transitions, idempotent totals, and error envelopes against deterministic database fixtures.",
        telemetry: [
          "[PYTEST] fixtures/db_session.py -> clean rollback state initialized",
          "[ASSERT] order_total == subtotal - discount + tax (decimal exact)",
          "[ASSERT] duplicate_idempotency_key -> single order record enforced",
        ],
      },
      {
        id: "e2e",
        code: "03",
        label: "E2E FLOW",
        summary:
          "Runs headless Playwright checkout journeys across cart mutation, validation states, and confirmation views.",
        telemetry: [
          "[PW]     browser=chromium viewport=1280x720 -> /checkout mounted",
          "[PW]     assert_visible('[data-testid=order-summary]') -> PASS",
          "[PW]     invalid_card_input -> inline error rendered, submit blocked",
        ],
      },
      {
        id: "gate",
        code: "04",
        label: "RELEASE GATE",
        summary:
          "Aggregates API contract checks and UI flow assertions into a repeatable go/no-go release signal.",
        telemetry: [
          "[GATE]   api_suite=GREEN · ui_smoke=GREEN · schema_drift=NONE",
          "[AUDIT]  deterministic_seed=enabled · flaky_retries=0",
          "[SIGNAL] RELEASE_READINESS -> NOMINAL",
        ],
      },
    ],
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
    slug: "dzap-forensics",
    index: "02",
    title: "DZap Forensics",
    category: "Other",
    domain: "FORENSICS",
    year: "2025",
    role: "Systems & Forensics Engineer",
    thesis:
      "Unified digital forensics artifact inspection and NIST SP 800-88 aligned media sanitization with strict safety isolation.",
    tagline:
      "Digital forensics recovery and NIST SP 800-88 media sanitization suite.",
    description:
      "Integrated digital forensics recovery and media sanitization platform aligned with NIST SP 800-88 guidance.",
    technologies: ["Python", "Digital Forensics", "NIST SP 800-88"],
    status: "Completed",
    featured: true,
    published: true,
    metrics: [
      { label: "STANDARD", value: "NIST SP 800-88" },
      { label: "RUNTIME", value: "PYTHON CORE" },
      { label: "MODE", value: "ISOLATED STAGES" },
    ],
    interactiveStages: [
      {
        id: "mount",
        code: "01",
        label: "READ-ONLY SCAN",
        summary:
          "Inspects target media metadata and directory structures in a strictly non-destructive read-only pass.",
        telemetry: [
          "[MOUNT]  read_only_guard=ACTIVE · write_locks=ENGAGED",
          "[SCAN]   enumerating partition headers & recoverable file signatures",
          "[LOG]    baseline integrity hash recorded prior to analysis",
        ],
      },
      {
        id: "recover",
        code: "02",
        label: "ARTIFACT EXTRACT",
        summary:
          "Carves recoverable artifacts into an isolated staging output without mutating the source volume.",
        telemetry: [
          "[CARVE]  staging_dir=/audit/export · source_mutation=0_BYTES",
          "[CHECK]  artifact manifest generated with SHA-256 digests",
          "[STATUS] recovery_stage=COMPLETE",
        ],
      },
      {
        id: "wipe",
        code: "03",
        label: "NIST SANITIZE",
        summary:
          "Executes explicit, confirmation-gated Clear/Purge routines aligned with NIST SP 800-88 guidelines.",
        telemetry: [
          "[GATE]   explicit_operator_confirmation=VERIFIED",
          "[WIPE]   applying NIST SP 800-88 Clear/Purge overwrite pass",
          "[AUDIT]  sanitization certificate & verification log written",
        ],
      },
    ],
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
    slug: "quarantinecare-ops",
    index: "03",
    title: "QuarantineCare Ops",
    category: "Other",
    domain: "FULL STACK",
    year: "2025",
    role: "Full-Stack Engineer",
    thesis:
      "Role-scoped clinical triage operations separating Nurse, Doctor, and Admin responsibilities with predictable TypeScript contracts.",
    tagline:
      "Multi-role clinical triage workflow for Nurse, Doctor, and Admin teams.",
    description:
      "Role-based clinical triage and quarantine operations application supporting distinct Nurse, Doctor, and Admin workflows.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    status: "Completed",
    featured: true,
    published: true,
    github: "https://github.com/SRB114719/factwise-quarantine-app",
    metrics: [
      { label: "WORKFLOWS", value: "NURSE / DOCTOR / ADMIN" },
      { label: "STACK", value: "NEXT.JS + TS" },
      { label: "DEPLOY", value: "VERCEL LIVE" },
    ],
    interactiveStages: [
      {
        id: "nurse",
        code: "01",
        label: "NURSE INTAKE",
        summary:
          "Captures structured patient intake, daily temperature/vitals logs, and quarantine room assignments.",
        telemetry: [
          "[ROLE]   scope=NURSE · permissions=[intake, vitals_write]",
          "[QUEUE]  patient_record created -> status=UNDER_OBSERVATION",
          "[UI]     responsive triage table updated with typed state",
        ],
      },
      {
        id: "doctor",
        code: "02",
        label: "DOCTOR REVIEW",
        summary:
          "Surfaces prioritized clinical queues for doctor assessment, status escalation, or discharge clearance.",
        telemetry: [
          "[ROLE]   scope=DOCTOR · permissions=[clinical_review, clearance]",
          "[STATE]  vitals_history inspected -> transition=CLEARED_FOR_DISCHARGE",
          "[CHECK]  role guard prevents unauthorized admin mutations",
        ],
      },
      {
        id: "admin",
        code: "03",
        label: "ADMIN OPS",
        summary:
          "Provides facility-wide occupancy oversight, role coordination, and finalized discharge audit trails.",
        telemetry: [
          "[ROLE]   scope=ADMIN · permissions=[occupancy, audit_overview]",
          "[SYNC]   ward capacity counters reconciled across active beds",
          "[DEPLOY] production build verified on Vercel edge network",
        ],
      },
    ],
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
    slug: "placeholder-system-module",
    index: "04",
    title: "Placeholder System Module",
    category: "Data Engineering",
    domain: "QA & BACKEND",
    year: "2026",
    role: "Data Engineer",
    thesis: "Draft module placeholder verifying unpublished filtering.",
    description:
      "Unpublished placeholder entry verifying that draft modules remain hidden from public listings.",
    technologies: ["Python", "SQL"],
    status: "In Progress",
    featured: false,
    published: false,
    metrics: [{ label: "STATE", value: "DRAFT" }],
    interactiveStages: [],
    problem: "Draft module placeholder.",
    objectives: ["Verify unpublished filtering across public routes."],
    architecture: "Draft architecture.",
    challenges: ["Draft challenge."],
    results: ["Draft result."],
  },
];
