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
 * Global toggle to show only projects with a verified, publicly reachable live website.
 * Set to `false` to restore non-deployed working repositories (FLOW-PILOT, WCC-coders, operon, tiral).
 */
export const SHOW_ONLY_LIVE_PROJECTS = true;

/**
 * Complete manifest of curated Featured Projects selected by their exact public GitHub repository `full_name`.
 */
const ALL_CURATED_FEATURED_PROJECTS: FeaturedProjectMetadata[] = [
  {
    fullName: "Rikverse/SIH",
    displayTitle: "Mausam — Smart Weather Intelligence Platform",
    curatedSummary:
      "Smart weather and atmospheric intelligence web platform built for SIH 2026 by Team Algnite. Provides location-based insights for weather, AQI, UV index, humidity, wind, pollen, sea conditions, tides, and soil moisture in one interface.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Recharts", "India SVG Maps", "Vite"],
    verifiedLiveUrl: "https://mausamgovt.vercel.app/",
    category: "LIVE",
    previewImage: "/screenshots/mausam.webp",
    architectureHighlights: [
      "Multi-parameter atmospheric dashboard covering AQI, UV index, tides, and soil moisture",
      "Interactive geospatial visualization across Indian regions using @svg-maps/india",
      "Data visualization charts built with Recharts and responsive Tailwind CSS components",
      "Verified live production deployment hosted on Vercel (https://mausamgovt.vercel.app/)",
    ],
  },
  {
    fullName: "Aarushroy2007/DIGITAL-LIBRARY",
    displayTitle: "Athenaeum Digital Library System",
    curatedSummary:
      "Institutional digital library web application featuring database-backed catalog search, physical accession tracking, patron loans, holds management, a librarian command console, and a distraction-free Digital Reading Room.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Express", "Motion", "Vite"],
    verifiedLiveUrl: "https://test-library-ten.vercel.app/",
    category: "LIVE",
    previewImage: "/screenshots/digital-library.webp",
    architectureHighlights: [
      "Catalog search with physical accession tracking and patron loan state management",
      "Librarian Command Console for managing holds, circulation, and inventory",
      "Distraction-free Digital Reading Room interface for long-form document reading",
      "Verified live production deployment hosted on Vercel (https://test-library-ten.vercel.app/)",
    ],
  },
  {
    fullName: "Aarushroy2007/FLOW-PILOT",
    displayTitle: "FlowPilot — AI Business Process Automation Platform",
    curatedSummary:
      "AI-powered business process automation web application featuring human-in-the-loop approval checkpoints, a visual node-based workflow builder, agent management views, and operational analytics.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "React Flow (@xyflow/react)", "Recharts", "Gemini GenAI SDK"],
    verifiedLiveUrl: null,
    category: "WORKING",
    previewImage: "/src/assets/images/project_flowpilot_preview_1795890439163.webp",
    architectureHighlights: [
      "Visual directed workflow builder powered by @xyflow/react with step inspection",
      "Dedicated human-in-the-loop Approvals, Agents, Activity, and Analytics workspaces",
      "Full-stack React, TypeScript, and Express implementation integrated with @google/genai",
    ],
  },
  {
    fullName: "Rikverse/Data-forge",
    displayTitle: "Remix AI Concept Lab — Recurrent Latent Reasoning & BDH",
    curatedSummary:
      "Interactive AI educational laboratory designed to make frontier AI concepts click—exploring Recurrent Latent Reasoning and Dragon Hatchling (BDH/BDH-CQ) with interactive experiments, formula rendering, and progress tracking.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "KaTeX", "Motion", "Vite"],
    verifiedLiveUrl: "https://data-forge-cyan.vercel.app/",
    category: "LIVE",
    previewImage: "/screenshots/data-forge.webp",
    architectureHighlights: [
      "Interactive concept simulations with notebook cells, experiments, and quiz progress tracking",
      "Integrated KaTeX mathematical typesetting for clean equation and state rendering",
      "Verified live production deployment hosted on Vercel (https://data-forge-cyan.vercel.app/)",
    ],
  },
  {
    fullName: "Aarushroy2007/WCC-coders",
    displayTitle: "AI Agent Workflow Platform",
    curatedSummary:
      "Intelligent AI agent orchestration platform designed around 'Autonomy with Accountability'—executing multi-step tasks while providing a transparent view of active reasoning, completed steps, and user intervention controls.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Gemini GenAI SDK", "Express", "Motion"],
    verifiedLiveUrl: null,
    category: "WORKING",
    architectureHighlights: [
      "Transparent multi-step agent task pipeline showing active reasoning and intervention checkpoints",
      "Human-in-the-loop approval workflow preventing black-box execution",
      "TypeScript, React, and Express architecture powered by @google/genai",
    ],
  },
  {
    fullName: "Rikverse/operon",
    displayTitle: "Operon — Multi-Agent Autonomous Operations Platform",
    curatedSummary:
      "Multi-agent operations web platform ('Autonomous Operations, Under Human Control') for Support, Finance, HR, and Operations workflows with human-in-the-loop governance and analytics charts.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Recharts", "JSZip", "Gemini GenAI SDK"],
    verifiedLiveUrl: null,
    category: "WORKING",
    architectureHighlights: [
      "Cross-department operational views covering Support, Finance, HR, and Operations",
      "Interactive analytics charting with Recharts and client-side archive packaging via JSZip",
      "Express backend configuration integrated with @google/genai",
    ],
  },
  {
    fullName: "Rikverse/tiral",
    displayTitle: "CodeLens — Developer Code Comprehension & Debugging App",
    curatedSummary:
      "Beginner-friendly developer productivity web application ('Don't just run your code. Understand it.') that explains code line-by-line, diagnoses syntax and logic errors with root-cause context, and supports archive export.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "JSZip", "Gemini GenAI SDK", "Express"],
    verifiedLiveUrl: null,
    category: "WORKING",
    architectureHighlights: [
      "Line-by-line code comprehension and root-cause debugging workspace for learners",
      "Client-side project archive inspection and export powered by JSZip",
      "React, TypeScript, Tailwind CSS, and Express stack with @google/genai",
    ],
  },
  {
    fullName: "Aarushroy2007/portfolio",
    displayTitle: "Aarush Roy — Personal Developer Portfolio",
    curatedSummary:
      "Personal developer portfolio engineered with React 19, TypeScript, Tailwind CSS v4, GSAP ScrollTrigger, and Motion—integrating live dual-profile GitHub REST API aggregation and LeetCode statistics.",
    technologies: ["React 19", "TypeScript", "Tailwind CSS v4", "GSAP ScrollTrigger", "Motion", "GitHub REST API"],
    verifiedLiveUrl: "https://portfolio-phi-rosy-naxk1nm8m0.vercel.app/",
    category: "LIVE",
    previewImage: "/screenshots/portfolio.webp",
    architectureHighlights: [
      "Live paginated GitHub REST API client merging @Aarushroy2007 and @Rikverse repositories",
      "Dual-theme design system with GSAP scroll animations and spring-driven floating cursor target",
      "Verified live deployments on Vercel (https://portfolio-phi-rosy-naxk1nm8m0.vercel.app/) and GitHub Pages (https://aarushroy2007.github.io/portfolio/)",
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
    previewImage: "/screenshots/family-tree.webp",
    architectureHighlights: [
      "Multi-generational family lineage structure rendered directly in the browser",
      "Custom CSS layout and responsive browser presentation",
      "Verified live deployment published via GitHub Pages (https://rikverse.github.io/roy-family-wheel/)",
    ],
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
export const DEFAULT_FEATURED_PROJECT_FULL_NAMES: string[] = CURATED_FEATURED_PROJECTS.map(
  (p) => p.fullName
);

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
