import {
  ALL_CURATED_FEATURED_PROJECTS,
  getProjectSlug,
} from "../data/featuredProjects";
import { GitHubRepository } from "../types/github";

export const SITE_URL = "https://portfolio-phi-rosy-naxk1nm8m0.vercel.app";
export const SITE_NAME = "Aarush Roy";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;
export const DEFAULT_OG_IMAGE_ALT =
  "Aarush Roy — Software Developer & CSE Undergraduate at KIIT University";
export const DEFAULT_DESCRIPTION =
  "Portfolio of Aarush Roy, a B.Tech CSE student at KIIT building live web applications and practicing data structures, algorithms, and full-stack engineering.";

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const PROFILE_PAGE_ID = `${SITE_URL}/#profile-page`;

export const AUTHOR_PROFILES = [
  "https://github.com/Aarushroy2007",
  "https://github.com/Rikverse",
  "https://leetcode.com/u/Aarush2025/",
] as const;

export interface RouteSeoMeta {
  title: string;
  description: string;
  canonicalUrl: string;
  ogImage: string;
  ogImageAlt: string;
  ogType: "website" | "profile" | "article";
  robots: string;
  sectionMood: string;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "") || "/";
}

export function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const normalized = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_URL}${normalized}`;
}

export function getRouteMeta(pathname: string): RouteSeoMeta {
  const cleanPath = normalizePathname(pathname);
  const canonicalUrl = `${SITE_URL}${cleanPath}`;

  if (cleanPath === "/") {
    return {
      title: "Aarush Roy — Software Developer & CSE Portfolio",
      description: DEFAULT_DESCRIPTION,
      canonicalUrl,
      ogImage: DEFAULT_OG_IMAGE,
      ogImageAlt: DEFAULT_OG_IMAGE_ALT,
      ogType: "website",
      robots: "index, follow",
      sectionMood: "home",
    };
  }

  if (cleanPath === "/about") {
    return {
      title: "About Aarush Roy — Education & Engineering Journey",
      description:
        "Learn about Aarush Roy, a B.Tech Computer Science and Engineering (Core) student at KIIT University—academic record, technical skills, and development timeline.",
      canonicalUrl,
      ogImage: DEFAULT_OG_IMAGE,
      ogImageAlt: DEFAULT_OG_IMAGE_ALT,
      ogType: "profile",
      robots: "index, follow",
      sectionMood: "about",
    };
  }

  if (cleanPath === "/projects") {
    return {
      title: "Projects & Development Work | Aarush Roy",
      description:
        "Explore software projects, verified live web deployments, and engineering case studies built by Aarush Roy across @Aarushroy2007 and @Rikverse.",
      canonicalUrl,
      ogImage: DEFAULT_OG_IMAGE,
      ogImageAlt: DEFAULT_OG_IMAGE_ALT,
      ogType: "website",
      robots: "index, follow",
      sectionMood: "projects",
    };
  }

  if (cleanPath.startsWith("/projects/")) {
    const slug = cleanPath.replace("/projects/", "").toLowerCase();
    const matched = ALL_CURATED_FEATURED_PROJECTS.find(
      (p) => getProjectSlug(p.fullName) === slug
    );
    if (matched) {
      return {
        title: `${matched.displayTitle} — Project Case Study | Aarush Roy`,
        description: matched.curatedSummary,
        canonicalUrl,
        ogImage: DEFAULT_OG_IMAGE,
        ogImageAlt: `${matched.displayTitle} — Project Case Study by Aarush Roy`,
        ogType: "article",
        robots: "index, follow",
        sectionMood: "projects",
      };
    }
    return {
      title: `${slug} — Project Case Study | Aarush Roy`,
      description:
        "Detailed software architecture, live deployment verification, and repository metadata for this project by Aarush Roy.",
      canonicalUrl,
      ogImage: DEFAULT_OG_IMAGE,
      ogImageAlt: DEFAULT_OG_IMAGE_ALT,
      ogType: "article",
      robots: "index, follow",
      sectionMood: "projects",
    };
  }

  if (cleanPath === "/github") {
    return {
      title: "GitHub Profiles & Repository Archive | Aarush Roy",
      description:
        "Combined public GitHub profiles (@Aarushroy2007 and @Rikverse), 12-month contribution calendar, and searchable repository archive maintained by Aarush Roy.",
      canonicalUrl,
      ogImage: DEFAULT_OG_IMAGE,
      ogImageAlt: DEFAULT_OG_IMAGE_ALT,
      ogType: "website",
      robots: "index, follow",
      sectionMood: "github-archive",
    };
  }

  if (cleanPath === "/leetcode") {
    return {
      title: "LeetCode Analytics (@Aarush2025) | Aarush Roy",
      description:
        "LeetCode problem-solving metrics, difficulty breakdown, DSA topic tags, programming languages, and badges for Aarush Roy (@Aarush2025).",
      canonicalUrl,
      ogImage: DEFAULT_OG_IMAGE,
      ogImageAlt: DEFAULT_OG_IMAGE_ALT,
      ogType: "website",
      robots: "index, follow",
      sectionMood: "leetcode",
    };
  }

  if (cleanPath === "/achievements") {
    return {
      title: "Achievements & Academic Milestones | Aarush Roy",
      description:
        "Verified academic milestones, board results, KIIT first-year CGPA, technical projects, and certifications ledger for Aarush Roy.",
      canonicalUrl,
      ogImage: DEFAULT_OG_IMAGE,
      ogImageAlt: DEFAULT_OG_IMAGE_ALT,
      ogType: "website",
      robots: "index, follow",
      sectionMood: "achievements",
    };
  }

  if (cleanPath === "/contact") {
    return {
      title: "Contact & Collaboration | Aarush Roy",
      description:
        "Get in touch with Aarush Roy for software engineering internships, collaborative web projects, and open-source discussions.",
      canonicalUrl,
      ogImage: DEFAULT_OG_IMAGE,
      ogImageAlt: DEFAULT_OG_IMAGE_ALT,
      ogType: "website",
      robots: "index, follow",
      sectionMood: "contact",
    };
  }

  return {
    title: "404 — Page Not Found | Aarush Roy",
    description:
      "The requested page could not be found on Aarush Roy's portfolio.",
    canonicalUrl,
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: DEFAULT_OG_IMAGE_ALT,
    ogType: "website",
    robots: "noindex, follow",
    sectionMood: "home",
  };
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}

export function buildProjectJsonLd(repo: GitHubRepository) {
  const slug = getProjectSlug(repo);
  const pageUrl = `${SITE_URL}/projects/${slug}`;
  const isLive = repo.category === "LIVE" && Boolean(repo.verifiedLiveUrl);
  const description =
    repo.curatedSummary ||
    repo.description ||
    `Public software repository ${repo.full_name} by Aarush Roy.`;

  const graph: Record<string, unknown>[] = [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Projects", path: "/projects" },
      { name: repo.displayTitle, path: `/projects/${slug}` },
    ]),
    {
      "@type": "SoftwareSourceCode",
      "@id": `${pageUrl}#source`,
      name: repo.displayTitle,
      description,
      url: pageUrl,
      codeRepository: repo.html_url,
      author: { "@id": PERSON_ID },
      programmingLanguage:
        repo.technologies && repo.technologies.length > 0
          ? repo.technologies
          : repo.language
            ? [repo.language]
            : undefined,
    },
  ];

  if (isLive && repo.verifiedLiveUrl) {
    graph.push({
      "@type": "SoftwareApplication",
      "@id": `${pageUrl}#app`,
      name: repo.displayTitle,
      description,
      url: repo.verifiedLiveUrl,
      applicationCategory: "WebApplication",
      operatingSystem: "Any",
      author: { "@id": PERSON_ID },
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function buildRouteJsonLd(pathname: string): Record<string, unknown> | null {
  const cleanPath = normalizePathname(pathname);

  if (cleanPath === "/") {
    return null; // Handled statically in index.html @graph
  }

  const labelMap: Record<string, string> = {
    "/about": "About",
    "/projects": "Projects",
    "/github": "GitHub",
    "/leetcode": "LeetCode",
    "/achievements": "Achievements",
    "/contact": "Contact",
  };

  if (labelMap[cleanPath]) {
    return {
      "@context": "https://schema.org",
      "@graph": [
        buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: labelMap[cleanPath], path: cleanPath },
        ]),
      ],
    };
  }

  return null;
}

