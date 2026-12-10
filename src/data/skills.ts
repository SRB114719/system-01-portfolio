export type SkillCategory =
  | "Programming"
  | "Quality Engineering"
  | "Data Engineering"
  | "Web & Cloud"
  | "Tools & Security";

export type SkillItem = {
  name: string;
  notes: string;
};

export type SkillGroup = {
  id: string;
  category: SkillCategory;
  code: string;
  description: string;
  skills: SkillItem[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "programming",
    category: "Programming",
    code: "01",
    description:
      "Core languages used across test automation, backend services, and data processing.",
    skills: [
      {
        name: "Python",
        notes:
          "Primary language for backend APIs, Pytest test suites, data validation scripts, and digital forensics tooling.",
      },
      {
        name: "TypeScript",
        notes:
          "Strict-typed frontend and full-stack development with Next.js, React, and maintainable domain schemas.",
      },
      {
        name: "JavaScript",
        notes:
          "Interactive browser behavior, DOM validation, and modern ES tooling across web applications.",
      },
      {
        name: "Java",
        notes:
          "Object-oriented systems design, data structures, and foundational software engineering coursework.",
      },
      {
        name: "SQL",
        notes:
          "Relational querying, joins, constraints, schema validation, and analytical data verification.",
      },
    ],
  },
  {
    id: "quality-engineering",
    category: "Quality Engineering",
    code: "02",
    description:
      "Verification frameworks, structured testing practices, and release-readiness workflows.",
    skills: [
      {
        name: "Playwright",
        notes:
          "End-to-end browser automation, user-journey verification, and UI regression checks across critical flows.",
      },
      {
        name: "Pytest",
        notes:
          "Modular unit, integration, and API test suites using fixtures, parametrization, and clear assertions.",
      },
      {
        name: "API Testing",
        notes:
          "Validating status codes, response schemas, edge-case payloads, and contract consistency across endpoints.",
      },
      {
        name: "Test Case Design",
        notes:
          "Equivalence partitioning, boundary-value analysis, negative scenarios, and risk-prioritized test matrices.",
      },
      {
        name: "UI & Functional QA",
        notes:
          "Verifying role-based workflows, responsive layouts, accessibility states, and cross-view functional parity.",
      },
      {
        name: "Release Readiness",
        notes:
          "Go/no-go quality gates, defect triage, reproducible bug reporting, and verification checklists prior to deployment.",
      },
    ],
  },
  {
    id: "data-engineering",
    category: "Data Engineering",
    code: "03",
    description:
      "Structured data pipelines, relational design, and automated integrity checks.",
    skills: [
      {
        name: "ETL Pipelines",
        notes:
          "Designing repeatable extract-transform-load stages with predictable transformations and clean error handling.",
      },
      {
        name: "SQLAlchemy",
        notes:
          "Typed Python ORM models, session management, and relational query construction for backend services.",
      },
      {
        name: "Data Validation",
        notes:
          "Schema checks, null/constraint enforcement, and anomaly detection to protect downstream reliability.",
      },
      {
        name: "Schema Design",
        notes:
          "Normalizing entities, keys, and audit fields to keep operational and analytical tables unambiguous.",
      },
      {
        name: "Relational Modeling",
        notes:
          "Translating real-world operational workflows into clean, query-efficient relational table structures.",
      },
    ],
  },
  {
    id: "web-and-cloud",
    category: "Web & Cloud",
    code: "04",
    description:
      "Modern web frameworks, API services, and containerized cloud environments.",
    skills: [
      {
        name: "Next.js",
        notes:
          "App Router architecture, static and dynamic rendering, metadata, and production web deployments.",
      },
      {
        name: "React",
        notes:
          "Component-driven interfaces, accessible state management, and interactive engineering dashboards.",
      },
      {
        name: "FastAPI",
        notes:
          "Typed Python REST APIs with Pydantic validation and OpenAPI documentation for testable backends.",
      },
      {
        name: "Tailwind CSS",
        notes:
          "Utility-first design systems, responsive layouts, and consistent dark-mode token styling.",
      },
      {
        name: "Docker",
        notes:
          "Containerizing applications and test dependencies for reproducible local and CI environments.",
      },
      {
        name: "AWS",
        notes:
          "Foundational cloud deployment concepts, storage, and service architecture for scalable systems.",
      },
    ],
  },
  {
    id: "tools-and-security",
    category: "Tools & Security",
    code: "05",
    description:
      "Daily engineering toolchain, command-line workflows, and security/forensics fundamentals.",
    skills: [
      {
        name: "Git & GitHub",
        notes:
          "Clean commit histories, branching workflows, pull-request reviews, and structured repository hygiene.",
      },
      {
        name: "Linux",
        notes:
          "Shell navigation, process inspection, file permissions, and scripting in Unix-like environments.",
      },
      {
        name: "Burp Suite",
        notes:
          "Inspecting HTTP requests, response headers, and web application security behavior during testing.",
      },
      {
        name: "Digital Forensics",
        notes:
          "Artifact recovery concepts, chain-of-custody awareness, and standards-aligned media sanitization.",
      },
      {
        name: "VS Code",
        notes:
          "Primary IDE configured for TypeScript, Python, debugging, linting, and terminal-driven workflows.",
      },
    ],
  },
];
