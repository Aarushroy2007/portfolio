import { VERIFIED_LEETCODE_SNAPSHOT } from "./leetcode";
import { leetCodeSolvedIn } from "./codingStats";

export interface SkillItem {
  id: string;
  name: string;
  context: string;
  isPlaceholder?: boolean;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  skills: SkillItem[];
}

const javaSolvedCount = leetCodeSolvedIn(VERIFIED_LEETCODE_SNAPSHOT, "Java");
const cSolvedCount = leetCodeSolvedIn(VERIFIED_LEETCODE_SNAPSHOT, "C");

export const defaultSkillCategories: SkillCategory[] = [
  {
    id: "comfortable-with",
    index: "01",
    title: "Comfortable with",
    subtitle: "Core languages, web markup & daily workflow tools",
    description:
      "Technologies and tools backed by regular problem-solving practice on LeetCode (@Aarush2025) and completed web repositories across @Aarushroy2007 and @Rikverse.",
    skills: [
      {
        id: "cw-java",
        name: "Java",
        context: `${javaSolvedCount} accepted LeetCode solutions (@${VERIFIED_LEETCODE_SNAPSHOT.username}), object-oriented programming, and core DSA implementation.`,
      },
      {
        id: "cw-c",
        name: "C",
        context: `${cSolvedCount} accepted LeetCode solutions, pointers, arrays, linked lists, and foundational CSE coursework at KIIT.`,
      },
      {
        id: "cw-html-css",
        name: "HTML5 & CSS3",
        context: "Semantic markup, responsive layouts, and custom styling across Roy Family Tree, Score-card, Time-Table, and login-page.",
      },
      {
        id: "cw-js",
        name: "JavaScript (ES6+)",
        context: "DOM scripting, interactive browser state, and game logic in Team Connect Memory Game and Score-card.",
      },
      {
        id: "cw-git-github",
        name: "Git & GitHub",
        context: "Source control, repository management, and GitHub Pages / Vercel deployments across @Aarushroy2007 and @Rikverse.",
      },
      {
        id: "cw-vscode",
        name: "VS Code",
        context: "Primary code editor for development, debugging, and project management.",
      },
    ],
  },
  {
    id: "currently-learning",
    index: "02",
    title: "Currently learning",
    subtitle: "Modern web development & algorithmic problem solving",
    description:
      "Active areas of study and project building as a B.Tech CSE student at KIIT.",
    skills: [
      {
        id: "cl-react-ts",
        name: "React & TypeScript",
        context: "Component architecture, typed props/hooks, and state management used in Mausam, Athenaeum Digital Library, FlowPilot, and this portfolio.",
      },
      {
        id: "cl-tailwind",
        name: "Tailwind CSS",
        context: "Responsive grid layouts and dark/light theme styling across Vite + React web applications.",
      },
      {
        id: "cl-dsa",
        name: "Data Structures & Algorithms",
        context: `${VERIFIED_LEETCODE_SNAPSHOT.totalSolved} problems solved on LeetCode (${VERIFIED_LEETCODE_SNAPSHOT.easySolved} Easy, ${VERIFIED_LEETCODE_SNAPSHOT.mediumSolved} Medium, ${VERIFIED_LEETCODE_SNAPSHOT.hardSolved} Hard) spanning arrays, strings, hashing, sorting, two pointers, and dynamic programming.`,
      },
      {
        id: "cl-python",
        name: "Python",
        context: "Used for algorithmic scripting and problem solving on LeetCode (Python3).",
      },
      {
        id: "cl-node-express",
        name: "Node.js & Express",
        context: "Building REST API routes and backend server entry points in chatbot and full-stack Vite applications.",
      },
    ],
  },
  {
    id: "exploring",
    index: "03",
    title: "Exploring",
    subtitle: "AI integrations, interactive visualization & motion",
    description:
      "Libraries and concepts currently being explored through prototype builds and experiments.",
    skills: [
      {
        id: "ex-gemini",
        name: "Gemini GenAI SDK & AI Workflows",
        context: "Exploring LLM API integration and human-in-the-loop agent workflow prototypes in FlowPilot, WCC-coders, Operon, and CodeLens.",
      },
      {
        id: "ex-motion-gsap",
        name: "GSAP ScrollTrigger & Motion",
        context: "Scroll-driven section reveals, timeline progress animations, and spring-based UI interactions in this portfolio.",
      },
      {
        id: "ex-dataviz",
        name: "Interactive Visualization (Recharts, React Flow, KaTeX)",
        context: "Experimenting with charts, node graphs, and formula rendering in Mausam, FlowPilot, and Remix AI Concept Lab.",
      },
    ],
  },
];
