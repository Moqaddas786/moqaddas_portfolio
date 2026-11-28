export type EmploymentType = "Internship" | "Full-time" | "Part-time" | "Contract";

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  type: EmploymentType;
  startDate: string;
  endDate: string;
  location: string;
  isPlaceholder: boolean;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
}
