import fs from "node:fs";
import path from "node:path";

if (process.env.GITHUB_PAGES === "true") {
  console.log("Skipping per-route prerender for GITHUB_PAGES build.");
  process.exit(0);
}

const SITE_URL = "https://portfolio-phi-rosy-naxk1nm8m0.vercel.app";
const PERSON_ID = `${SITE_URL}/#person`;
const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, "dist");
const BASE_HTML_PATH = path.join(DIST_DIR, "index.html");
const FEATURED_PATH = path.join(ROOT, "src/data/featuredProjects.ts");

if (!fs.existsSync(BASE_HTML_PATH)) {
  throw new Error("dist/index.html not found. Run vite build first.");
}

function getProjectSlug(fullName) {
  const parts = fullName.split("/");
  return (parts[1] || parts[0]).trim().toLowerCase();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function unescapeTsString(str) {
  return str
    .replace(/\\n/g, " ")
    .replace(/\\"/g, '"')
    .replace(/\\'/g, "'")
    .replace(/\\\\/g, "\\")
    .trim();
}

function extractProjects(source) {
  const arrayMatch = source.match(
    /export const ALL_CURATED_FEATURED_PROJECTS[\s\S]*?=\s*\[([\s\S]*?)\n\];/
  );
  if (!arrayMatch) {
    throw new Error("Could not locate ALL_CURATED_FEATURED_PROJECTS");
  }

  const block = arrayMatch[1];
  const entries = block.split(/\n  \{\n/).slice(1);
  const projects = [];

  for (const raw of entries) {
    const fullName = raw.match(/fullName:\s*"([^"]+)"/)?.[1];
    const displayTitle = raw.match(/displayTitle:\s*"([^"]+)"/)?.[1];
    const curatedSummary = raw.match(
      /curatedSummary:\s*\n?\s*"((?:[^"\\]|\\.)*)"/
    )?.[1];
    const category = raw.match(/category:\s*"([^"]+)"/)?.[1];
    const liveUrl = raw.match(/verifiedLiveUrl:\s*"([^"]+)"/)?.[1] || null;
    const techMatch = raw.match(/technologies:\s*\[([\s\S]*?)\]/);
    const technologies = techMatch
      ? [...techMatch[1].matchAll(/"([^"]+)"/g)].map((m) => m[1])
      : [];

    if (!fullName || !displayTitle) continue;
    projects.push({
      fullName,
      slug: getProjectSlug(fullName),
      displayTitle: unescapeTsString(displayTitle),
      curatedSummary: curatedSummary
        ? unescapeTsString(curatedSummary)
        : `Engineering case study for ${fullName} by Aarush Roy.`,
      category: category || "WORKING",
      verifiedLiveUrl: liveUrl,
      technologies,
    });
  }

  return projects;
}

function replaceMetaContent(html, attrName, attrVal, newContent) {
  const escaped = escapeHtml(newContent);
  const re = new RegExp(
    `(<meta\\s+[^>]*${attrName}="${attrVal}"[^>]*content=")[^"]*("[^>]*>)`,
    "i"
  );
  if (re.test(html)) {
    return html.replace(re, `$1${escaped}$2`);
  }
  return html;
}

