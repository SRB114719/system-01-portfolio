export type MilestoneType = "Education" | "Engineering";

export type ExperienceMilestone = {
  id: string;
  type: MilestoneType;
  title: string;
  organization: string;
  location?: string;
  period: string;
  summary: string;
  highlights: string[];
  technologies?: string[];
  published: boolean;
};

export const experienceMilestones: ExperienceMilestone[] = [
  {
    id: "qe-de-systems-focus",
    type: "Engineering",
    title: "Quality Engineering & Data Systems Focus",
    organization: "Independent Engineering Projects",
    period: "Present",
    summary:
      "Building verification-first software systems that combine automated testing, API contract validation, and structured data workflows.",
    highlights: [
      "Designing CheckoutGuard, a FastAPI + SQLAlchemy checkout and release-readiness verification platform.",
      "Applying Pytest and Playwright patterns to validate both backend state transitions and end-to-end user flows.",
      "Architecting modular, statically verified web interfaces with Next.js and strict TypeScript.",
    ],
    technologies: ["Python", "FastAPI", "SQLAlchemy", "Pytest", "Playwright", "Next.js"],
    published: true,
  },
  {
    id: "qe-assessment-and-automation",
    type: "Engineering",
    title: "Quality Engineering Assessments & Workflow Verification",
    organization: "Applied QA & Test Automation",
    period: "2025 — Present",
    summary:
      "Focused on structured test case design, UI and functional verification, and defect triage across multi-role web applications.",
    highlights: [
      "Built and verified role-based operational workflows (Nurse, Doctor, Admin) in QuarantineCare Ops.",
      "Practiced boundary testing, negative-path validation, and clear release-readiness checklists.",
      "Integrated API validation and browser automation into repeatable local verification loops.",
    ],
    technologies: ["Playwright", "Pytest", "API Testing", "TypeScript", "Next.js"],
    published: true,
  },
  {
    id: "fullstack-and-forensics-builds",
    type: "Engineering",
    title: "Full-Stack & Digital Forensics Engineering Projects",
    organization: "Academic & Applied Systems Builds",
    period: "2024 — 2025",
    summary:
      "Developed practical software across operational web apps, digital forensics tooling, and standards-driven data handling.",
    highlights: [
      "Engineered DZap Forensics for structured digital forensics recovery and NIST SP 800-88 aligned media sanitization workflows.",
      "Strengthened fundamentals in relational schema design, security inspection, and Linux-based tooling.",
    ],
    technologies: ["Python", "Digital Forensics", "NIST SP 800-88", "SQL", "Linux"],
    published: true,
  },
  {
    id: "computer-engineering-degree",
    type: "Education",
    title: "B.E. / B.Tech in Computer Engineering",
    organization: "Undergraduate Engineering Program",
    period: "In Progress",
    summary:
      "Pursuing Computer Engineering with coursework spanning data structures, database management systems, computer networks, operating systems, and software engineering.",
    highlights: [
      "Focused academic and project work on software reliability, database modeling, and systems verification.",
      "Bridging classroom theory with hands-on quality engineering and data engineering builds.",
    ],
    technologies: ["Data Structures", "DBMS", "Operating Systems", "Software Engineering"],
    published: true,
  },
];
