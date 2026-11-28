import { FeaturedProjectMetadata, GitHubAccountConfig } from "../types/github";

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
 * Manually curated Featured Projects selected by their exact GitHub repository `full_name`.
 * Every entry below has been verified against the live GitHub REST API, package.json, README,
 * and live HTTP deployment endpoints across @Aarushroy2007 and @Rikverse.
 */
export const CURATED_FEATURED_PROJECTS: FeaturedProjectMetadata[] = [
  {
    fullName: "Rikverse/shii",
    displayTitle: "Mausam — Smart Weather Intelligence Platform",
    curatedSummary:
      "Smart weather and atmospheric intelligence web platform built for SIH 2026 by Team Algnite. Delivers real-time weather, AQI, UV index, humidity, wind, pollen, sea conditions, tides, and soil moisture insights in one unified interface.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Recharts", "India SVG Maps", "Vite"],
    verifiedLiveUrl: "https://mausamgovt.vercel.app/",
    category: "LIVE",
    architectureHighlights: [
      "Real-time multi-parameter atmospheric dashboard covering AQI, UV index, tides, and soil moisture",
      "Interactive location-based geospatial visualization across Indian regions using SVG map layers",
      "Data visualization charts engineered with Recharts and responsive Tailwind CSS cards",
      "Verified live production deployment hosted on Vercel",
    ],
  },
  {
    fullName: "Aarushroy2007/test_library",
    displayTitle: "Athenaeum Digital Library System",
    curatedSummary:
      "Institutional digital library web application featuring catalog search, physical accession tracking, patron loans, holds management, a librarian command console, and a distraction-free Digital Reading Room.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Express", "Lucide React", "Vite"],
    verifiedLiveUrl: "https://test-library-ten.vercel.app",
    category: "LIVE",
    architectureHighlights: [
      "Database-backed catalog search with physical accession tracking and patron loan states",
      "Dedicated Librarian Command Console for managing holds, circulation, and inventory",
      "Distraction-free Digital Reading Room interface for long-form document reading",
      "Verified live production deployment hosted on Vercel",
    ],
  },
  {
    fullName: "Aarushroy2007/WCC-coders",
    displayTitle: "AI Agent Workflow Platform",
    curatedSummary:
      "Intelligent AI agent orchestration platform designed around 'Autonomy with Accountability'—executing complex multi-step workflows while providing transparent execution state inspection and human-in-the-loop control.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Gemini GenAI SDK", "Express", "Framer Motion"],
    verifiedLiveUrl: null,
    category: "WORKING",
    previewImage: "/src/assets/images/project_flowpilot_preview_1795890439163.jpg",
    architectureHighlights: [
      "Transparent multi-step agent task pipeline showing active reasoning, completed steps, and intervention checkpoints",
      "Human-in-the-loop approval architecture preventing black-box autonomous execution",
      "Full-stack TypeScript, React, and Express implementation powered by @google/genai",
    ],
  },
  {
    fullName: "Rikverse/Data-forge",
    displayTitle: "ThinkLoop (Data-Forge) — Interactive System Explorer",
    curatedSummary:
      "Interactive conceptual modeling and mathematical visualization web application built to explore dynamic system states ('See. Change. Understand.') with real-time formula rendering.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "KaTeX", "Framer Motion", "Vite"],
    verifiedLiveUrl: "https://data-forge-cyan.vercel.app",
    category: "LIVE",
    architectureHighlights: [
      "Interactive parameter manipulation with immediate visual and mathematical feedback",
      "Integrated KaTeX mathematical typesetting for clean equation and state rendering",
      "Verified live deployment hosted on Vercel",
    ],
  },
  {
    fullName: "Rikverse/roy-family-wheel",
    displayTitle: "Roy Family Tree & Lineage Visualizer",
    curatedSummary:
      "Interactive family tree and genealogy web application presenting multi-generational lineage connections in a clean, navigable browser interface.",
    technologies: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
    verifiedLiveUrl: "https://rikverse.github.io/roy-family-wheel/",
    category: "LIVE",
    previewImage: "/src/assets/images/project_family_tree_preview_1795890437327.jpg",
    architectureHighlights: [
      "Multi-generational family lineage structure rendered directly in the browser",
      "Clean custom CSS styling and responsive layout for desktop and mobile viewing",
      "Verified live deployment published via GitHub Pages",
    ],
  },
  {
    fullName: "Aarushroy2007/inkloom",
    displayTitle: "Inkloom — AI Brand & Logo Construction Engine",
    curatedSummary:
      "Specialized AI model suite for brand and logo design—combining a brand-analysis constraint model, typography and symbol generators, and a composition engine that produces lockups and clear-space rules.",
    technologies: ["TypeScript", "Monorepo Architecture", "AI Design Models", "Web Platform"],
    verifiedLiveUrl: "https://inkloom.art",
    category: "LIVE",
    architectureHighlights: [
      "Multi-package monorepo architecture (@inkloom/api, @inkloom/core, @inkloom/db, @inkloom/email)",
      "Rule-based composition engine constructing scalable vector marks and typographic lockups",
      "Verified live platform accessible at inkloom.art",
    ],
  },
  {
    fullName: "Rikverse/matching-game",
    displayTitle: "Team Connect Memory Game",
    curatedSummary:
      "Interactive browser-based memory and card-matching game engineered with vanilla JavaScript DOM state management and responsive CSS grid animations.",
    technologies: ["JavaScript", "HTML5", "CSS3", "GitHub Pages"],
    verifiedLiveUrl: "https://rikverse.github.io/matching-game/",
    category: "LIVE",
    architectureHighlights: [
      "Client-side game loop managing flip states, match validation, and turn counters",
      "Zero-dependency vanilla JavaScript and CSS implementation",
      "Verified live deployment published via GitHub Pages",
    ],
  },
  {
    fullName: "Aarushroy2007/Score-card",
    displayTitle: "Interactive Sports & Match Scorecard",
    curatedSummary:
      "Web-based scorecard utility built with semantic HTML, custom CSS, and JavaScript for tracking live match scores and player statistics.",
    technologies: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
    verifiedLiveUrl: "https://aarushroy2007.github.io/Score-card/",
    category: "LIVE",
    architectureHighlights: [
      "Clean tabular score tracking interface with instant DOM updates",
      "Verified live deployment published via GitHub Pages",
    ],
  },
  {
    fullName: "Rikverse/operon",
    displayTitle: "Operon — Full-Stack Analytics & Archive Utility",
    curatedSummary:
      "TypeScript and React full-stack web application integrating data visualization charts, client-side ZIP archive processing, and Gemini AI capabilities.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Recharts", "JSZip", "Express"],
    verifiedLiveUrl: null,
    category: "WORKING",
    architectureHighlights: [
      "Client-side file packaging and inspection powered by JSZip",
      "Interactive analytics charting with Recharts and modular React 19 components",
      "Express backend configuration with Gemini API integration",
    ],
  },
  {
    fullName: "Rikverse/chatbot",
    displayTitle: "Conversational Chatbot Backend Service",
    curatedSummary:
      "Node.js and Express backend service providing conversational API endpoints with CORS support and environment-driven configuration.",
    technologies: ["JavaScript", "Node.js", "Express", "REST API"],
    verifiedLiveUrl: null,
    category: "WORKING",
    architectureHighlights: [
      "Modular Express server architecture with cross-origin resource sharing (CORS)",
      "Note: Public Vercel preview URL requires Vercel authentication, so it is classified honestly as a Working Project rather than a public Live Demo",
    ],
  },
  {
    fullName: "Aarushroy2007/Aegis",
    displayTitle: "Aegis — Autonomous AI Task Execution Platform",
    curatedSummary:
      "Next-generation AI agent platform repository focused on autonomous task execution with transparent workflows and human control checkpoints.",
    technologies: ["AI Agent Architecture", "Workflow Orchestration"],
    verifiedLiveUrl: null,
    category: "IN DEVELOPMENT",
    architectureHighlights: [
      "Early-stage specification and repository initialization for autonomous agent guardrails",
    ],
  },
];

