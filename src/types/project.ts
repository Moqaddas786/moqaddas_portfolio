export type ProjectCategory =
  | "C / Core Logic"
  | "Academic"
  | "AI / ML"
  | "Generative AI"
  | "Web Development"
  | "Cybersecurity"
  | "Cloud";

export interface ProjectItem {
  slug: string;
  title: string;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  solution: string;
  category: ProjectCategory;
  featured: boolean;
  isPlaceholder: boolean;
  thumbnail: string;
  architectureImage: string;
  techStack: string[];
  keyFeatures: string[];
  githubUrl: string;
  liveDemoUrl: string | null;
  statusLabel: string;
}
