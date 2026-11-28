import type { ExperienceItem } from "@/types/experience";

/**
 * Experience & Readiness.
 * Moqaddas Akmal is a 2026 B.Tech CSE graduate seeking an entry-level software role;
 * no prior formal internships are fabricated here. Update this array as internships or roles are completed.
 */
export const experiences: ExperienceItem[] = [
  {
    id: "entry-level-readiness",
    company: "Galgotias University — Academic & Self-Directed Practice",
    role: "Computer Science & Engineering Graduate (Entry-Level Candidate)",
    type: "Full-time",
    startDate: "2022",
    endDate: "2026",
    location: "India",
    isPlaceholder: false,
    summary:
      "Focused on building strong computer science fundamentals through C programming practice, Python learning, academic projects, and HCL GUVI certifications, preparing for entry-level software development opportunities.",
    responsibilities: [
      "Built foundational academic projects including a C Simple Calculator and the Evolution of IT Timeline.",
      "Solved structured programming exercises covering loops, functions, arrays, strings, number operations, and recursion.",
      "Completed HCL GUVI certifications in 100 Days of C Programming and Computational Thinking.",
    ],
    technologies: ["C", "Python", "Computational Thinking", "Problem Solving", "GitHub"],
    achievements: [
      "Completed B.Tech in Computer Science and Engineering (2026) at Galgotias University.",
      "Actively pursuing entry-level software development and AI-focused learning opportunities.",
    ],
  },
];
