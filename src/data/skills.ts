import type { SkillDomain } from "@/types/portfolio";

/**
 * Technical skills & areas of interest from Moqaddas_Akmal_Resume.pdf.
 */
export const skillDomains: SkillDomain[] = [
  {
    id: "c-core-logic",
    name: "C Programming & Core Logic",
    iconName: "code",
    accent: "violet",
    badgeLabel: "Core Skill",
    description:
      "Strong foundation in C programming, structured control flow, memory-aware logic, and algorithmic problem solving.",
    technologies: [
      "C Programming",
      "Functions",
      "Loops",
      "Arrays",
      "Strings",
      "Recursion",
    ],
    focusAreas: [
      "User input & conditional logic",
      "Recursive & iterative problem solving",
      "100 Days of C Programming certified",
    ],
  },
  {
    id: "python-software-dev",
    name: "Python & Software Development",
    iconName: "layers",
    accent: "cyan",
    badgeLabel: "Core Skill",
    description:
      "Applying programming fundamentals, computational thinking, and Python scripting to build reliable software solutions.",
    technologies: [
      "Python",
      "Programming Fundamentals",
      "Computational Thinking",
      "Problem Solving",
      "Git & GitHub",
    ],
    focusAreas: [
      "Entry-level software engineering",
      "Clean, readable program structure",
      "Version control with GitHub",
    ],
  },
  {
    id: "machine-learning",
    name: "Machine Learning",
    iconName: "brain",
    accent: "violet",
    badgeLabel: "Area of Interest",
    description:
      "Actively building practical Python foundations and exploring how machine learning models learn patterns from data.",
    technologies: [
      "Python",
      "Data Logic",
      "Pattern Recognition",
      "Model Concepts",
    ],
    focusAreas: [
      "Connecting core programming logic to ML",
      "Understanding supervised learning workflows",
    ],
  },
  {
    id: "generative-ai",
    name: "Generative AI",
    iconName: "sparkles",
    accent: "cyan",
    badgeLabel: "Area of Interest",
    description:
      "Exploring emerging generative AI tools, prompt workflows, and practical AI-assisted software applications.",
    technologies: [
      "Generative AI Concepts",
      "Prompting",
      "AI-Assisted Workflows",
      "Python",
    ],
    focusAreas: [
      "Applying emerging AI technologies responsibly",
      "Building practical AI-related skills",
    ],
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity",
    iconName: "shield",
    accent: "violet",
    badgeLabel: "Area of Interest",
    description:
      "Interested in secure programming practices, safe input handling, and foundational cybersecurity principles.",
    technologies: [
      "Input Validation",
      "Secure Logic",
      "Security Fundamentals",
    ],
    focusAreas: [
      "Writing defensive, bug-free C/Python code",
      "Exploring cybersecurity fundamentals",
    ],
  },
  {
    id: "cloud-computing",
    name: "Cloud Computing",
    iconName: "cloud",
    accent: "cyan",
    badgeLabel: "Area of Interest",
    description:
      "Exploring modern cloud infrastructure concepts and how software applications are deployed and scaled online.",
    technologies: [
      "Cloud Fundamentals",
      "Web Hosting",
      "Version Control",
    ],
    focusAreas: [
      "Understanding cloud deployment models",
      "Preparing projects for cloud environments",
    ],
  },
];
