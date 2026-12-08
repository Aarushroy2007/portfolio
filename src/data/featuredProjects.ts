import {
  FeaturedProjectMetadata,
  GitHubAccountConfig,
  GitHubRepository,
  ProjectDomainCategory,
} from "../types/github";

export const GITHUB_ACCOUNTS: GitHubAccountConfig[] = [
  {
    username: "Aarushroy2007",
    label: "Aarushroy2007",
    roleLabel: "Primary GitHub Profile",
    profileUrl: "https://github.com/Aarushroy2007",
  },
  {
    username: "Rikverse",
    label: "Rikverse",
    roleLabel: "Secondary GitHub Profile",
    profileUrl: "https://github.com/Rikverse",
  },
];

/**
 * Global toggle used by HomePage and GitHub archive to highlight verified live deployments.
 * The Projects page and Project Detail pages expose all curated projects (`ALL_CURATED_FEATURED_PROJECTS`)
 * with separated Domain Category and Project Status filters.
 */
export const SHOW_ONLY_LIVE_PROJECTS = true;

/**
 * Complete manifest of curated Featured Projects selected by their exact public GitHub repository `full_name`.
 */
export const ALL_CURATED_FEATURED_PROJECTS: FeaturedProjectMetadata[] = [
  {
    fullName: "Rikverse/SIH",
    displayTitle: "Mausam — Smart Weather Intelligence Platform",
    curatedSummary:
      "Smart weather and atmospheric intelligence web platform built for SIH 2026 by Team Algnite. Provides location-based insights for weather, AQI, UV index, humidity, wind, pollen, sea conditions, tides, and soil moisture in one interface.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Recharts",
      "India SVG Maps",
      "Vite",
    ],
    verifiedLiveUrl: "https://mausamgovt.vercel.app/",
    category: "LIVE",
    domainCategory: "Data & Research",
    previewImage: "/screenshots/mausam.webp",
    documentedContribution:
      "Built for Smart India Hackathon (SIH) 2026 by Team Algnite and published under @Rikverse—engineering the React + TypeScript multi-parameter dashboard, interactive India SVG map view, and Recharts telemetry panels.",
    architectureHighlights: [
      "Multi-parameter atmospheric dashboard covering AQI, UV index, tides, and soil moisture",
      "Interactive geospatial visualization across Indian regions using @svg-maps/india",
      "Data visualization charts built with Recharts and responsive Tailwind CSS components",
      "Verified live production deployment hosted on Vercel (https://mausamgovt.vercel.app/)",
    ],
    caseStudy: {
      overview:
        "Mausam is a smart weather and atmospheric intelligence web platform built for Smart India Hackathon (SIH) 2026 by Team Algnite. It consolidates regional weather forecasts, air quality (AQI), UV index, humidity, wind, pollen, marine sea conditions, tidal cycles, and agricultural soil moisture into a single responsive web interface.",
      problem:
        "Environmental, marine, and agricultural weather metrics are frequently fragmented across separate regional bulletins and single-purpose tools, making it difficult to inspect correlated atmospheric conditions for a location at a glance.",
      approach:
        "Designed a unified React and TypeScript dashboard combining interactive regional selection across India (@svg-maps/india) with synchronized Recharts visualizations and modular telemetry cards.",
      technicalArchitecture: [
        "Multi-parameter atmospheric dashboard covering AQI, UV index, tides, and soil moisture",
        "Interactive geospatial visualization across Indian regions using @svg-maps/india",
        "Data visualization charts built with Recharts and responsive Tailwind CSS components",
        "Verified live production deployment hosted on Vercel (https://mausamgovt.vercel.app/)",
      ],
      keyFeatures: [
        "Location-based atmospheric insights for weather, AQI, UV index, humidity, wind, and pollen",
        "Specialized marine and agricultural telemetry panels for sea conditions, tides, and soil moisture",
        "Interactive state-by-state geospatial map selection powered by @svg-maps/india",
        "Responsive multi-metric time-series charts built with Recharts and Tailwind CSS",
      ],
      myContribution:
        "Built for Smart India Hackathon (SIH) 2026 by Team Algnite and published under @Rikverse—engineering the React + TypeScript multi-parameter dashboard, interactive India SVG map view, and Recharts telemetry panels.",
    },
  },
  {
    fullName: "Aarushroy2007/DIGITAL-LIBRARY",
    displayTitle: "Athenaeum Digital Library System",
    curatedSummary:
      "Institutional digital library web application featuring database-backed catalog search, physical accession tracking, patron loans, holds management, a librarian command console, and a distraction-free Digital Reading Room.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Express",
      "Motion",
      "Vite",
    ],
    verifiedLiveUrl: "https://test-library-ten.vercel.app/",
    category: "LIVE",
    domainCategory: "Web Development",
    previewImage: "/screenshots/digital-library.webp",
    documentedContribution:
      "Individually designed and developed by Aarush Roy under @Aarushroy2007, covering the catalog search interface, circulation workflows, Librarian Command Console, and Digital Reading Room.",
    architectureHighlights: [
      "Catalog search with physical accession tracking and patron loan state management",
      "Librarian Command Console for managing holds, circulation, and inventory",
      "Distraction-free Digital Reading Room interface for long-form document reading",
      "Verified live production deployment hosted on Vercel (https://test-library-ten.vercel.app/)",
    ],
    caseStudy: {
      overview:
        "Athenaeum Digital Library System is an institutional library management and digital reading web application combining physical accession tracking, patron loan and hold workflows, an administrative Librarian Command Console, and a dedicated Digital Reading Room.",
      problem:
        "Traditional library interfaces often separate physical catalog circulation from digital reading rooms, creating friction for both patrons searching for holdings and librarians managing accession records and holds.",
      approach:
        "Architected a full-stack React, TypeScript, and Express web application that unifies catalog discovery, real-time loan/hold state transitions, administrative circulation controls, and a typography-focused Digital Reading Room.",
      technicalArchitecture: [
        "Catalog search with physical accession tracking and patron loan state management",
        "Librarian Command Console for managing holds, circulation, and inventory",
        "Distraction-free Digital Reading Room interface for long-form document reading",
        "Verified live production deployment hosted on Vercel (https://test-library-ten.vercel.app/)",
      ],
      keyFeatures: [
        "Multi-filter catalog search with physical accession numbers and copy availability tracking",
        "Patron loan checkout, return, and reservation hold workflows",
        "Librarian Command Console for circulation oversight and inventory management",
        "Distraction-free Digital Reading Room for long-form reading in the browser",
      ],
      myContribution:
        "Individually designed and developed by Aarush Roy under @Aarushroy2007, covering the catalog search interface, circulation workflows, Librarian Command Console, and Digital Reading Room.",
    },
  },
  {
    fullName: "Aarushroy2007/FLOW-PILOT",
    displayTitle: "FlowPilot — AI Business Process Automation Platform",
    curatedSummary:
      "AI-powered business process automation web application featuring human-in-the-loop approval checkpoints, a visual node-based workflow builder, agent management views, and operational analytics.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "React Flow (@xyflow/react)",
      "Recharts",
      "Gemini GenAI SDK",
    ],
    verifiedLiveUrl: null,
    category: "WORKING",
    domainCategory: "AI & Automation",
    previewImage: "/src/assets/images/project_flowpilot_preview_1795890439163.webp",
    fallbackPreviewImage:
      "/src/assets/images/project_flowpilot_preview_1795890439163.webp",
    documentedContribution:
      "Individually developed by Aarush Roy under @Aarushroy2007—building the @xyflow/react node graph editor, human-in-the-loop approval checkpoints, and Gemini GenAI SDK integration.",
    architectureHighlights: [
      "Visual directed workflow builder powered by @xyflow/react with step inspection",
      "Dedicated human-in-the-loop Approvals, Agents, Activity, and Analytics workspaces",
      "Full-stack React, TypeScript, and Express implementation integrated with @google/genai",
    ],
    caseStudy: {
      overview:
        "FlowPilot is an AI-powered business process automation workspace that combines a visual node-based workflow builder (@xyflow/react) with explicit human-in-the-loop approval gates, agent management views, and Recharts operational telemetry.",
      problem:
        "Automated AI pipelines frequently execute end-to-end without giving operators a clear visual graph of workflow dependencies or structured checkpoints to review and approve sensitive steps.",
      approach:
        "Built a directed-graph workflow canvas using @xyflow/react paired with dedicated Approvals, Agents, Activity, and Analytics workspaces backed by React, TypeScript, Express, and the Gemini GenAI SDK.",
      technicalArchitecture: [
        "Visual directed workflow builder powered by @xyflow/react with step inspection",
        "Dedicated human-in-the-loop Approvals, Agents, Activity, and Analytics workspaces",
        "Full-stack React, TypeScript, and Express implementation integrated with @google/genai",
      ],
      keyFeatures: [
        "Interactive node-and-edge workflow builder powered by React Flow (@xyflow/react)",
        "Human-in-the-loop approval queue for reviewing and authorizing pending agent actions",
        "Dedicated workspaces for Agent configuration, execution Activity logs, and Recharts analytics",
      ],
      myContribution:
        "Individually developed by Aarush Roy under @Aarushroy2007—building the @xyflow/react node graph editor, human-in-the-loop approval checkpoints, and Gemini GenAI SDK integration.",
    },
  },
  {
    fullName: "Rikverse/Data-forge",
    displayTitle: "Remix AI Concept Lab — Recurrent Latent Reasoning & BDH",
    curatedSummary:
      "Interactive AI educational laboratory designed to make frontier AI concepts click—exploring Recurrent Latent Reasoning and Dragon Hatchling (BDH/BDH-CQ) with interactive experiments, formula rendering, and progress tracking.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "KaTeX",
      "Motion",
      "Vite",
    ],
    verifiedLiveUrl: "https://data-forge-cyan.vercel.app/",
    category: "LIVE",
    domainCategory: "Data & Research",
    previewImage: "/screenshots/data-forge.webp",
    documentedContribution:
      "Developed and published under @Rikverse—implementing the interactive concept simulations, KaTeX mathematical formula rendering, and experiment notebook cells.",
    architectureHighlights: [
      "Interactive concept simulations with notebook cells, experiments, and quiz progress tracking",
      "Integrated KaTeX mathematical typesetting for clean equation and state rendering",
      "Verified live production deployment hosted on Vercel (https://data-forge-cyan.vercel.app/)",
    ],
    caseStudy: {
      overview:
        "Remix AI Concept Lab is an interactive educational web laboratory built to make frontier AI research concepts—specifically Recurrent Latent Reasoning and Dragon Hatchling (BDH/BDH-CQ) architectures—intuitive through hands-on browser experiments.",
      problem:
        "Advanced AI architecture papers rely heavily on static equations and abstract state diagrams, making it hard for students and engineers to build intuition for latent state recurrence and quantization dynamics.",
      approach:
        "Engineered an interactive concept laboratory in React and TypeScript that pairs KaTeX mathematical typesetting with live runnable experiment cells, visual state transitions, and quiz progress tracking.",
      technicalArchitecture: [
        "Interactive concept simulations with notebook cells, experiments, and quiz progress tracking",
        "Integrated KaTeX mathematical typesetting for clean equation and state rendering",
        "Verified live production deployment hosted on Vercel (https://data-forge-cyan.vercel.app/)",
      ],
      keyFeatures: [
        "Interactive simulations for Recurrent Latent Reasoning and Dragon Hatchling (BDH/BDH-CQ)",
        "Notebook-style experiment cells with adjustable parameters and immediate visual feedback",
        "Crisp mathematical notation and state equations rendered via KaTeX",
        "Structured concept checkpoints and quiz progress tracking",
      ],
      myContribution:
        "Developed and published under @Rikverse—implementing the interactive concept simulations, KaTeX mathematical formula rendering, and experiment notebook cells.",
    },
  },
  {
    fullName: "Aarushroy2007/WCC-coders",
    displayTitle: "AI Agent Workflow Platform",
    curatedSummary:
      "Intelligent AI agent orchestration platform designed around 'Autonomy with Accountability'—executing multi-step tasks while providing a transparent view of active reasoning, completed steps, and user intervention controls.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Gemini GenAI SDK",
      "Express",
      "Motion",
    ],
    verifiedLiveUrl: null,
    category: "WORKING",
    domainCategory: "AI & Automation",
    documentedContribution:
      "Developed under @Aarushroy2007—architecting the transparent multi-step reasoning pipeline, user intervention checkpoints, and Express + Gemini GenAI SDK integration.",
    architectureHighlights: [
      "Transparent multi-step agent task pipeline showing active reasoning and intervention checkpoints",
      "Human-in-the-loop approval workflow preventing black-box execution",
      "TypeScript, React, and Express architecture powered by @google/genai",
    ],
    caseStudy: {
      overview:
        "AI Agent Workflow Platform is an agent orchestration web application built around the principle of 'Autonomy with Accountability', exposing multi-step agent reasoning and human intervention controls in real time.",
      problem:
        "Autonomous AI agents often act as black boxes where users cannot inspect intermediate reasoning steps or pause execution before side effects occur.",
      approach:
        "Constructed a transparent task pipeline in React, TypeScript, and Express that surfaces each reasoning step, tracks verification status, and pauses at user intervention checkpoints.",
      technicalArchitecture: [
        "Transparent multi-step agent task pipeline showing active reasoning and intervention checkpoints",
        "Human-in-the-loop approval workflow preventing black-box execution",
        "TypeScript, React, and Express architecture powered by @google/genai",
      ],
      keyFeatures: [
        "Step-by-step agent execution log displaying active reasoning and completed milestones",
        "Interactive human-in-the-loop intervention and approval controls",
        "Full-stack TypeScript, React, and Express integration with @google/genai",
      ],
      myContribution:
        "Developed under @Aarushroy2007—architecting the transparent multi-step reasoning pipeline, user intervention checkpoints, and Express + Gemini GenAI SDK integration.",
    },
  },
  {
    fullName: "Rikverse/operon",
    displayTitle: "Operon — Multi-Agent Autonomous Operations Platform",
    curatedSummary:
      "Multi-agent operations web platform ('Autonomous Operations, Under Human Control') for Support, Finance, HR, and Operations workflows with human-in-the-loop governance and analytics charts.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Recharts",
      "JSZip",
      "Gemini GenAI SDK",
    ],
    verifiedLiveUrl: null,
    category: "WORKING",
    domainCategory: "AI & Automation",
    documentedContribution:
      "Developed under @Rikverse—building the cross-department Support, Finance, HR, and Operations workspaces, Recharts telemetry views, and JSZip archive export.",
    architectureHighlights: [
      "Cross-department operational views covering Support, Finance, HR, and Operations",
      "Interactive analytics charting with Recharts and client-side archive packaging via JSZip",
      "Express backend configuration integrated with @google/genai",
    ],
    caseStudy: {
      overview:
        "Operon ('Autonomous Operations, Under Human Control') is a multi-agent operations platform coordinating Support, Finance, HR, and Operations workflows under human governance.",
      problem:
        "Departmental automation tools rarely share a unified governance layer, making it difficult to monitor multi-agent activity across Support, Finance, HR, and Operations from one console.",
      approach:
        "Engineered a multi-department operations interface in React and TypeScript with human governance controls, Recharts performance charts, client-side JSZip packaging, and Express + Gemini GenAI SDK routes.",
      technicalArchitecture: [
        "Cross-department operational views covering Support, Finance, HR, and Operations",
        "Interactive analytics charting with Recharts and client-side archive packaging via JSZip",
        "Express backend configuration integrated with @google/genai",
      ],
      keyFeatures: [
        "Dedicated operational workspaces for Support, Finance, HR, and Operations",
        "Human-in-the-loop governance controls for multi-agent task supervision",
        "Interactive Recharts analytics and client-side archive export powered by JSZip",
      ],
      myContribution:
        "Developed under @Rikverse—building the cross-department Support, Finance, HR, and Operations workspaces, Recharts telemetry views, and JSZip archive export.",
    },
  },
  {
    fullName: "Rikverse/tiral",
    displayTitle: "CodeLens — Developer Code Comprehension & Debugging App",
    curatedSummary:
      "Beginner-friendly developer productivity web application ('Don't just run your code. Understand it.') that explains code line-by-line, diagnoses syntax and logic errors with root-cause context, and supports archive export.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "JSZip",
      "Gemini GenAI SDK",
      "Express",
    ],
    verifiedLiveUrl: null,
    category: "WORKING",
    domainCategory: "Experiments",
    documentedContribution:
      "Developed under @Rikverse—creating the line-by-line code explanation workspace, root-cause error diagnostics view, and JSZip project archive inspector.",
    architectureHighlights: [
      "Line-by-line code comprehension and root-cause debugging workspace for learners",
      "Client-side project archive inspection and export powered by JSZip",
      "React, TypeScript, Tailwind CSS, and Express stack with @google/genai",
    ],
    caseStudy: {
      overview:
        "CodeLens ('Don't just run your code. Understand it.') is a developer comprehension and debugging web application designed to help learners understand source code line-by-line and diagnose syntax or logic bugs from first principles.",
      problem:
        "New programmers often rely on quick fixes without understanding why an error occurred or how individual lines of code interact across a file.",
      approach:
        "Built an interactive code inspection workspace using React, TypeScript, Express, JSZip, and the Gemini GenAI SDK that pairs line-by-line explanations with structured root-cause error diagnostics.",
      technicalArchitecture: [
        "Line-by-line code comprehension and root-cause debugging workspace for learners",
        "Client-side project archive inspection and export powered by JSZip",
        "React, TypeScript, Tailwind CSS, and Express stack with @google/genai",
      ],
      keyFeatures: [
        "Line-by-line code breakdown and plain-language execution walkthroughs",
        "Root-cause syntax and logic error diagnosis with actionable fix context",
        "Client-side project archive loading and export powered by JSZip",
      ],
      myContribution:
        "Developed under @Rikverse—creating the line-by-line code explanation workspace, root-cause error diagnostics view, and JSZip project archive inspector.",
    },
  },
  {
    fullName: "Aarushroy2007/portfolio",
    displayTitle: "Aarush Roy — Personal Developer Portfolio",
    curatedSummary:
      "Personal developer portfolio engineered with React 19, TypeScript, Tailwind CSS v4, GSAP ScrollTrigger, and Motion—integrating live dual-profile GitHub REST API aggregation and LeetCode statistics.",
    technologies: [
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "GSAP ScrollTrigger",
      "Motion",
      "GitHub REST API",
    ],
    verifiedLiveUrl: "https://portfolio-phi-rosy-naxk1nm8m0.vercel.app/",
    category: "LIVE",
    domainCategory: "Web Development",
    previewImage: "/screenshots/portfolio.webp",
    fallbackPreviewImage:
      "/src/assets/images/project_portfolio_preview_1795890438882.webp",
    documentedContribution:
      "Individually designed, engineered, and maintained by Aarush Roy (@Aarushroy2007)—covering the dual-theme Studio Light system, live GitHub & LeetCode data pipelines, and custom cursor engine.",
    architectureHighlights: [
      "Live paginated GitHub REST API client merging @Aarushroy2007 and @Rikverse repositories",
      "Dual-theme design system with GSAP scroll animations and spring-driven floating cursor target",
      "Verified live deployments on Vercel (https://portfolio-phi-rosy-naxk1nm8m0.vercel.app/) and GitHub Pages (https://aarushroy2007.github.io/portfolio/)",
    ],
    caseStudy: {
      overview:
        "This personal developer portfolio presents Aarush Roy's software engineering projects, dual-profile GitHub repositories (@Aarushroy2007 and @Rikverse), LeetCode problem-solving analytics, and academic progression at KIIT in a cohesive editorial interface.",
      problem:
        "Static portfolio templates quickly become outdated as new repositories are pushed or more LeetCode problems are solved, and often fail to verify whether external demo links are genuinely reachable.",
      approach:
        "Engineered a React 19 and TypeScript application with live dual-profile GitHub REST API aggregation, deployment verification rules, a single-source-of-truth LeetCode data pipeline, GSAP ScrollTrigger reveals, and a state-based custom cursor engine.",
      technicalArchitecture: [
        "Live paginated GitHub REST API client merging @Aarushroy2007 and @Rikverse repositories",
        "Dual-theme design system with GSAP scroll animations and spring-driven floating cursor target",
        "Verified live deployments on Vercel (https://portfolio-phi-rosy-naxk1nm8m0.vercel.app/) and GitHub Pages (https://aarushroy2007.github.io/portfolio/)",
      ],
      keyFeatures: [
        "Live multi-account GitHub repository aggregation and deployment verification",
        "Real-time LeetCode analytics ledger with pure SVG + CSS orbital difficulty visualization",
        "Warm Studio Light dual-theme system with route-gliding orbital geometry",
        "Framework-agnostic state-based cursor engine and reduced-motion-safe GSAP animations",
      ],
      myContribution:
        "Individually designed, engineered, and maintained by Aarush Roy (@Aarushroy2007)—covering the dual-theme Studio Light system, live GitHub & LeetCode data pipelines, and custom cursor engine.",
    },
  },
  {
    fullName: "Rikverse/roy-family-wheel",
    displayTitle: "Roy Family Tree & Lineage Visualizer",
    curatedSummary:
      "Interactive family tree and genealogy web application presenting multi-generational lineage connections in a clean, navigable browser interface.",
    technologies: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
    verifiedLiveUrl: "https://rikverse.github.io/roy-family-wheel/",
    category: "LIVE",
    domainCategory: "Web Development",
    previewImage: "/screenshots/family-tree.webp",
    fallbackPreviewImage:
      "/src/assets/images/project_family_tree_preview_1795890437327.webp",
    documentedContribution:
      "Individually created and published by Aarush Roy under @Rikverse—modeling the multi-generational family tree structure and interactive browser visualization.",
    architectureHighlights: [
      "Multi-generational family lineage structure rendered directly in the browser",
      "Custom CSS layout and responsive browser presentation",
      "Verified live deployment published via GitHub Pages (https://rikverse.github.io/roy-family-wheel/)",
    ],
    caseStudy: {
      overview:
        "Roy Family Tree & Lineage Visualizer is an interactive genealogy web application built to preserve and explore multi-generational family relationships directly in the browser.",
      problem:
        "Multi-generational family records are difficult to browse when stored as static documents without interactive branching or clear visual hierarchy.",
      approach:
        "Built a clean, zero-dependency HTML5, CSS3, and JavaScript web application that organizes family lineage data into a navigable hierarchical structure deployed on GitHub Pages.",
      technicalArchitecture: [
        "Multi-generational family lineage structure rendered directly in the browser",
        "Custom CSS layout and responsive browser presentation",
        "Verified live deployment published via GitHub Pages (https://rikverse.github.io/roy-family-wheel/)",
      ],
      keyFeatures: [
        "Interactive multi-generational family tree and lineage visualization",
        "Clean member relationship cards and branch navigation",
        "Lightweight vanilla HTML5, CSS3, and JavaScript implementation hosted on GitHub Pages",
      ],
      myContribution:
        "Individually created and published by Aarush Roy under @Rikverse—modeling the multi-generational family tree structure and interactive browser visualization.",
    },
  },
];

