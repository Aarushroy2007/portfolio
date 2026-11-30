export interface ProjectEntry {
  id: string;
  index: string;
  title: string;
  category: string;
  status: "In Development" | "Active Prototype" | "Live Release" | "Editable Placeholder";
  year: string;
  shortDescription: string;
  detailedOverview: string;
  architectureHighlights: string[];
  technologies: string[];
  image: string;
  githubUrl: string;
  liveUrl: string;
  featured?: boolean;
}

export const defaultProjects: ProjectEntry[] = [
  {
    id: "flowpilot",
    index: "01",
    title: "FlowPilot",
    category: "AI Workflow Automation",
    status: "In Development",
    year: "2026",
    shortDescription:
      "Workflow automation and AI-agent orchestration application designed to streamline multi-step digital tasks through modular node pipelines.",
    detailedOverview:
      "FlowPilot explores how autonomous AI agents and deterministic rules can work together inside an intuitive visual interface. Built to connect task triggers, intelligent processing steps, and structured outputs without complex boilerplate.",
    architectureHighlights: [
      "Modular task-pipeline architecture for chaining multi-step workflow nodes",
      "Interactive visual dashboard with clear execution state inspection",
      "Configurable agent prompt templates and structured output routing",
      "Editable placeholder links ready for your live deployment and repository URL",
    ],
    technologies: ["React", "TypeScript", "Vite", "AI Agent Workflows", "Tailwind CSS"],
    image: "/src/assets/images/project_flowpilot_preview_1795890439163.jpg",
    githubUrl: "https://github.com/Aarushroy2007/FLOW-PILOT",
    liveUrl: "",
    featured: true,
  },
  {
    id: "roy-family-tree",
    index: "02",
    title: "Roy Family Tree",
    category: "Interactive Web Application",
    status: "Active Prototype",
    year: "2026",
    shortDescription:
      "Interactive genealogy and family lineage web application featuring hierarchical tree visualization, member profiles, and archival storytelling.",
    detailedOverview:
      "Designed to preserve and explore multi-generational family history through a clean, navigable digital interface. Combines hierarchical tree data structures with accessible profile cards and responsive pan-and-browse interactions.",
    architectureHighlights: [
      "Hierarchical tree data modeling for multi-generational lineage relationships",
      "Interactive node inspection with biographical details and milestone records",
      "Responsive layout engineered for both desktop exploration and mobile viewing",
      "Clean separation between structured family data and presentation components",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Tree Data Structures"],
    image: "/src/assets/images/project_family_tree_preview_1795890437327.jpg",
    githubUrl: "https://github.com/Rikverse/roy-family-wheel",
    liveUrl: "https://rikverse.github.io/roy-family-wheel/",
    featured: false,
  },
  {
    id: "personal-portfolio",
    index: "03",
    title: "Personal Portfolio & Digital Identity",
    category: "Creative Frontend Engineering",
    status: "Live Release",
    year: "2026",
    shortDescription:
      "Bespoke developer portfolio engineered with React, TypeScript, Tailwind CSS, and GSAP ScrollTrigger, integrated with live dual-profile GitHub REST API aggregation.",
    detailedOverview:
      "A dark-first editorial developer portfolio crafted to showcase software engineering progression, live multi-account GitHub repositories (@Aarushroy2007 and @Rikverse), algorithmic problem solving, and interactive frontend craftsmanship.",
    architectureHighlights: [
      "Live GitHub REST API integration combining and deduplicating repositories across @Aarushroy2007 and @Rikverse",
      "GSAP & ScrollTrigger animation architecture with prefers-reduced-motion compliance",
      "Data-driven modular architecture decoupling personal data from UI presentation",
      "Dual-theme (Dark Obsidian & Crisp Editorial Light) surface contrast system",
    ],
    technologies: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "GSAP ScrollTrigger", "GitHub REST API"],
    image: "/src/assets/images/project_portfolio_preview_1795890438882.jpg",
    githubUrl: "https://github.com/Aarushroy2007/portfolio",
    liveUrl: "https://portfolio-phi-rosy-naxk1nm8m0.vercel.app/",
    featured: false,
  },
];
