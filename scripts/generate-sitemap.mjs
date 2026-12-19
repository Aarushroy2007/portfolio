import fs from "node:fs";
import path from "node:path";

const SITE_URL = "https://portfolio-phi-rosy-naxk1nm8m0.vercel.app";
const ROOT = process.cwd();
const FEATURED_PATH = path.join(ROOT, "src/data/featuredProjects.ts");
const SITEMAP_PATH = path.join(ROOT, "public/sitemap.xml");

function getProjectSlug(fullName) {
  const parts = fullName.split("/");
  return (parts[1] || parts[0]).trim().toLowerCase();
}

function extractProjectFullNames(source) {
  const arrayMatch = source.match(
    /export const ALL_CURATED_FEATURED_PROJECTS[\s\S]*?=\s*\[([\s\S]*?)\n\];/
  );
  if (!arrayMatch) {
    throw new Error("Could not locate ALL_CURATED_FEATURED_PROJECTS in featuredProjects.ts");
  }
  const block = arrayMatch[1];
  const matches = [...block.matchAll(/fullName:\s*"([^"]+)"/g)];
  return matches.map((m) => m[1]);
}

function escapeXml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

const source = fs.readFileSync(FEATURED_PATH, "utf8");
const fullNames = extractProjectFullNames(source);
const projectPaths = fullNames.map((fn) => `/projects/${getProjectSlug(fn)}`);

const orderedPaths = [
  "/",
  "/about",
  "/projects",
  ...projectPaths,
  "/github",
  "/leetcode",
  "/achievements",
  "/contact",
];

// Deduplicate while preserving order
const uniquePaths = [...new Set(orderedPaths)];

const xmlLines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...uniquePaths.flatMap((routePath) => [
    "  <url>",
    `    <loc>${escapeXml(`${SITE_URL}${routePath}`)}</loc>`,
    "  </url>",
  ]),
  "</urlset>",
  "",
];

fs.writeFileSync(SITEMAP_PATH, xmlLines.join("\n"), "utf8");
console.log(
  `Generated public/sitemap.xml with ${uniquePaths.length} canonical URLs.`
);
