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

export const defaultSkillCategories: SkillCategory[] = [
  {
    id: "languages",
    index: "01",
    title: "Programming Languages",
    subtitle: "Core computation & algorithmic implementation",
    description:
      "Languages used for data structures, system fundamentals, object-oriented programming, and scripting.",
    skills: [
      {
        id: "lang-c",
        name: "C",
        context: "Pointers, memory management & foundational data structures",
      },
      {
        id: "lang-java",
        name: "Java",
        context: "Object-oriented design, collections & algorithmic problem solving",
      },
      {
        id: "lang-python",
        name: "Python",
        context: "Rapid prototyping, AI workflows & automation scripting",
      },
      {
        id: "lang-js",
        name: "JavaScript (ES6+)",
        context: "Asynchronous web architecture, DOM manipulation & state logic",
      },
    ],
  },
  {
    id: "frontend",
    index: "02",
    title: "Frontend Engineering",
    subtitle: "Interactive user interfaces & modern web applications",
    description:
      "Crafting accessible, responsive, and motion-refined interfaces with component-driven architectures.",
    skills: [
      {
        id: "fe-html",
        name: "HTML5",
        context: "Semantic document structure & accessible web standards",
      },
      {
        id: "fe-css",
        name: "CSS3 & Tailwind CSS",
        context: "Responsive grid layouts, custom design systems & dark-first styling",
      },
      {
        id: "fe-js",
        name: "JavaScript / TypeScript",
        context: "Type-safe component state, custom hooks & event handling",
      },
      {
        id: "fe-react",
        name: "React",
        context: "Modular single-page applications, stateful views & interactive UI",
      },
    ],
  },
  {
    id: "backend-db",
    index: "03",
    title: "Backend & Database",
    subtitle: "Server-side architecture & persistent storage",
    description:
      "Server runtimes, systems programming, full-stack application rendering, and relational database querying.",
    skills: [
      {
        id: "be-node",
        name: "Node.js",
        context: "REST API routing, asynchronous server-side runtime & backend services",
      },
      {
        id: "be-rust",
        name: "Rust",
        context: "High-performance systems programming, memory safety & backend tooling",
      },
      {
        id: "be-react",
        name: "React",
        context: "Full-stack component architecture, server-integrated UI & API consumption",
      },
      {
        id: "be-sql",
        name: "SQL",
        context: "Relational database schema design, indexing & structured data querying",
      },
    ],
  },
  {
    id: "tools",
    index: "04",
    title: "Development Tools",
    subtitle: "Version control & engineering environment",
    description:
      "Daily toolchain for collaborative version control, debugging, and iterative software delivery.",
    skills: [
      {
        id: "tool-git",
        name: "Git",
        context: "Branching workflows, commit hygiene & version history management",
      },
      {
        id: "tool-github",
        name: "GitHub",
        context: "Repository hosting, project documentation & collaborative review",
      },
      {
        id: "tool-vscode",
        name: "VS Code",
        context: "Integrated debugging, linting & custom workspace configuration",
      },
    ],
  },
];
