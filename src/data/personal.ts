import type { PersonalInfo } from "@/types/portfolio";

/**
 * Centralized personal profile & About content for Moqaddas Akmal.
 * Populated from Moqaddas_Akmal_Resume.pdf.
 */
export const personalInfo: PersonalInfo = {
  name: "Moqaddas Akmal",
  monogram: "MA",
  role: "Computer Science & Engineering | Software Development",
  heroHeading: "Hey, I'm Moqaddas Akmal.",
  heroSubheading:
    "Computer Science & Engineering graduate building strong software foundations and exploring AI.",
  heroDescription:
    "B.Tech Computer Science and Engineering graduate (2026) from Galgotias University with a solid foundation in C programming, Python, programming logic, and computational thinking — eager to apply technical skills in an entry-level software role.",
  availabilityStatus: "Open to entry-level software development roles",
  isOpenToWork: true,
  profileImage: "/images/profile/moqaddas-akmal.jpg",
  location: "India",
  locationIsPlaceholder: false,
  email: "moqaddasakmal@gmail.com",
  emailIsPlaceholder: false,
  resumePath: "/resume/Moqaddas_Akmal_Resume.pdf",
  resumeDownloadName: "Moqaddas_Akmal_Resume.pdf",
  resumeIsPlaceholder: false,
  about: {
    headline:
      "Building strong programming fundamentals while growing into software development & AI.",
    paragraphs: [
      "I am Moqaddas Akmal, a Computer Science and Engineering graduate (2026) from Galgotias University with a strong foundation in C programming, Python, programming logic, and computational thinking.",
      "I am deeply interested in software development and emerging AI technologies. Through consistent problem-solving practice and academic projects, I focus on writing clean, logical code and understanding core computer science concepts from the ground up.",
      "I am currently seeking entry-level software development opportunities where I can apply my technical skills, learn from experienced engineering teams, and continue building practical programming and AI-related capabilities.",
    ],
    philosophyTitle: "Learning & Engineering Approach",
    philosophyPoints: [
      {
        title: "Strong Core Logic",
        description:
          "Master functions, loops, arrays, strings, recursion, and structured problem-solving before reaching for abstractions.",
      },
      {
        title: "Computational Thinking",
        description:
          "Break real-world problems into clear, testable steps using C and Python.",
      },
      {
        title: "Exploring Emerging AI",
        description:
          "Actively building practical skills across Machine Learning, Generative AI, Cybersecurity, and Cloud Computing.",
      },
      {
        title: "Continuous Growth",
        description:
          "Learn by practicing coding challenges, documenting academic projects, and shipping clean implementations.",
      },
    ],
  },
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/Moqaddas786",
      platform: "github",
      handle: "github.com/Moqaddas786",
      isPlaceholder: false,
    },
    {
      label: "Email",
      href: "mailto:moqaddasakmal@gmail.com",
      platform: "email",
      handle: "moqaddasakmal@gmail.com",
      isPlaceholder: false,
    },
    // Add LinkedIn when available:
    // { label: "LinkedIn", href: "https://www.linkedin.com/in/...", platform: "linkedin", handle: "...", isPlaceholder: false }
  ],
};