export function setDocumentMeta(meta: RouteSeoMeta): void {
  if (typeof document === "undefined") return;

  document.title = meta.title;

  const setMetaTag = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute("content", content);
    }
  };

  setMetaTag('meta[name="description"]', meta.description);
  setMetaTag('meta[name="robots"]', meta.robots);
  setMetaTag('meta[property="og:type"]', meta.ogType);
  setMetaTag('meta[property="og:title"]', meta.title);
  setMetaTag('meta[property="og:description"]', meta.description);
  setMetaTag('meta[property="og:url"]', meta.canonicalUrl);
  setMetaTag('meta[property="og:image"]', meta.ogImage);
  setMetaTag('meta[property="og:image:secure_url"]', meta.ogImage);
  setMetaTag('meta[property="og:image:alt"]', meta.ogImageAlt);
  setMetaTag('meta[name="twitter:url"]', meta.canonicalUrl);
  setMetaTag('meta[name="twitter:title"]', meta.title);
  setMetaTag('meta[name="twitter:description"]', meta.description);
  setMetaTag('meta[name="twitter:image"]', meta.ogImage);
  setMetaTag('meta[name="twitter:image:alt"]', meta.ogImageAlt);

  const canonicalEl = document.querySelector('link[rel="canonical"]');
  if (canonicalEl) {
    canonicalEl.setAttribute("href", meta.canonicalUrl);
  }
}

const ROUTE_JSONLD_ID = "route-jsonld";

export function setRouteJsonLd(data: Record<string, unknown> | null): void {
  if (typeof document === "undefined") return;

  const existing = document.getElementById(ROUTE_JSONLD_ID);
  if (!data) {
    if (existing) existing.remove();
    return;
  }

  let script = existing as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = ROUTE_JSONLD_ID;
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}
