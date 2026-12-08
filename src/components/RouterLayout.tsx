import React, { Suspense, useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { CursorFloatingTarget } from "./CursorFloatingTarget";
import { LayeredBackground } from "./LayeredBackground";
import { PageSkeleton } from "./PageSkeleton";
import { ContentStudioModal } from "./ContentStudioModal";
import { usePortfolioData } from "../hooks/usePortfolioData";
import { useRouteMoodObserver } from "../hooks/useRouteMoodObserver";
import { ScrollTrigger, registerGsapPlugins } from "../animations/gsapConfig";
import {
  CURATED_FEATURED_PROJECTS,
  getProjectSlug,
} from "../data/featuredProjects";

const CANONICAL_BASE = "https://portfolio-phi-rosy-naxk1nm8m0.vercel.app";

interface RouteSeoMeta {
  title: string;
  description: string;
  sectionMood: string;
}

function getRouteMeta(pathname: string): RouteSeoMeta {
  if (pathname === "/") {
    return {
      title: "Aarush Roy — Software Developer & CSE Portfolio",
      description:
        "Portfolio of Aarush Roy, a B.Tech CSE student at KIIT building live web applications and practicing data structures, algorithms, and full-stack engineering.",
      sectionMood: "home",
    };
  }
  if (pathname.startsWith("/about")) {
    return {
      title: "About, Education & Engineering Journey — Aarush Roy",
      description:
        "Academic foundation at KIIT (B.Tech CSE), schooling journey, categorized technical skills, and chronological development timeline of Aarush Roy.",
      sectionMood: "about",
    };
  }
  if (pathname === "/projects") {
    return {
      title: "Featured Projects & Engineering Case Studies — Aarush Roy",
      description:
        "Featured software projects and verified live web deployments built by Aarush Roy across @Aarushroy2007 and @Rikverse.",
      sectionMood: "projects",
    };
  }
  if (pathname.startsWith("/projects/")) {
    const slug = pathname.replace("/projects/", "").replace(/\/+$/, "");
    const matched = CURATED_FEATURED_PROJECTS.find(
      (p) => getProjectSlug(p.fullName) === slug.toLowerCase()
    );
    if (matched) {
      return {
        title: `${matched.displayTitle} — Case Study | Aarush Roy`,
        description: matched.curatedSummary,
        sectionMood: "projects",
      };
    }
    return {
      title: `${slug} — Project Case Study | Aarush Roy`,
      description:
        "Detailed software architecture, live deployment verification, and repository metadata for this project by Aarush Roy.",
      sectionMood: "projects",
    };
  }
  if (pathname.startsWith("/github")) {
    return {
      title: "GitHub Profiles & Repository Archive — Aarush Roy",
      description:
        "Combined public GitHub profiles (@Aarushroy2007 and @Rikverse), 12-month contribution calendar, and searchable repository archive.",
      sectionMood: "github-archive",
    };
  }
  if (pathname.startsWith("/leetcode")) {
    return {
      title: "LeetCode Analytics & Problem Solving (@Aarush2025) — Aarush Roy",
      description:
        "LeetCode problem-solving metrics, difficulty distribution, DSA topic tags, languages, badges, and milestones for @Aarush2025.",
      sectionMood: "leetcode",
    };
  }
  if (pathname.startsWith("/achievements")) {
    return {
      title: "Achievements, Certifications & Milestones — Aarush Roy",
      description:
        "Academic, technical, competition, hackathon, and certification ledger for Aarush Roy at KIIT.",
      sectionMood: "achievements",
    };
  }
  if (pathname.startsWith("/contact")) {
    return {
      title: "Contact & Collaboration — Aarush Roy",
      description:
        "Connect with Aarush Roy for software engineering internships, collaborative web projects, and technical discussions.",
      sectionMood: "contact",
    };
  }
  return {
    title: "404 — Page Not Found | Aarush Roy",
    description:
      "Portfolio of Aarush Roy, a B.Tech CSE student at KIIT building live web applications and practicing data structures, algorithms, and full-stack engineering.",
    sectionMood: "home",
  };
}

export const RouterLayout: React.FC = () => {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const { canUseStudio } = usePortfolioData();
  const isFirstMount = useRef(true);

  const meta = getRouteMeta(location.pathname);
  const activeMood = useRouteMoodObserver(location.pathname, meta.sectionMood);

  useEffect(() => {
    registerGsapPlugins();
  }, []);

  // Update document title, meta description, OpenGraph/Twitter tags, canonical URL, scroll position, and h1 focus on route change
  useEffect(() => {
    document.title = meta.title;

    const cleanPath =
      location.pathname === "/" ? "/" : location.pathname.replace(/\/+$/, "");
    const canonicalUrl = `${CANONICAL_BASE}${cleanPath}`;

    const setMetaTag = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute("content", content);
      }
    };

    setMetaTag('meta[name="description"]', meta.description);
    setMetaTag('meta[property="og:title"]', meta.title);
    setMetaTag('meta[property="og:description"]', meta.description);
    setMetaTag('meta[property="og:url"]', canonicalUrl);
    setMetaTag('meta[name="twitter:url"]', canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', meta.title);
    setMetaTag('meta[name="twitter:description"]', meta.description);

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute("href", canonicalUrl);
    }

    // Scroll to #hash target if present, otherwise scroll to top
    if (location.hash) {
      const targetId = location.hash.slice(1);
      window.setTimeout(() => {
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
          });
        }
      }, 90);
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }

    // Move keyboard/screen-reader focus to the page <h1> on client-side route transitions
    if (isFirstMount.current) {
      isFirstMount.current = false;
    } else {
      const focusTimer = window.setTimeout(() => {
        const heading = document.querySelector<HTMLElement>(
          "#main-content h1"
        );
        if (heading) {
          if (!heading.hasAttribute("tabindex")) {
            heading.setAttribute("tabindex", "-1");
          }
          heading.focus({ preventScroll: true });
        }
      }, 60);
      return () => window.clearTimeout(focusTimer);
    }

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);

    return () => window.clearTimeout(refreshTimer);
  }, [
    location.pathname,
    location.hash,
    meta.title,
    meta.description,
    prefersReducedMotion,
  ]);

  return (
    <div
      data-route-mood={activeMood}
      className="min-h-screen w-full max-w-full bg-canvas text-ink transition-colors duration-200 overflow-x-clip relative flex flex-col justify-between"
    >
      {/* Global Cinematic Editorial Background System (mounted once, driven by [data-route-mood] CSS variables) */}
      <LayeredBackground activeSection={activeMood} />

      {/* STEP 5: Short Accent-Colored Page Wipe (~350ms) that never blocks content */}
      {!prefersReducedMotion && (
        <AnimatePresence mode="popLayout">
          <motion.div
            key={`wipe-${location.pathname}`}
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 1, transformOrigin: "0% 50%" }}
            animate={{
              scaleX: [0, 1, 0],
              transformOrigin: ["0% 50%", "0% 50%", "100% 50%"],
            }}
            transition={{
              duration: 0.35,
              times: [0, 0.45, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-1 bg-accent"
          />
        </AnimatePresence>
      )}

      {/* Skip-to-Content Link for Keyboard & Screen Reader Users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-xs focus:bg-accent focus:text-on-accent focus:font-mono focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar />

      <main
        id="main-content"
        tabIndex={-1}
        className="relative z-20 flex-1 w-full max-w-full overflow-x-clip focus:outline-none"
      >
        <Suspense fallback={<PageSkeleton />}>
          <motion.div
            key={location.pathname}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.42,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Outlet />
          </motion.div>
        </Suspense>
      </main>

      <Footer />
      {canUseStudio && (
        <Suspense fallback={null}>
          <ContentStudioModal />
        </Suspense>
      )}
      <CursorFloatingTarget />
    </div>
  );
};
