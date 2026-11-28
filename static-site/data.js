/**
 * Centralized Portfolio Content for Moqaddas Akmal (Zero-Install Browser Edition)
 * Populated from Moqaddas_Akmal_Resume.pdf.
 */
window.PORTFOLIO_DATA = {
  personal: {
    name: "Moqaddas Akmal",
    monogram: "MA",
    role: "Computer Science & Engineering | Software Development",
    heroHeading: "Hey, I'm Moqaddas Akmal.",
    heroSubheading:
      "Computer Science & Engineering graduate building strong software foundations and exploring AI.",
    heroDescription:
      "B.Tech Computer Science and Engineering graduate (2026) from Galgotias University with a solid foundation in C programming, Python, programming logic, and computational thinking — eager to apply technical skills in an entry-level software role.",
    availabilityStatus: "Open to entry-level software development roles",
    educationSummary: "B.Tech CSE · Galgotias University (2026)",
    profileImage: "./images/profile/moqaddas-akmal.jpg",
    location: "India",
    email: "moqaddasakmal@gmail.com",
    emailIsPlaceholder: false,
    resumePath: "./resume/Moqaddas_Akmal_Resume.pdf",
    resumeDownloadName: "Moqaddas_Akmal_Resume.pdf",
    githubUrl: "https://github.com/Moqaddas786",
    githubHandle: "github.com/Moqaddas786",
    linkedinUrl: "",
    aboutHeadline:
      "Building strong programming fundamentals while growing into software development & AI.",
    aboutParagraphs: [
      "I am Moqaddas Akmal, a Computer Science and Engineering graduate (2026) from Galgotias University with a strong foundation in C programming, Python, programming logic, and computational thinking.",
      "I am interested in software development and emerging AI technologies. Through solving programming problems and building academic projects, I focus on writing clean, logical code and strengthening core computer science skills.",
      "I am actively looking for entry-level software development opportunities where I can contribute to real engineering work while continuing to build practical programming and AI-related skills."
    ],
    philosophy: [
      {
        title: "Strong Core Logic",
        description:
          "Master functions, loops, arrays, strings, recursion, and structured problem-solving."
      },
      {
        title: "Computational Thinking",
        description:
          "Break problems down into clear, deterministic steps using C and Python."
      },
      {
        title: "Exploring Emerging AI",
        description:
          "Continuing to build practical skills across Software Development, Machine Learning, Generative AI, Cybersecurity, and Cloud Computing."
      },
      {
        title: "Continuous Learning",
        description:
          "Reinforce engineering fundamentals through hands-on coding practice and structured certifications."
      }
    ]
  },

  heroModes: [
    {
      id: "core-logic",
      label: "C & Logic",
      title: "Programming & Problem Solving",
      stack: ["C", "Functions", "Loops", "Arrays", "Recursion"],
      architecture: [
        "Structured user input & conditional branching",
        "Arrays, strings, and modular function design",
        "Iterative & recursive problem solving"
      ]
    },
    {
      id: "python-dev",
      label: "Python & Dev",
      title: "Software Development Track",
      stack: ["Python", "Computational Thinking", "GitHub", "Clean Code"],
      architecture: [
        "Translating computational thinking into Python",
        "Building academic & console software projects",
        "Preparing for entry-level engineering teams"
      ]
    },
    {
      id: "ai-interests",
      label: "AI & Cloud",
      title: "Emerging Areas of Interest",
      stack: ["Machine Learning", "Generative AI", "Cybersecurity", "Cloud"],
      architecture: [
        "Continuing to build practical AI-related skills",
        "Exploring ML, GenAI, Cloud & Cybersecurity",
        "Grounded in B.Tech CSE fundamentals (2026)"
      ]
    }
  ],

  skills: [
    {
      id: "c-core-logic",
      name: "C Programming & Core Logic",
      icon: "code",
      accent: "violet",
      badgeLabel: "Core Skill",
      description:
        "Strong foundation in C programming, structured control flow, and algorithmic problem solving.",
      technologies: ["C Programming", "Functions", "Loops", "Arrays", "Strings", "Recursion"]
    },
    {
      id: "python-software-dev",
      name: "Python & Software Development",
      icon: "layers",
      accent: "cyan",
      badgeLabel: "Core Skill",
      description:
        "Applying programming fundamentals, computational thinking, and Python to solve real programming challenges.",
      technologies: ["Python", "Programming Fundamentals", "Computational Thinking", "Problem Solving", "GitHub"]
    },
    {
      id: "machine-learning",
      name: "Machine Learning",
      icon: "brain",
      accent: "violet",
      badgeLabel: "Area of Interest",
      description:
        "Building Python foundations and exploring how machine learning models learn patterns from data.",
      technologies: ["Python", "Data Logic", "Pattern Recognition", "Model Concepts"]
    },
    {
      id: "generative-ai",
      name: "Generative AI",
      icon: "sparkles",
      accent: "cyan",
      badgeLabel: "Area of Interest",
      description:
        "Exploring emerging generative AI tools, prompt workflows, and practical AI-assisted software applications.",
      technologies: ["Generative AI Concepts", "Prompting", "AI Workflows", "Python"]
    },
    {
      id: "cybersecurity",
      name: "Cybersecurity",
      icon: "shield",
      accent: "violet",
      badgeLabel: "Area of Interest",
      description:
        "Interested in secure programming practices, safe input handling, and foundational cybersecurity principles.",
      technologies: ["Input Validation", "Secure Logic", "Security Fundamentals"]
    },
    {
      id: "cloud-computing",
      name: "Cloud Computing",
      icon: "cloud",
      accent: "cyan",
      badgeLabel: "Area of Interest",
      description:
        "Exploring modern cloud infrastructure concepts and how software applications are hosted and scaled.",
      technologies: ["Cloud Fundamentals", "Web Hosting", "Version Control"]
    }
  ],

  projects: [
    {
      slug: "simple-calculator-c",
      title: "Simple Calculator | C",
      shortDescription:
        "Created a basic calculator in C to perform arithmetic operations using user input and conditional logic.",
      overview:
        "A foundational C console application built to practice structured user input handling, operator selection, and clean conditional branching.",
      problemStatement:
        "Translating arithmetic operations into deterministic, user-driven C control flow.",
      solution:
        "Implemented arithmetic operations in C using standard input/output and conditional logic to process user selections accurately.",
      category: "C / Core Logic",
      featured: true,
      isPlaceholder: false,
      statusLabel: "Completed",
      thumbnail: "./images/projects/simple-calculator.svg",
      architectureImage: "./images/projects/arch-calculator.svg",
      techStack: ["C", "User Input", "Conditional Logic", "Arithmetic Operations"],
      keyFeatures: [
        "Interactive arithmetic operations via console input",
        "Conditional branching for operation selection",
        "Structured and readable C logic"
      ],
      githubUrl: "https://github.com/Moqaddas786",
      liveDemoUrl: null
    },
    {
      slug: "c-programming-practice",
      title: "C Programming Practice",
      shortDescription:
        "Solved practice problems involving loops, functions, arrays, strings, number operations, and recursion.",
      overview:
        "A structured collection of C problem-solving exercises focused on strengthening programming logic and algorithmic thinking.",
      problemStatement:
        "Developing fluency in core language primitives required for software engineering interviews and real-world coding.",
      solution:
        "Practiced and solved structured exercises across loops, modular functions, arrays, string manipulation, number operations, and recursion.",
      category: "C / Core Logic",
      featured: true,
      isPlaceholder: false,
      statusLabel: "Ongoing Practice",
      thumbnail: "./images/projects/c-practice.svg",
      architectureImage: "./images/projects/arch-c-practice.svg",
      techStack: ["C", "Loops", "Functions", "Arrays", "Strings", "Recursion"],
      keyFeatures: [
        "Iterative and recursive algorithmic solutions",
        "Array and string manipulation exercises",
        "Number operations and foundational logic drills"
      ],
      githubUrl: "https://github.com/Moqaddas786",
      liveDemoUrl: null
    },
    {
      slug: "evolution-of-it-timeline",
      title: "Evolution of IT Timeline | Academic Project",
      shortDescription:
        "Organized key stages in the evolution of Information Technology into a structured timeline presentation.",
      overview:
        "An academic research project mapping major milestones across computing history and Information Technology into a clear visual sequence.",
      problemStatement:
        "Understanding modern software and AI systems requires context on how hardware, programming languages, and computing paradigms evolved.",
      solution:
        "Researched and structured the key stages of Information Technology evolution into a cohesive timeline presentation.",
      category: "Academic",
      featured: true,
      isPlaceholder: false,
      statusLabel: "Academic Project",
      thumbnail: "./images/projects/it-timeline.svg",
      architectureImage: "./images/projects/arch-it-timeline.svg",
      techStack: ["Research", "Information Technology", "Structured Presentation"],
      keyFeatures: [
        "Chronological mapping of major IT milestones",
        "Clear synthesis of computing eras",
        "Structured academic presentation format"
      ],
      githubUrl: "https://github.com/Moqaddas786",
      liveDemoUrl: null
    }
  ],

  experiences: [
    {
      id: "entry-level-readiness",
      company: "Galgotias University — Academic & Self-Directed Practice",
      role: "Computer Science & Engineering Graduate (Entry-Level Candidate)",
      type: "B.Tech CSE (2026)",
      startDate: "2022",
      endDate: "2026",
      location: "India",
      isPlaceholder: false,
      summary:
        "Built strong computer science foundations through C programming practice, Python learning, academic projects, and HCL GUVI certifications while preparing for entry-level software development roles.",
      technologies: ["C", "Python", "Computational Thinking", "Problem Solving", "GitHub"]
    }
  ],

  education: [
    {
      degree: "Bachelor of Technology (B.Tech) — Computer Science and Engineering",
      status: "Completed",
      institution: "Galgotias University",
      specialization: "Computer Science and Engineering",
      dates: "Graduation: 2026",
      highlights: [
        "Completed B.Tech in Computer Science and Engineering (2026).",
        "Built strong foundations in C programming, Python, programming logic, and computational thinking.",
        "Focused on Software Development while exploring Machine Learning, Generative AI, Cybersecurity, and Cloud Computing."
      ]
    }
  ],

  certifications: [
    {
      title: "100 Days of C Programming",
      issuer: "HCL GUVI",
      issueDate: "Completed",
      type: "Certificate",
      imagePath: "./images/certificates/certificate-placeholder.svg",
      verificationUrl: null,
      notes:
        "Completed structured C programming practice covering syntax, functions, loops, arrays, strings, and problem-solving logic."
    },
    {
      title: "Computational Thinking",
      issuer: "HCL GUVI",
      issueDate: "Completed",
      type: "Certificate",
      imagePath: "./images/certificates/certificate-placeholder.svg",
      verificationUrl: null,
      notes:
        "Focused on breaking down problems systematically, algorithmic reasoning, and structured program design."
    }
  ]
};
