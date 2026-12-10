export type SkillCategory =
  | "Programming"
  | "Databases"
  | "Quality Engineering"
  | "Data Engineering"
  | "Tools";

export type SkillLevel = "Core" | "Proficient" | "Familiar";

export type SkillItem = {
  name: string;
  level?: SkillLevel;
  notes?: string;
};

export type SkillGroup = {
  id: string;
  category: SkillCategory;
  description: string;
  skills: SkillItem[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "programming",
    category: "Programming",
    description:
      "Core languages for automation, backend systems, and data workflows.",
    skills: [],
  },
  {
    id: "databases",
    category: "Databases",
    description: "Relational and analytical data stores.",
    skills: [],
  },
  {
    id: "quality-engineering",
    category: "Quality Engineering",
    description:
      "Test automation, verification frameworks, and reliability practices.",
    skills: [],
  },
  {
    id: "data-engineering",
    category: "Data Engineering",
    description: "Pipelines, transformations, and data modeling.",
    skills: [],
  },
  {
    id: "tools",
    category: "Tools",
    description: "Developer tooling, CI/CD, and cloud infrastructure.",
    skills: [],
  },
];