/**
 * Default list of repository `full_name` identifiers selected for the Featured Projects showcase.
 * You can add or remove any `owner/repo` string here to control which repositories appear in Featured Projects.
 */
export const DEFAULT_FEATURED_PROJECT_FULL_NAMES: string[] = CURATED_FEATURED_PROJECTS.map(
  (p) => p.fullName
);

/**
 * Known deployment verification map based on HTTP inspection of homepage and GitHub Pages endpoints:
 * - Prevents self-referential GitHub profile URLs (e.g. `https://github.com/Aarushroy2007`) from being mislabeled as live deployments.
 * - Prevents Vercel authentication-gated URLs (e.g. `https://chatbot-rikverses-projects.vercel.app`) from being mislabeled as public live demos.
 * - Supplies verified HTTP-200 GitHub Pages URLs for repositories with `has_pages: true` where `homepage` was left blank.
 */
export const KNOWN_VERIFIED_DEPLOYMENTS: Record<
  string,
  {
    verifiedLiveUrl: string | null;
    state: "verified-live" | "auth-gated" | "invalid-github-self-link" | "no-deployment";
  }
> = {
  "rikverse/shii": {
    verifiedLiveUrl: "https://mausamgovt.vercel.app/",
    state: "verified-live",
  },
  "aarushroy2007/test_library": {
    verifiedLiveUrl: "https://test-library-ten.vercel.app",
    state: "verified-live",
  },
  "rikverse/data-forge": {
    verifiedLiveUrl: "https://data-forge-cyan.vercel.app",
    state: "verified-live",
  },
  "aarushroy2007/inkloom": {
    verifiedLiveUrl: "https://inkloom.art",
    state: "verified-live",
  },
  "rikverse/roy-family-wheel": {
    verifiedLiveUrl: "https://rikverse.github.io/roy-family-wheel/",
    state: "verified-live",
  },
  "rikverse/matching-game": {
    verifiedLiveUrl: "https://rikverse.github.io/matching-game/",
    state: "verified-live",
  },
  "aarushroy2007/score-card": {
    verifiedLiveUrl: "https://aarushroy2007.github.io/Score-card/",
    state: "verified-live",
  },
  "aarushroy2007/time-table": {
    verifiedLiveUrl: "https://aarushroy2007.github.io/Time-Table/",
    state: "verified-live",
  },
  "aarushroy2007/protfolio": {
    verifiedLiveUrl: "https://aarushroy2007.github.io/Protfolio/",
    state: "verified-live",
  },
  "rikverse/login-page": {
    verifiedLiveUrl: "https://rikverse.github.io/login-page/",
    state: "verified-live",
  },
  "rikverse/time-table": {
    verifiedLiveUrl: "https://rikverse.github.io/time-table/",
    state: "verified-live",
  },
  "rikverse/poprtfolio": {
    verifiedLiveUrl: "https://rikverse.github.io/poprtfolio/",
    state: "verified-live",
  },
  "aarushroy2007/ethics.-final": {
    verifiedLiveUrl: "https://aarushroy2007.github.io/ethics.-final/",
    state: "verified-live",
  },
  // Auth-gated or invalid homepage links verified during inspection:
  "rikverse/chatbot": {
    verifiedLiveUrl: null,
    state: "auth-gated",
  },
  "aarushroy2007/aarushroy2007": {
    verifiedLiveUrl: null,
    state: "invalid-github-self-link",
  },
  "rikverse/ethics": {
    verifiedLiveUrl: null,
    state: "no-deployment",
  },
};
