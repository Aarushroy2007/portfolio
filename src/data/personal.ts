import { VERIFIED_LEETCODE_SNAPSHOT } from "./leetcode";
import { deriveLeetCodeSummary, leetCodeSolvedIn } from "./codingStats";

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
  aboutIntro: {
    photo: string;
    photo600: string;
    alt: string;
    heading: string;
    paragraphs: string[];
  };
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

const leetCodeSummary = deriveLeetCodeSummary(VERIFIED_LEETCODE_SNAPSHOT);
const cSolvedCount = leetCodeSolvedIn(VERIFIED_LEETCODE_SNAPSHOT, "C");
const javaSolvedCount = leetCodeSolvedIn(VERIFIED_LEETCODE_SNAPSHOT, "Java");
const firstBadgeName = VERIFIED_LEETCODE_SNAPSHOT.badges[0]?.displayName;
const acceptanceRateClause =
  VERIFIED_LEETCODE_SNAPSHOT.acceptanceRate !== null
    ? ` with a ${VERIFIED_LEETCODE_SNAPSHOT.acceptanceRate.toFixed(1)}% acceptance rate`
    : "";
const earnedBadgeClause = firstBadgeName
  ? ` and earned the ${firstBadgeName}`
  : "";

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
  linkedinUrl: "",
  leetcodeUrl: "https://leetcode.com/u/Aarush2025/",
  heroSummary:
    "Undergraduate B.Tech Computer Science and Engineering (Core) student at KIIT building interactive web applications, practicing data structures and algorithms, and exploring AI-assisted workflows.",
  interests: [
    "Software Engineering",
    "Web Development",
    "Data Structures & Algorithms",
    "Problem Solving",
    "AI Workflows",
    "Interactive Web Applications",
  ],
  aboutIntro: {
    photo: "/src/assets/images/aarush-roy.webp",
    photo600: "/src/assets/images/aarush-roy-600.webp",
    alt: "Portrait of Aarush Roy",
    heading: "Aarush Roy — CSE Undergraduate & Software Developer",
    paragraphs: [
      "I am Aarush Roy, an undergraduate Computer Science and Engineering student at KIIT learning software engineering by building real web projects and practicing algorithmic problem solving.",
      "[ADD: 2-3 sentences about who you are, what you enjoy building and what drives you]",
    ],
  },
  about: {
    kicker: "01. Identity & Perspective",
    headline: "Building web applications and strengthening core computer science foundations.",
    introduction:
      "I am Aarush Roy, an undergraduate Computer Science and Engineering student at KIIT learning software engineering by building real web projects and practicing algorithmic problem solving.",
    academicBackground:
      "Currently pursuing a Bachelor of Technology (B.Tech) in Computer Science and Engineering (Core) at Kalinga Institute of Industrial Technology (KIIT), after completing my schooling across Tarakeswar, Rishra, and Serampore. My academic focus centers on data structures, algorithms, object-oriented programming, and core computer science fundamentals.",
    developmentInterests:
      "I enjoy building responsive frontend and full-stack web applications with React, TypeScript, and Tailwind CSS—ranging from atmospheric intelligence dashboards (Mausam) and digital library systems (Athenaeum) to interactive AI workflow prototypes (FlowPilot).",
    learningPhilosophy:
      "I learn best by pairing structured problem solving in Java, C, and Python on LeetCode (@Aarush2025) with hands-on project development across my GitHub profiles (@Aarushroy2007 and @Rikverse).",
    futureGoals:
      "Continuously improving my grasp of data structures, algorithms, and full-stack web architecture while building practical software and preparing for software engineering internships.",
    editorialImage: "/src/assets/images/kiit_logo.svg",
    editorialCaption: "Kalinga Institute of Industrial Technology (KIIT) — School of Computer Engineering",
  },
  codingJourney: {
    summary:
      "A structured overview of my data structures and algorithmic problem-solving practice on LeetCode (@Aarush2025) and core computer science progression.",
    primaryLanguages: ["Java", "C", "Python", "JavaScript"],
    topicsStudied: [
      "Arrays & Hashing",
      "Strings & Two Pointers",
      "Sorting & Binary Search",
      "Linked Lists & Pointers",
      "Dynamic Programming",
      "Greedy Algorithms",
      "Recursion & Backtracking",
      "Trees & Graph Traversals",
      "Bit Manipulation",
      "Object-Oriented Programming",
    ],
    metrics: [
      {
        id: "problems-solved",
        label: "Problems Solved",
        value: leetCodeSummary["problems-solved"].value,
        context: leetCodeSummary["problems-solved"].description,
        isPlaceholder: false,
      },
      {
        id: "core-languages",
        label: "Core Languages",
        value: leetCodeSummary["core-languages"].value,
        context: leetCodeSummary["core-languages"].description,
        isPlaceholder: false,
      },
      {
        id: "topics-explored",
        label: "DSA Topics",
        value: leetCodeSummary["topics-explored"].value,
        context: leetCodeSummary["topics-explored"].description,
        isPlaceholder: false,
      },
      {
        id: "coding-milestones",
        label: "LeetCode Badge",
        value: leetCodeSummary["coding-milestones"].value,
        context: leetCodeSummary["coding-milestones"].description,
        isPlaceholder: false,
      },
    ],
    milestones: [
      {
        id: "m-1",
        title: "Procedural Programming & Pointers in C",
        category: "Foundations",
        description: `Practiced arrays, pointers, linked lists, and memory fundamentals in C across university coursework and ${cSolvedCount} solved LeetCode problems.`,
        status: "Completed",
      },
      {
        id: "m-2",
        title: "Object-Oriented Data Structures in Java",
        category: "Algorithms",
        description: `Primary language for algorithmic problem solving on LeetCode with ${javaSolvedCount} accepted solutions across arrays, strings, hashing, sorting, and dynamic programming.`,
        status: "Active Practice",
      },
      {
        id: "m-3",
        title: `Consistent Problem Solving on LeetCode (@${VERIFIED_LEETCODE_SNAPSHOT.username})`,
        category: "Competitive & DSA",
        description: `Solved ${VERIFIED_LEETCODE_SNAPSHOT.totalSolved} problems (${VERIFIED_LEETCODE_SNAPSHOT.easySolved} Easy, ${VERIFIED_LEETCODE_SNAPSHOT.mediumSolved} Medium, ${VERIFIED_LEETCODE_SNAPSHOT.hardSolved} Hard)${acceptanceRateClause} across ${VERIFIED_LEETCODE_SNAPSHOT.totalSubmissions} submissions${earnedBadgeClause}.`,
        status: "Ongoing",
      },
      {
        id: "m-4",
        title: "Interactive Web & AI Workflow Projects",
        category: "Project Building",
        description:
          "Applying TypeScript, React, and Tailwind CSS to build and deploy web applications including Mausam, Athenaeum Digital Library, FlowPilot, and Remix AI Concept Lab.",
        status: "In Progress",
      },
    ],
  },
};
