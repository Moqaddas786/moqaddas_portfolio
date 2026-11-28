import type { ProjectCategory, ProjectItem } from "@/types/project";

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "C / Core Logic",
  "Academic",
  "AI / ML",
  "Generative AI",
  "Web Development",
  "Cybersecurity",
  "Cloud",
];

/**
 * Projects populated from Moqaddas_Akmal_Resume.pdf.
 */
export const projects: ProjectItem[] = [
  {
    slug: "simple-calculator-c",
    title: "Simple Calculator | C",
    shortDescription:
      "Created a basic calculator in C to perform arithmetic operations using user input and conditional logic.",
    overview:
      "A foundational C console application built to practice structured user input handling, operator selection, and clean conditional branching.",
    problemStatement:
      "New programmers need hands-on practice translating mathematical operations into deterministic, error-checked C control flow.",
    solution:
      "Implemented arithmetic operations in C using standard input/output and conditional logic to process user selections accurately.",
    category: "C / Core Logic",
    featured: true,
    isPlaceholder: false,
    thumbnail: "/images/projects/simple-calculator.svg",
    architectureImage: "/images/projects/arch-calculator.svg",
    techStack: ["C", "User Input", "Conditional Logic", "Arithmetic Operations"],
    keyFeatures: [
      "Interactive arithmetic operations via console input",
      "Conditional branching for operation selection",
      "Structured and readable C functions",
    ],
    githubUrl: "https://github.com/Moqaddas786",
    liveDemoUrl: null,
    statusLabel: "Completed",
  },
  {
    slug: "c-programming-practice",
    title: "C Programming Practice",
    shortDescription:
      "Solved practice problems involving loops, functions, arrays, strings, number operations, and recursion.",
    overview:
      "A dedicated collection of C problem-solving exercises focused on strengthening programming logic, memory awareness, and algorithmic thinking.",
    problemStatement:
      "Building readiness for technical interviews and entry-level software engineering requires consistent fluency in core language primitives.",
    solution:
      "Practiced and solved structured exercises across loops, modular functions, arrays, string manipulation, number operations, and recursion.",
    category: "C / Core Logic",
    featured: true,
    isPlaceholder: false,
    thumbnail: "/images/projects/c-practice.svg",
    architectureImage: "/images/projects/arch-c-practice.svg",
    techStack: ["C", "Loops", "Functions", "Arrays", "Strings", "Recursion"],
    keyFeatures: [
      "Iterative and recursive algorithmic solutions",
      "Array and string manipulation exercises",
      "Number-theory and foundational logic drills",
    ],
    githubUrl: "https://github.com/Moqaddas786",
    liveDemoUrl: null,
    statusLabel: "Ongoing Practice",
  },
  {
    slug: "evolution-of-it-timeline",
    title: "Evolution of IT Timeline | Academic Project",
    shortDescription:
      "Organized key stages in the evolution of Information Technology into a structured timeline presentation.",
    overview:
      "An academic research and synthesis project mapping major milestones across computing history and Information Technology into a clear visual sequence.",
    problemStatement:
      "Understanding modern software and AI systems requires context on how hardware, programming languages, and computing paradigms evolved.",
    solution:
      "Researched and structured the key stages of Information Technology evolution into a cohesive, easy-to-follow timeline presentation.",
    category: "Academic",
    featured: true,
    isPlaceholder: false,
    thumbnail: "/images/projects/it-timeline.svg",
    architectureImage: "/images/projects/arch-it-timeline.svg",
    techStack: ["Research", "Information Technology", "Structured Presentation"],
    keyFeatures: [
      "Chronological mapping of major IT milestones",
      "Clear synthesis of computing eras",
      "Structured academic presentation format",
    ],
    githubUrl: "https://github.com/Moqaddas786",
    liveDemoUrl: null,
    statusLabel: "Academic Project",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
