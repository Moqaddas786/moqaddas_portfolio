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
      "B.Tech Computer Science & Engineering student (2026–2030) building strong coding foundations and exploring AI.",
    heroRoles: [
      "Software Developer in the Making",
      "C & Python Problem Solver",
      "Exploring Machine Learning & GenAI",
      "B.Tech CSE · Galgotias University (2026–2030)"
    ],
    heroDescription:
      "Currently pursuing B.Tech in Computer Science and Engineering at Galgotias University (Academic Session: 2026–2030). Building core fluency in C programming, Python, mathematics, and computational thinking.",
    availabilityStatus: "Currently Pursuing B.Tech CSE (2026–2030)",
    educationSummary: "B.Tech CSE · Galgotias University (2026–2030)",
    profileImage: "./images/profile/moqaddas-akmal.jpg",
    aboutImage: "./images/profile/moqaddas-candid.jpg",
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
      "I am Moqaddas Akmal, a 1st-year B.Tech Computer Science and Engineering student at Galgotias University (Academic Session: 2026–2030) with a strong focus on C programming, Python, programming logic, and computational thinking.",
      "I am passionate about software development and emerging AI technologies. Through consistent coding practice and early academic projects, I focus on writing clean, logical code while building a rock-solid computer science foundation.",
      "As I progress from 2026 toward 2030, I am actively learning core engineering subjects, sharpening problem-solving skills, and preparing for hackathons, internships, and practical AI builds."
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
        "Preparing for hackathons, internships & software teams"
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
        "Grounded in B.Tech CSE fundamentals (2026–2030)"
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
      id: "academic-foundation",
      company: "Galgotias University — B.Tech CSE (1st Year)",
      role: "Computer Science & Engineering Student (Currently Pursuing)",
      type: "Session 2026–2030",
      startDate: "2026",
      endDate: "Present",
      location: "India",
      isPlaceholder: false,
      summary:
        "Currently pursuing B.Tech in Computer Science & Engineering while building core fluency in C programming, Python, programming logic, Git & GitHub, and HCL GUVI certifications.",
      technologies: ["C", "Python", "Computational Thinking", "Problem Solving", "GitHub"]
    }
  ],

  education: [
    {
      degree: "B.Tech — Computer Science & Engineering",
      status: "Currently Pursuing",
      institution: "Galgotias University",
      specialization: "Computer Science & Engineering",
      dates: "2026 – 2030",
      academicSession: "Academic Session: 2026–2030",
      currentYearLabel: "1st Year (Semester 1 In Progress)",
      highlights: [
        "Currently pursuing Bachelor of Technology in Computer Science & Engineering (2026–2030).",
        "Studying C programming, Python, programming fundamentals, mathematics, and computational thinking.",
        "Building practical coding fluency alongside early academic projects and HCL GUVI certifications."
      ]
    }
  ],

  academicYears: [
    {
      year: "1st Year",
      label: "Foundation Year",
      session: "2026 – 2027",
      status: "In Progress",
      focus: "C programming, Python basics, Mathematics, Computer Fundamentals, Git & GitHub"
    },
    {
      year: "2nd Year",
      label: "Core Systems",
      session: "2027 – 2028",
      status: "Upcoming",
      focus: "Data Structures, Algorithms, OOP, DBMS, Operating Systems, Web Development"
    },
    {
      year: "3rd Year",
      label: "Applied AI & Cloud",
      session: "2028 – 2029",
      status: "Upcoming",
      focus: "Machine Learning, Generative AI projects, Software Engineering, Internships"
    },
    {
      year: "4th Year",
      label: "Capstone & Career",
      session: "2029 – 2030",
      status: "Upcoming",
      focus: "Capstone project, specialization, interview preparation, Graduation (2030)"
    }
  ],

  semesters: [
    { semester: "Semester 1", yearLabel: "1st Year · 2026", status: "In Progress", focus: "Programming Foundations & Computational Thinking", subjects: ["C Programming", "Mathematics", "Computer Fundamentals", "Problem Solving"] },
    { semester: "Semester 2", yearLabel: "1st Year · 2027", status: "Upcoming", focus: "Python & Structured Logic", subjects: ["Python Programming", "Discrete Logic", "Academic Lab Practice"] },
    { semester: "Semester 3", yearLabel: "2nd Year · 2027", status: "Upcoming", focus: "Data Structures & Algorithms", subjects: ["Data Structures", "Object-Oriented Concepts", "Web Foundations"] },
    { semester: "Semester 4", yearLabel: "2nd Year · 2028", status: "Upcoming", focus: "Core CS & Databases", subjects: ["Algorithms", "Database Management Systems", "Operating Systems"] },
    { semester: "Semester 5", yearLabel: "3rd Year · 2028", status: "Upcoming", focus: "Software Engineering & AI Foundations", subjects: ["Software Engineering", "Machine Learning Basics", "Computer Networks"] },
    { semester: "Semester 6", yearLabel: "3rd Year · 2029", status: "Upcoming", focus: "Applied AI, Cloud & Internships", subjects: ["Generative AI", "Cloud Computing", "Cybersecurity Fundamentals"] },
    { semester: "Semester 7", yearLabel: "4th Year · 2029", status: "Upcoming", focus: "Specialization & Major Project", subjects: ["Major Project Phase I", "Technical Electives", "Interview Prep"] },
    { semester: "Semester 8", yearLabel: "4th Year · 2030", status: "Upcoming", focus: "Capstone & Graduation", subjects: ["Capstone Project", "Industry Readiness", "Graduation (2030)"] }
  ],

  coursework: [
    { name: "C Programming", status: "In Progress", category: "Core Programming", description: "Variables, conditional logic, loops, functions, arrays, strings, and recursion." },
    { name: "Python", status: "In Progress", category: "Programming & AI", description: "Core Python syntax, problem-solving logic, and foundational scripting." },
    { name: "Mathematics", status: "In Progress", category: "Engineering Math", description: "Analytical and mathematical foundations supporting computing and algorithms." },
    { name: "Computer Fundamentals", status: "In Progress", category: "Systems", description: "Number systems, computer architecture basics, operating principles, and IT evolution." },
    { name: "Computational Thinking", status: "Completed", category: "Logic & Design", description: "Structured problem decomposition and algorithmic thinking (HCL GUVI certified)." },
    { name: "Data Structures", status: "Upcoming", category: "Core CS Roadmap", description: "Planned progression into linked lists, stacks, queues, trees, and algorithm analysis." }
  ],

  roadmap: [
    {
      year: "2026",
      phaseTitle: "Foundations & Core Logic",
      status: "In Progress",
      summary: "Building strong programming fundamentals through C, Python, problem-solving, and version control.",
      topics: ["Programming fundamentals", "C", "Python", "Git & GitHub"]
    },
    {
      year: "2027",
      phaseTitle: "DSA & Full-Stack Web",
      status: "Planned",
      summary: "Strengthening problem-solving with Data Structures & Algorithms while building modern web applications.",
      topics: ["Data Structures", "Algorithms", "Web Development"]
    },
    {
      year: "2028",
      phaseTitle: "AI Engineering & Internships",
      status: "Planned",
      summary: "Applying Python toward Machine Learning, Generative AI builds, and industry internships.",
      topics: ["Machine Learning", "AI projects", "Internships"]
    },
    {
      year: "2029",
      phaseTitle: "Specialization & Interviews",
      status: "Planned",
      summary: "Shipping deeper systems projects, exploring Cloud/Security specializations, and interview prep.",
      topics: ["Advanced projects", "Specialization", "Interview preparation"]
    },
    {
      year: "2030",
      phaseTitle: "Graduation & Career Launch",
      status: "Planned",
      summary: "Completing B.Tech CSE at Galgotias University and transitioning into full-time software roles.",
      topics: ["Graduation", "Career opportunities", "Professional development"]
    }
  ],

  codingProfiles: [
    {
      platform: "GitHub",
      handle: "Moqaddas786",
      url: "https://github.com/Moqaddas786",
      status: "Active",
      note: "Active repository hub for C programming practice, academic work, and portfolio code."
    },
    {
      platform: "Additional Platforms (LeetCode / HackerRank / CodeChef / GFG)",
      handle: "Editable Slot — Add when active",
      url: "",
      status: "Editable Slot",
      note: "Add profile links inside data.js once you start practicing actively on these platforms."
    }
  ],

  events: [
    {
      title: "College Hackathons & Coding Contests [Editable Slot]",
      type: "Hackathon",
      date: "2026–2030",
      status: "Editable Slot",
      description: "Ready to record college hackathons, coding competitions, and team builds as you participate during your B.Tech CSE journey."
    },
    {
      title: "Technical Workshops & Seminars [Editable Slot]",
      type: "Workshop",
      date: "2026–2030",
      status: "Editable Slot",
      description: "Add Galgotias University technical seminars, AI/Cloud workshops, and developer meetups inside data.js."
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
  ],

  gallery: [
    {
      id: "personal-01",
      title: "Moqaddas Akmal — Campus Portrait",
      description:
        "Personal portrait from my B.Tech Computer Science and Engineering journey at Galgotias University.",
      image: "./images/gallery/personal-01.jpg",
      category: "Personal",
      date: "2026",
      featured: true,
      alt: "Moqaddas Akmal campus portrait",
      aspect: "portrait",
      caption: "Computer Science & Engineering · Session 2026–2030",
      accent: "violet",
      isPlaceholder: false
    },
    {
      id: "personal-02",
      title: "Life Beyond the Code",
      description:
        "A candid personal snapshot outside coding sessions and engineering coursework.",
      image: "./images/gallery/personal-02.jpg",
      category: "Personal",
      date: "2026",
      featured: true,
      alt: "Moqaddas Akmal personal portrait in black shirt",
      aspect: "landscape",
      caption: "Life beyond the code",
      accent: "cyan",
      isPlaceholder: false
    },
    {
      id: "memory-01",
      title: "Campus Cultural Evening",
      description:
        "Evening fest memories on campus surrounded by lights, music, and fellow students.",
      image: "./images/gallery/memory-01.jpg",
      category: "Memories",
      date: "2026",
      featured: true,
      alt: "Moqaddas Akmal at outdoor campus cultural fest",
      aspect: "portrait",
      caption: "College fest & campus evening",
      accent: "violet",
      isPlaceholder: false
    },
    {
      id: "memory-02",
      title: "Festive Campus Moments",
      description:
        "Celebrating college milestones and cultural events with the campus community.",
      image: "./images/gallery/memory-02.jpg",
      category: "Memories",
      date: "2026",
      featured: true,
      alt: "Moqaddas Akmal at college evening celebration",
      aspect: "portrait",
      caption: "Campus celebration moments",
      accent: "cyan",
      isPlaceholder: false
    },
    {
      id: "developer-life-01",
      title: "Developer Workspace & Practice [Placeholder]",
      description:
        "Editable slot for your coding desk setup, laptop workspace, or C and Python problem-solving sessions.",
      image: "./images/gallery/developer-life-01.svg",
      category: "Developer Life",
      date: "",
      featured: false,
      alt: "Editable placeholder for developer workspace photograph",
      aspect: "wide",
      caption: "Where C, Python, and ideas turn into code",
      accent: "violet",
      isPlaceholder: true
    },
    {
      id: "project-01",
      title: "Simple Calculator & C Logic [Placeholder]",
      description:
        "Editable slot for terminal screenshots, project UI captures, or AI experimentation visuals.",
      image: "./images/gallery/project-01.svg",
      category: "Projects",
      date: "",
      featured: false,
      alt: "Editable placeholder for project screenshot",
      aspect: "landscape",
      caption: "C Programming & Academic Builds",
      accent: "cyan",
      isPlaceholder: true
    },
    {
      id: "certificate-01",
      title: "HCL GUVI Certifications [Placeholder]",
      description:
        "Editable slot for your 100 Days of C Programming and Computational Thinking certificate screenshots.",
      image: "./images/gallery/certificate-01.svg",
      category: "Certificates",
      date: "",
      featured: false,
      alt: "Editable placeholder for HCL GUVI certificate image",
      aspect: "landscape",
      caption: "100 Days of C Programming & Computational Thinking",
      accent: "violet",
      isPlaceholder: true
    }
  ],

  knowledgeGraph: {
    filters: ["All", "Technologies", "Skills", "Projects", "Experience"],
    edges: [
      { source: "c-programming", target: "proj-simple-calc" },
      { source: "c-programming", target: "proj-c-practice" },
      { source: "software-dev", target: "c-programming" },
      { source: "software-dev", target: "python" },
      { source: "software-dev", target: "proj-simple-calc" },
      { source: "python", target: "machine-learning" },
      { source: "python", target: "generative-ai" },
      { source: "cloud-computing", target: "software-dev" },
      { source: "cybersecurity", target: "software-dev" },
      { source: "education-btech", target: "proj-it-timeline" },
      { source: "education-btech", target: "experience-practice" },
      { source: "experience-practice", target: "c-programming" },
      { source: "experience-practice", target: "proj-c-practice" }
    ],
    nodes: [
      { id: "software-dev", label: "Software Development", category: "Skills", description: "Applying programming fundamentals and computational thinking to build clean software.", relatedNodes: ["c-programming","python","cybersecurity","cloud-computing","proj-simple-calc"], relatedProjects: ["simple-calculator-c","c-programming-practice"], targetId: "skills", x: 50, y: 34 },
      { id: "c-programming", label: "C Programming", category: "Technologies", description: "Core C syntax, functions, loops, arrays, strings, recursion, and HCL GUVI certification.", relatedNodes: ["software-dev","experience-practice","proj-simple-calc","proj-c-practice"], relatedProjects: ["simple-calculator-c","c-programming-practice"], targetId: "skills", x: 22, y: 44 },
      { id: "python", label: "Python", category: "Technologies", description: "Core Python scripting and problem-solving logic supporting future Machine Learning and Generative AI tracks.", relatedNodes: ["software-dev","machine-learning","generative-ai"], relatedProjects: [], targetId: "skills", x: 76, y: 34 },
      { id: "machine-learning", label: "Machine Learning", category: "Technologies", description: "Exploring supervised learning concepts and pattern recognition with Python.", relatedNodes: ["python"], relatedProjects: [], targetId: "journey", x: 86, y: 16 },
      { id: "generative-ai", label: "Generative AI", category: "Technologies", description: "Exploring generative AI workflows, prompt engineering, and practical AI applications.", relatedNodes: ["python"], relatedProjects: [], targetId: "journey", x: 86, y: 56 },
      { id: "cybersecurity", label: "Cybersecurity", category: "Skills", description: "Interested in defensive programming, safe input handling, and security fundamentals.", relatedNodes: ["software-dev"], relatedProjects: ["simple-calculator-c"], targetId: "skills", x: 42, y: 14 },
      { id: "cloud-computing", label: "Cloud Computing", category: "Technologies", description: "Exploring modern cloud hosting, deployment workflows, and Git-based shipping.", relatedNodes: ["software-dev"], relatedProjects: [], targetId: "skills", x: 62, y: 14 },
      { id: "proj-simple-calc", label: "Simple Calculator | C", category: "Projects", description: "Console arithmetic calculator in C using structured user input and conditional logic.", relatedNodes: ["c-programming","software-dev"], relatedProjects: ["simple-calculator-c"], targetId: "projects", projectSlug: "simple-calculator-c", x: 20, y: 78 },
      { id: "proj-c-practice", label: "C Programming Practice", category: "Projects", description: "Structured exercises covering loops, functions, arrays, strings, and recursion.", relatedNodes: ["c-programming","experience-practice"], relatedProjects: ["c-programming-practice"], targetId: "projects", projectSlug: "c-programming-practice", x: 48, y: 80 },
      { id: "proj-it-timeline", label: "Evolution of IT Timeline", category: "Projects", description: "Academic research mapping key historical milestones in Information Technology.", relatedNodes: ["education-btech"], relatedProjects: ["evolution-of-it-timeline"], targetId: "projects", projectSlug: "evolution-of-it-timeline", x: 80, y: 80 },
      { id: "experience-practice", label: "Academic & C Practice", category: "Experience", description: "First-year B.Tech CSE coding practice and HCL GUVI certifications.", relatedNodes: ["c-programming","proj-c-practice","education-btech"], relatedProjects: ["c-programming-practice"], targetId: "experience", x: 46, y: 58 },
      { id: "education-btech", label: "B.Tech CSE (2026–2030)", category: "Experience", description: "Currently pursuing B.Tech CSE at Galgotias University (1st Year · Session 2026–2030).", relatedNodes: ["experience-practice","proj-it-timeline"], relatedProjects: ["evolution-of-it-timeline"], targetId: "journey", x: 72, y: 62 }
    ]
  }
};