function buildPageHtml(baseHtml, page) {
  let html = baseHtml;
  const canonicalUrl = `${SITE_URL}${page.path}`;

  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(page.title)}</title>`
  );
  html = html.replace(
    /(<link\s+rel="canonical"\s+href=")[^"]*("[^>]*>)/i,
    `$1${escapeHtml(canonicalUrl)}$2`
  );

  html = replaceMetaContent(html, "name", "description", page.description);
  html = replaceMetaContent(html, "property", "og:type", page.ogType || "website");
  html = replaceMetaContent(html, "property", "og:url", canonicalUrl);
  html = replaceMetaContent(html, "property", "og:title", page.title);
  html = replaceMetaContent(html, "property", "og:description", page.description);
  html = replaceMetaContent(html, "property", "og:image:alt", page.ogImageAlt);
  html = replaceMetaContent(html, "name", "twitter:url", canonicalUrl);
  html = replaceMetaContent(html, "name", "twitter:title", page.title);
  html = replaceMetaContent(html, "name", "twitter:description", page.description);
  html = replaceMetaContent(html, "name", "twitter:image:alt", page.ogImageAlt);

  if (page.jsonLd) {
    const scriptTag = `    <script type="application/ld+json" id="route-jsonld">${JSON.stringify(
      page.jsonLd
    ).replace(/</g, "\\u003c")}</script>\n`;
    html = html.replace("</head>", `${scriptTag}  </head>`);
  }

  const fallbackHtml = [
    '      <main class="sr-only">',
    `        <h1>${escapeHtml(page.h1)}</h1>`,
    `        <p>${escapeHtml(page.description)}</p>`,
    page.linksHtml ? `        ${page.linksHtml}` : "",
    "      </main>",
  ]
    .filter(Boolean)
    .join("\n");

  html = html.replace(
    /<div id="root">[\s\S]*?<\/div>/,
    `<div id="root">\n${fallbackHtml}\n    </div>`
  );

  return html;
}

const baseHtml = fs.readFileSync(BASE_HTML_PATH, "utf8");
const featuredSource = fs.readFileSync(FEATURED_PATH, "utf8");
const projects = extractProjects(featuredSource);

const defaultImageAlt =
  "Aarush Roy — Software Developer & CSE Undergraduate at KIIT University";

const corePages = [
  {
    path: "/about",
    title: "About Aarush Roy — Education & Engineering Journey",
    description:
      "Learn about Aarush Roy, a B.Tech Computer Science and Engineering (Core) student at KIIT University—academic record, technical skills, and development timeline.",
    ogType: "profile",
    ogImageAlt: defaultImageAlt,
    h1: "About, Academic Path & Engineering Journey",
    linksHtml:
      '<nav aria-label="Site links"><a href="/">Home</a> <a href="/projects">Projects</a> <a href="/achievements">Achievements</a> <a href="/contact">Contact</a></nav>',
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "About", item: `${SITE_URL}/about` },
          ],
        },
      ],
    },
  },
  {
    path: "/projects",
    title: "Projects & Development Work | Aarush Roy",
    description:
      "Explore software projects, verified live web deployments, and engineering case studies built by Aarush Roy across @Aarushroy2007 and @Rikverse.",
    ogType: "website",
    ogImageAlt: defaultImageAlt,
    h1: "Projects & Development Work",
    linksHtml: `<nav aria-label="Project links">${projects
      .map(
        (p) =>
          `<a href="/projects/${escapeHtml(p.slug)}">${escapeHtml(
            p.displayTitle
          )}</a>`
      )
      .join(" ")}</nav>`,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/projects` },
          ],
        },
      ],
    },
  },
  {
    path: "/github",
    title: "GitHub Profiles & Repository Archive | Aarush Roy",
    description:
      "Combined public GitHub profiles (@Aarushroy2007 and @Rikverse), 12-month contribution calendar, and searchable repository archive maintained by Aarush Roy.",
    ogType: "website",
    ogImageAlt: defaultImageAlt,
    h1: "GitHub Profiles & Repository Archive",
    linksHtml:
      '<nav aria-label="Site links"><a href="/">Home</a> <a href="/projects">Projects</a> <a href="https://github.com/Aarushroy2007">Aarushroy2007</a> <a href="https://github.com/Rikverse">Rikverse</a></nav>',
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "GitHub", item: `${SITE_URL}/github` },
          ],
        },
      ],
    },
  },
  {
    path: "/leetcode",
    title: "LeetCode Analytics (@Aarush2025) | Aarush Roy",
    description:
      "LeetCode problem-solving metrics, difficulty breakdown, DSA topic tags, programming languages, and badges for Aarush Roy (@Aarush2025).",
    ogType: "website",
    ogImageAlt: defaultImageAlt,
    h1: "LeetCode Analytics & Problem Solving (@Aarush2025)",
    linksHtml:
      '<nav aria-label="Site links"><a href="/">Home</a> <a href="/about">About</a> <a href="https://leetcode.com/u/Aarush2025/">LeetCode @Aarush2025</a></nav>',
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "LeetCode", item: `${SITE_URL}/leetcode` },
          ],
        },
      ],
    },
  },
  {
    path: "/achievements",
    title: "Achievements & Academic Milestones | Aarush Roy",
    description:
      "Verified academic milestones, board results, KIIT first-year CGPA, technical projects, and certifications ledger for Aarush Roy.",
    ogType: "website",
    ogImageAlt: defaultImageAlt,
    h1: "Achievements & Certifications Ledger",
    linksHtml:
      '<nav aria-label="Site links"><a href="/">Home</a> <a href="/about">About</a> <a href="/projects">Projects</a></nav>',
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Achievements", item: `${SITE_URL}/achievements` },
          ],
        },
      ],
    },
  },
  {
    path: "/contact",
    title: "Contact & Collaboration | Aarush Roy",
    description:
      "Get in touch with Aarush Roy for software engineering internships, collaborative web projects, and open-source discussions.",
    ogType: "website",
    ogImageAlt: defaultImageAlt,
    h1: "Contact & Collaboration",
    linksHtml:
      '<nav aria-label="Site links"><a href="/">Home</a> <a href="/projects">Projects</a> <a href="mailto:aarushroy2023@gmail.com">aarushroy2023@gmail.com</a></nav>',
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Contact", item: `${SITE_URL}/contact` },
          ],
        },
      ],
    },
  },
];