const NON_LIVE_EXCLUDED_FULL_NAMES = new Set([
  "aarushroy2007/flow-pilot",
  "aarushroy2007/wcc-coders",
  "rikverse/operon",
  "rikverse/tiral",
]);

export const CURATED_FEATURED_PROJECTS: FeaturedProjectMetadata[] =
  SHOW_ONLY_LIVE_PROJECTS
    ? ALL_CURATED_FEATURED_PROJECTS.filter(
        (p) =>
          Boolean(p.verifiedLiveUrl) &&
          !NON_LIVE_EXCLUDED_FULL_NAMES.has(p.fullName.toLowerCase())
      )
    : ALL_CURATED_FEATURED_PROJECTS;

/**
 * Default list of repository `full_name` identifiers selected for the Featured Projects showcase.
 */
export const DEFAULT_FEATURED_PROJECT_FULL_NAMES: string[] =
  ALL_CURATED_FEATURED_PROJECTS.map((p) => p.fullName);

/**
 * Infers the engineering domain category for any curated or live GitHub repository.
 */
export function inferProjectDomainCategory(
  repo: Pick<
    GitHubRepository,
    "full_name" | "domainCategory" | "category" | "technologies" | "description" | "name"
  >
): ProjectDomainCategory {
  if (repo.domainCategory) return repo.domainCategory;

  const curated = ALL_CURATED_FEATURED_PROJECTS.find(
    (c) => c.fullName.toLowerCase() === repo.full_name.toLowerCase()
  );
  if (curated) return curated.domainCategory;

  if (repo.category === "EXPERIMENTAL") return "Experiments";

  const combinedText = `${repo.name} ${repo.description || ""} ${repo.technologies.join(" ")}`.toLowerCase();
  if (
    combinedText.includes("gemini") ||
    combinedText.includes("agent") ||
    combinedText.includes("chatbot") ||
    combinedText.includes("workflow") ||
    combinedText.includes("automation")
  ) {
    return "AI & Automation";
  }
  if (
    combinedText.includes("data") ||
    combinedText.includes("weather") ||
    combinedText.includes("recharts") ||
    combinedText.includes("katex") ||
    combinedText.includes("analytics")
  ) {
    return "Data & Research";
  }
  if (
    combinedText.includes("experiment") ||
    combinedText.includes("practice") ||
    combinedText.includes("time-table") ||
    combinedText.includes("login-page")
  ) {
    return "Experiments";
  }
  return "Web Development";
}

