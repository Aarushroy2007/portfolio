import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export type BackgroundSectionMood =
  | "home"
  | "about"
  | "education"
  | "skills"
  | "projects"
  | "github-archive"
  | "leetcode"
  | "coding-journey"
  | "timeline"
  | "achievements"
  | "contact";

interface LayeredBackgroundProps {
  activeSection?: string;
}

const OBSERVED_SECTION_IDS: BackgroundSectionMood[] = [
  "home",
  "about",
  "education",
  "skills",
  "projects",
  "github-archive",
  "leetcode",
  "coding-journey",
  "timeline",
  "achievements",
  "contact",
];

export const LayeredBackground: React.FC<LayeredBackgroundProps> = ({
  activeSection = "home",
}) => {
  const [sectionMood, setSectionMood] = useState<string>(activeSection);
  const [enableDesktopInteractive, setEnableDesktopInteractive] = useState<boolean>(false);
  const [isTabHidden, setIsTabHidden] = useState<boolean>(false);

  // Motion values for zero-re-render pointer spotlight tracking
  const rawX = useMotionValue(-9999);
  const rawY = useMotionValue(-9999);

  const springX = useSpring(rawX, {
    stiffness: 180,
    damping: 28,
    mass: 0.45,
  });
  const springY = useSpring(rawY, {
    stiffness: 180,
    damping: 28,
    mass: 0.45,
  });

  // Keep sectionMood synced with prop fallback
  useEffect(() => {
    if (activeSection) {
      setSectionMood(activeSection);
    }
  }, [activeSection]);

  // Detect fine-pointer desktop (>= 768px) and prefers-reduced-motion
  useEffect(() => {
    if (typeof window === "undefined") return;

    const finePointerMq = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 768px)"
    );
    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateCapability = () => {
      const canAnimate = finePointerMq.matches && !reducedMotionMq.matches;
      setEnableDesktopInteractive(canAnimate);
      if (canAnimate) {
        rawX.set(window.innerWidth * 0.5);
        rawY.set(window.innerHeight * 0.34);
      }
    };

    updateCapability();
    finePointerMq.addEventListener("change", updateCapability);
    reducedMotionMq.addEventListener("change", updateCapability);

    return () => {
      finePointerMq.removeEventListener("change", updateCapability);
      reducedMotionMq.removeEventListener("change", updateCapability);
    };
  }, [rawX, rawY]);

  // Pause animations & pointer updates when browser tab is hidden
  useEffect(() => {
    if (typeof document === "undefined") return;

    const handleVisibilityChange = () => {
      setIsTabHidden(document.visibilityState === "hidden");
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  // Section identity observer (shifts glow mood & position smoothly across sections)
  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;

    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.intersectionRatio);
        }

        let bestId: string | null = null;
        let bestRatio = 0;

        for (const [id, ratio] of ratios.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestId && bestRatio > 0.12) {
          setSectionMood(bestId);
        }
      },
      {
        threshold: [0.15, 0.35, 0.6],
        rootMargin: "-10% 0px -25% 0px",
      }
    );

    for (const id of OBSERVED_SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  // RAF-coalesced pointer tracking on desktop fine-pointer devices (zero React re-renders)
  useEffect(() => {
    if (!enableDesktopInteractive || isTabHidden || typeof window === "undefined") {
      return;
    }

    let rafId = 0;
    let latestX = window.innerWidth * 0.5;
    let latestY = window.innerHeight * 0.34;

    const flushPointer = () => {
      rafId = 0;
      rawX.set(latestX);
      rawY.set(latestY);
    };

    const handlePointerMove = (e: PointerEvent) => {
      latestX = e.clientX;
      latestY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(flushPointer);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [enableDesktopInteractive, isTabHidden, rawX, rawY]);

  const isHeroActive = sectionMood === "home";

  return (
    <div
      aria-hidden="true"
      data-bg-section={sectionMood}
      data-bg-paused={isTabHidden ? "true" : "false"}
      className="layered-site-bg fixed inset-0 z-0 pointer-events-none select-none overflow-clip"
    >
      {/* Layer 1: Base solid token color with soft vertical top-surface gradient */}
      <div className="bg-layer-base absolute inset-0" />

      {/* Layer 2: Ambient pre-blurred radial glows (48s & 56s transform-only drift on desktop) */}
      <div className="bg-layer-glow-primary absolute" />
      <div className="bg-layer-glow-secondary absolute" />

      {/* Layer 3a: Faint 1px dot grid with smooth radial edge & center-prose mask */}
      <div className="bg-layer-dot-grid absolute inset-0" />

      {/* Layer 3b: Subtle film-grain texture overlay (~3.5% opacity) */}
      <div className="bg-layer-film-grain absolute inset-0" />

      {/* Layer 4: Desktop fine-pointer cursor spotlight (strongest in Hero, softer elsewhere) */}
      {enableDesktopInteractive && (
        <motion.div
          style={{
            x: springX,
            y: springY,
            translateX: "-50%",
            translateY: "-50%",
          }}
          className={`bg-layer-cursor-spotlight fixed top-0 left-0 w-[620px] h-[620px] rounded-full will-change-transform transition-opacity duration-700 ${
            isHeroActive ? "opacity-100" : "opacity-45"
          }`}
        />
      )}

      {/* Layer 6: Top & bottom vignette preserving >= 4.5:1 AA contrast across all sections */}
      <div className="bg-layer-vignette absolute inset-0" />
    </div>
  );
};