const projectPages = projects.map((project) => {
  const pageUrl = `${SITE_URL}/projects/${project.slug}`;
  const graph = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/projects` },
        { "@type": "ListItem", position: 3, name: project.displayTitle, item: pageUrl },
      ],
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": `${pageUrl}#source`,
      name: project.displayTitle,
      description: project.curatedSummary,
      url: pageUrl,
      codeRepository: `https://github.com/${project.fullName}`,
      author: { "@id": PERSON_ID },
      programmingLanguage:
        project.technologies.length > 0 ? project.technologies : undefined,
    },
  ];

  if (project.category === "LIVE" && project.verifiedLiveUrl) {
    graph.push({
      "@type": "SoftwareApplication",
      "@id": `${pageUrl}#app`,
      name: project.displayTitle,
      description: project.curatedSummary,
      url: project.verifiedLiveUrl,
      applicationCategory: "WebApplication",
      operatingSystem: "Any",
      author: { "@id": PERSON_ID },
    });
  }

  return {
    path: `/projects/${project.slug}`,
    title: `${project.displayTitle} — Project Case Study | Aarush Roy`,
    description: project.curatedSummary,
    ogType: "article",
    ogImageAlt: `${project.displayTitle} — Project Case Study by Aarush Roy`,
    h1: project.displayTitle,
    linksHtml: `<nav aria-label="Project links"><a href="/">Home</a> <a href="/projects">Projects</a> <a href="https://github.com/${escapeHtml(
      project.fullName
    )}">GitHub Source</a>${
      project.verifiedLiveUrl
        ? ` <a href="${escapeHtml(project.verifiedLiveUrl)}">Live Demo</a>`
        : ""
    }</nav>`,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": graph,
    },
  };
});

const allPages = [...corePages, ...projectPages];

for (const page of allPages) {
  const outDir = path.join(DIST_DIR, page.path.replace(/^\/+/, ""));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(
    path.join(outDir, "index.html"),
    buildPageHtml(baseHtml, page),
    "utf8"
  );
}

console.log(
  `Prerendered SEO HTML for ${allPages.length} routes (${corePages.length} core + ${projectPages.length} project case studies).`
);
