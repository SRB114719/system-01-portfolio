export type ProjectCategory =
  | "Quality Engineering"
  | "Data Engineering"
  | "Other";

export type ProjectStatus = "In Progress" | "Completed";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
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
    slug: "placeholder-system-module",
    title: "Placeholder System Module",
    category: "Quality Engineering",
    description:
      "Unpublished placeholder entry defining the project registry schema.",
    technologies: ["TypeScript", "Next.js"],
    status: "In Progress",
    featured: false,
    published: false,
    problem: "Placeholder problem statement to be replaced with real case study.",
    objectives: [
      "Define repeatable quality and data validation workflows.",
      "Document system architecture and measurable outcomes.",
    ],
    architecture: "Placeholder architecture overview.",
    challenges: ["Placeholder engineering challenge."],
    results: ["Placeholder measurable result."],
  },
];
