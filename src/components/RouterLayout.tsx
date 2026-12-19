import React, { Suspense, useEffect, useMemo, useRef } from "react";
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
  buildRouteJsonLd,
  getRouteMeta,
  setDocumentMeta,
  setRouteJsonLd,
} from "../config/seo";

export const RouterLayout: React.FC = () => {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const { canUseStudio } = usePortfolioData();
  const isFirstMount = useRef(true);

  const meta = useMemo(
    () => getRouteMeta(location.pathname),
    [location.pathname]
  );
  const activeMood = useRouteMoodObserver(location.pathname, meta.sectionMood);

  useEffect(() => {
    registerGsapPlugins();
  }, []);

  // Update document title, meta description, OpenGraph/Twitter tags, canonical URL, robots, JSON-LD, scroll position, and h1 focus on route change
  useEffect(() => {
    setDocumentMeta(meta);
    if (!location.pathname.startsWith("/projects/")) {
      setRouteJsonLd(buildRouteJsonLd(location.pathname));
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
  }, [location.pathname, location.hash, meta, prefersReducedMotion]);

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
