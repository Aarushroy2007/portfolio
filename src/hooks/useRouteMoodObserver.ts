import { useEffect, useState } from "react";

export type RouteMood =
  | "home"
  | "explore"
  | "about"
  | "education"
  | "skills"
  | "timeline"
  | "projects"
  | "github-archive"
  | "leetcode"
  | "achievements"
  | "contact";

const VALID_MOODS = new Set<string>([
  "home",
  "explore",
  "about",
  "education",
  "skills",
  "timeline",
  "projects",
  "github-archive",
  "leetcode",
  "achievements",
  "contact",
]);

function resolveSectionMood(el: Element, fallbackMood: string): string {
  const explicitMood = el.getAttribute("data-route-mood-section");
  if (explicitMood && VALID_MOODS.has(explicitMood)) {
    return explicitMood;
  }
  const id = el.id?.trim();
  if (id && VALID_MOODS.has(id)) {
    return id;
  }
  return fallbackMood;
}

function syncRootAttributes(mood: string) {
  if (typeof document === "undefined") return;
  document.documentElement.setAttribute("data-route-mood", mood);
  const appRoot = document.getElementById("root");
  if (appRoot) {
    appRoot.setAttribute("data-route-mood", mood);
  }
}

/**
 * Observes route changes and in-page <section> elements via IntersectionObserver
 * to keep `data-route-mood` synchronized on the root element (`<html>`, `#root`,
 * and RouterLayout wrapper), driving smooth route- and section-based background glow shifts.
 */
export function useRouteMoodObserver(
  pathname: string,
  routeDefaultMood: string
): string {
  const [activeMood, setActiveMood] = useState<string>(routeDefaultMood);

  // Immediately apply the route's default mood upon navigation
  useEffect(() => {
    setActiveMood(routeDefaultMood);
    syncRootAttributes(routeDefaultMood);
  }, [pathname, routeDefaultMood]);

  // Keep root DOM attributes synchronized whenever activeMood changes
  useEffect(() => {
    syncRootAttributes(activeMood);
  }, [activeMood]);

  // Observe visible sections within #main-content as the user scrolls or lazy pages mount
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const ratios = new Map<Element, number>();

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio > 0) {
            ratios.set(entry.target, entry.intersectionRatio);
          } else {
            ratios.delete(entry.target);
          }
        }

        let bestTarget: Element | null = null;
        let bestRatio = 0;

        ratios.forEach((ratio, target) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestTarget = target;
          }
        });

        if (bestTarget) {
          const nextMood = resolveSectionMood(bestTarget, routeDefaultMood);
          setActiveMood((prev) => (prev === nextMood ? prev : nextMood));
        }
      },
      {
        root: null,
        rootMargin: "-20% 0px -30% 0px",
        threshold: [0, 0.15, 0.3, 0.5, 0.75],
      }
    );

    const observedElements = new Set<Element>();

    const collectAndObserveSections = () => {
      const mainEl = document.getElementById("main-content") || document.body;
      const candidates = mainEl.querySelectorAll(
        "section[id], [data-route-mood-section]"
      );
      candidates.forEach((el) => {
        if (!observedElements.has(el)) {
          observedElements.add(el);
          intersectionObserver.observe(el);
        }
      });
    };

    collectAndObserveSections();

    // Watch #main-content for lazy-loaded route children mounting after Suspense resolves
    const mainContainer = document.getElementById("main-content");
    let mutationObserver: MutationObserver | null = null;

    if (mainContainer && typeof MutationObserver !== "undefined") {
      mutationObserver = new MutationObserver(() => {
        collectAndObserveSections();
      });
      mutationObserver.observe(mainContainer, {
        childList: true,
        subtree: true,
      });
    }

    return () => {
      if (mutationObserver) {
        mutationObserver.disconnect();
      }
      intersectionObserver.disconnect();
      observedElements.clear();
      ratios.clear();
    };
  }, [pathname, routeDefaultMood]);

  return activeMood;
}
