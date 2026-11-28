export interface PersonalData {
  name: string;
  monogram: string;
  greeting: string;
  role: string;
  degree: string;
  institution: string;
  location: string;
  email: string;
  githubUrl: string;
  secondaryGithubUrl: string;
  linkedinUrl: string;
  leetcodeUrl: string;
  heroSummary: string;
  interests: string[];
  about: {
    kicker: string;
    headline: string;
    introduction: string;
    academicBackground: string;
    developmentInterests: string;
    learningPhilosophy: string;
    futureGoals: string;
    editorialImage: string;
    editorialCaption: string;
  };
  codingJourney: {
    summary: string;
    primaryLanguages: string[];
    topicsStudied: string[];
    metrics: {
      id: string;
      label: string;
      value: string;
      context: string;
      isPlaceholder?: boolean;
    }[];
    milestones: {
      id: string;
      title: string;
      category: string;
      description: string;
      status: string;
    }[];
  };
}

export const defaultPersonalData: PersonalData = {
  name: "Aarush Roy",
  monogram: "AR",
  greeting: "Hello, I'm",
  role: "Computer Science Student & Developer",
  degree: "B.Tech in Computer Science and Engineering (Core)",
  institution: "Kalinga Institute of Industrial Technology (KIIT)",
  location: "Bhubaneswar, India",
  email: "aarushroy2023@gmail.com",
  githubUrl: "https://github.com/Aarushroy2007",
  secondaryGithubUrl: "https://github.com/Rikverse",
  linkedinUrl: "https://linkedin.com/in/aarushroy",
  leetcodeUrl: "https://leetcode.com/u/Aarush2025/",
  heroSummary:
    "Undergraduate Computer Science Engineering student at KIIT focused on architecting thoughtful web applications, mastering algorithmic problem solving, and building creative digital products.",
  interests: [
    "Software Development",
    "Web Development",
    "Data Structures & Algorithms",
    "Problem Solving",
    "Artificial Intelligence",
    "Creative Digital Products",
  ],
  about: {
    kicker: "01. Identity & Perspective",
    headline: "Engineering software with structural clarity and creative intent.",
    introduction:
      "I am Aarush Roy, a Computer Science and Engineering student driven by curiosity for how foundational systems and human-centered interfaces intersect. My work balances algorithmic discipline with expressive frontend craftsmanship.",
    academicBackground:
      "Currently pursuing a Bachelor of Technology (B.Tech) in Computer Science and Engineering (Core) at Kalinga Institute of Industrial Technology (KIIT). My coursework centers on data structures, core algorithms, object-oriented systems, and software design.",
    developmentInterests:
      "From interactive React applications and responsive user interfaces to intelligent AI-agent workflows, I enjoy building tools that turn complex workflows into intuitive digital experiences.",
    learningPhilosophy:
      "I believe in learning by building from first principles—understanding not just how a framework operates on the surface, but why underlying data structures, state patterns, and performance constraints behave the way they do.",
    futureGoals:
      "Seeking opportunities to contribute to high-impact software engineering teams, expand into scalable full-stack and AI-driven architectures, and continuously refine my craft as a product-minded developer.",
    editorialImage: "/src/assets/images/about_editorial_visual_1795890439296.jpg",
    editorialCaption: "Structural Study — Algorithmic Precision & Digital Architecture",
  },
  codingJourney: {
    summary:
      "A structured overview of my data structures, algorithmic problem-solving discipline, and foundational computer science progression across core languages.",
    primaryLanguages: ["C", "Java", "Python", "JavaScript"],
    topicsStudied: [
      "Arrays & Hashing",
      "Linked Lists & Pointers",
      "Stacks & Queues",
      "Trees & Binary Search Trees",
      "Graphs & Traversal Algorithms",
      "Recursion & Backtracking",
      "Sorting & Searching",
      "Dynamic Programming Foundations",
      "Time & Space Complexity (Big-O)",
      "Object-Oriented Programming",
    ],
    metrics: [
      {
        id: "problems-solved",
        label: "Problems Solved",
        value: "95",
        context: "Across LeetCode (@Aarush2025) and coding practice platforms.",
        isPlaceholder: false,
      },
      {
        id: "core-languages",
        label: "Core Languages",
        value: "04",
        context: "C · Java · Python · JavaScript.",
        isPlaceholder: false,
      },
      {
        id: "topics-explored",
        label: "Topics Explored",
        value: "29",
        context: "Arrays, Linked Lists, Trees, Graphs, Dynamic Programming and more.",
        isPlaceholder: false,
      },
      {
        id: "coding-milestones",
        label: "Achievements",
        value: "[ADD: Contest Ranking / Milestone]",
        context: "Earned LeetCode 50 Days Badge 2026 · 54 active days.",
        isPlaceholder: true,
      },
    ],
    milestones: [
      {
        id: "m-1",
        title: "Core Memory & Pointer Mastery in C",
        category: "Foundations",
        description:
          "Implemented custom linked lists, stack frames, and dynamic memory allocation routines in C to understand low-level execution.",
        status: "Completed",
      },
      {
        id: "m-2",
        title: "Object-Oriented Data Structures in Java",
        category: "Algorithms",
        description:
          "Built modular tree traversals, graph representations, and collection abstractions using Java OOP principles.",
        status: "Active Practice",
      },
      {
        id: "m-3",
        title: "Algorithmic Problem Solving on LeetCode",
        category: "Competitive & DSA",
        description:
          "Consistently analyzing time-space tradeoffs across search, recursion, and dynamic programming challenges.",
        status: "Ongoing",
      },
      {
        id: "m-4",
        title: "Applied AI & Graph Orchestration Logic",
        category: "Applied CS",
        description:
          "Translating directed acyclic graph (DAG) concepts into real-world workflow automation inside FlowPilot.",
        status: "In Progress",
      },
    ],
  },
};