/**
 * Generates a deterministic, URL-safe route slug for any repository or featured project
 * (used for `/projects/:slug`).
 */
export function getProjectSlug(
  input: string | { name?: string; full_name?: string; fullName?: string }
): string {
  const fullName =
    typeof input === "string"
      ? input
      : input.full_name || input.fullName || input.name || "";
  const parts = fullName.split("/");
  const rawName = parts[parts.length - 1] || fullName;
  return rawName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Known deployment verification map based on HTTP inspection of homepage and GitHub Pages endpoints:
 * - Prevents self-referential GitHub profile URLs (e.g. `https://github.com/Aarushroy2007`) from being mislabeled as live deployments.
 * - Prevents Vercel authentication-gated URLs (e.g. `https://chatbot-rikverses-projects.vercel.app` and `https://portfolio-sih-8cf5.vercel.app`) from being mislabeled as public live demos.
 * - Excludes 404 GitHub Pages endpoints (e.g. `https://rikverse.github.io/ethics/`).
 */
export const KNOWN_VERIFIED_DEPLOYMENTS: Record<
  string,
  {
    verifiedLiveUrl: string | null;
    state: "verified-live" | "auth-gated" | "invalid-github-self-link" | "no-deployment";
    categoryOverride?: "LIVE" | "WORKING" | "IN DEVELOPMENT" | "EXPERIMENTAL" | "ARCHIVED";
  }
> = {
  "rikverse/sih": {
    verifiedLiveUrl: "https://mausamgovt.vercel.app/",
    state: "verified-live",
    categoryOverride: "LIVE",
  },
  "aarushroy2007/digital-library": {
    verifiedLiveUrl: "https://test-library-ten.vercel.app/",
    state: "verified-live",
    categoryOverride: "LIVE",
  },
  "rikverse/data-forge": {
    verifiedLiveUrl: "https://data-forge-cyan.vercel.app/",
    state: "verified-live",
    categoryOverride: "LIVE",
  },
  "aarushroy2007/portfolio": {
    verifiedLiveUrl: "https://portfolio-phi-rosy-naxk1nm8m0.vercel.app/",
    state: "verified-live",
    categoryOverride: "LIVE",
  },
  "rikverse/roy-family-wheel": {
    verifiedLiveUrl: "https://rikverse.github.io/roy-family-wheel/",
    state: "verified-live",
    categoryOverride: "LIVE",
  },
  "rikverse/matching-game": {
    verifiedLiveUrl: "https://rikverse.github.io/matching-game/",
    state: "verified-live",
    categoryOverride: "LIVE",
  },
  "aarushroy2007/score-card": {
    verifiedLiveUrl: "https://aarushroy2007.github.io/Score-card/",
    state: "verified-live",
    categoryOverride: "LIVE",
  },
  // Early HTML/CSS practice & experimental repositories (with verified GitHub Pages previews):
  "aarushroy2007/time-table": {
    verifiedLiveUrl: "https://aarushroy2007.github.io/Time-Table/",
    state: "verified-live",
    categoryOverride: "EXPERIMENTAL",
  },
  "aarushroy2007/protfolio": {
    verifiedLiveUrl: "https://aarushroy2007.github.io/Protfolio/",
    state: "verified-live",
    categoryOverride: "EXPERIMENTAL",
  },
  "aarushroy2007/ethics.-final": {
    verifiedLiveUrl: "https://aarushroy2007.github.io/ethics.-final/",
    state: "verified-live",
    categoryOverride: "EXPERIMENTAL",
  },
  "rikverse/login-page": {
    verifiedLiveUrl: "https://rikverse.github.io/login-page/",
    state: "verified-live",
    categoryOverride: "EXPERIMENTAL",
  },
  "rikverse/time-table": {
    verifiedLiveUrl: "https://rikverse.github.io/time-table/",
    state: "verified-live",
    categoryOverride: "EXPERIMENTAL",
  },
  "rikverse/poprtfolio": {
    verifiedLiveUrl: "https://rikverse.github.io/poprtfolio/",
    state: "verified-live",
    categoryOverride: "EXPERIMENTAL",
  },
  // Auth-gated, 404, or self-link repositories verified during HTTP inspection:
  "rikverse/chatbot": {
    verifiedLiveUrl: null,
    state: "auth-gated",
    categoryOverride: "IN DEVELOPMENT",
  },
  "aarushroy2007/aarushroy2007": {
    verifiedLiveUrl: null,
    state: "invalid-github-self-link",
    categoryOverride: "EXPERIMENTAL",
  },
  "rikverse/ethics": {
    verifiedLiveUrl: null,
    state: "no-deployment",
    categoryOverride: "EXPERIMENTAL",
  },
};
