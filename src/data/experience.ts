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

export const experienceMilestones: ExperienceMilestone[] = [];
