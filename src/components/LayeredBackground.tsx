import React, { useEffect, useRef, useState } from "react";

interface LayeredBackgroundProps {
  activeSection?: string;
}

interface RouteGlowPreset {
  topGlowTop: string;
  topGlowLeft: string;
  bottomGlowBottom: string;
  bottomGlowRight: string;
  swapHues?: boolean;
}

const ROUTE_GLOW_PRESETS: Record<string, RouteGlowPreset> = {
  home: {
    topGlowTop: "-14%",
    topGlowLeft: "-10%",
    bottomGlowBottom: "-16%",
    bottomGlowRight: "-10%",
    swapHues: false,
  },
  about: {
    topGlowTop: "-10%",
    topGlowLeft: "8%",
    bottomGlowBottom: "-12%",
    bottomGlowRight: "-6%",
    swapHues: false,
  },
  projects: {
    topGlowTop: "-12%",
    topGlowLeft: "18%",
    bottomGlowBottom: "-14%",
    bottomGlowRight: "12%",
    swapHues: true,
  },
  "github-archive": {
    topGlowTop: "-8%",
    topGlowLeft: "-12%",
    bottomGlowBottom: "-18%",
    bottomGlowRight: "4%",
    swapHues: false,
  },
  leetcode: {
    topGlowTop: "-14%",
    topGlowLeft: "4%",
    bottomGlowBottom: "-10%",
    bottomGlowRight: "-12%",
    swapHues: true,
  },
  achievements: {
    topGlowTop: "-10%",
    topGlowLeft: "-6%",
    bottomGlowBottom: "-14%",
    bottomGlowRight: "8%",
    swapHues: false,
  },
  contact: {
    topGlowTop: "-16%",
    topGlowLeft: "12%",
    bottomGlowBottom: "-10%",
    bottomGlowRight: "-8%",
    swapHues: true,
  },
};

/**
 * Pre-rendered 160x160 monochrome noise PNG tile (2-bit grayscale data URI),
 * repeated at 3-4% opacity on desktop (>= 768px) to replace heavy full-screen feTurbulence SVG filters.
 */
const NOISE_TILE_160_DATA_URI =
  "url(\"data:image/png;base64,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\")";

/**
 * Pure CSS + Lightweight Fixed Background System
 * - Single hue family: Emerald (rgba(52,211,153,0.08)) + Acid Lime (rgba(200,255,61,0.06) dark, 0.05 light).
 * - Desktop 3-layer architectural grid:
 *   1. Column rails: 1px vertical lines (~3% opacity) aligned to .container-1200 (left edge, right edge, and every third of the 12 columns).
 *   2. 64px base graph (~3% opacity) with "+" registration marks at every fourth intersection (256px SVG data-URI tile, ~6% opacity).
 *   3. Flashlight grid: 64px grid (~14-16% opacity) inside a 260px radial mask around (--mx, --my) updated in requestAnimationFrame;
 *      without a fine pointer (or before movement), parked statically behind the hero portrait (~76% x, 36% y).
 * - All grid layers fade out toward the bottom of the viewport so text areas stay clean.
 * - Pre-rendered 160px noise tile repeated at 3-4% opacity, disabled under 768px.
 * - Mobile and prefers-reduced-motion: static glows + base graph only; no flashlight, no drift.
 */
export const LayeredBackground: React.FC<LayeredBackgroundProps> = ({
  activeSection = "home",
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const [hasFinePointer, setHasFinePointer] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const preset = ROUTE_GLOW_PRESETS[activeSection] || ROUTE_GLOW_PRESETS.home;

  useEffect(() => {
    if (typeof window === "undefined") return;

    const desktopMq = window.matchMedia("(min-width: 768px)");
    const finePointerMq = window.matchMedia(
      "(min-width: 768px) and (hover: hover) and (pointer: fine)"
    );
    const reducedMotionMq = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const updateCapabilities = () => {
      setIsDesktop(desktopMq.matches);
      setHasFinePointer(finePointerMq.matches);
      setReducedMotion(reducedMotionMq.matches);
    };

    updateCapabilities();
    desktopMq.addEventListener("change", updateCapabilities);
    finePointerMq.addEventListener("change", updateCapabilities);
    reducedMotionMq.addEventListener("change", updateCapabilities);

    return () => {
      desktopMq.removeEventListener("change", updateCapabilities);
      finePointerMq.removeEventListener("change", updateCapabilities);
      reducedMotionMq.removeEventListener("change", updateCapabilities);
    };
  }, []);

  useEffect(() => {
    const wrapperEl = wrapperRef.current;
    if (!wrapperEl) return;

    // Default static park position behind the hero portrait (columns 8-12 on desktop)
    const defaultX =
      typeof window !== "undefined" ? window.innerWidth * 0.74 : 980;
    const defaultY =
      typeof window !== "undefined" ? window.innerHeight * 0.36 : 320;

    wrapperEl.style.setProperty("--mx", `${defaultX.toFixed(1)}px`);
    wrapperEl.style.setProperty("--my", `${defaultY.toFixed(1)}px`);

    if (!isDesktop || !hasFinePointer || reducedMotion) {
      return;
    }

    let targetX = defaultX;
    let targetY = defaultY;
    let currentX = targetX;
    let currentY = targetY;
    let rafId: number | null = null;
    let isRunning = false;

    const tick = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;

      currentX += dx * 0.16;
      currentY += dy * 0.16;

      wrapperEl.style.setProperty("--mx", `${currentX.toFixed(1)}px`);
      wrapperEl.style.setProperty("--my", `${currentY.toFixed(1)}px`);

      if (Math.abs(dx) > 0.4 || Math.abs(dy) > 0.4) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        isRunning = false;
        rafId = null;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isRunning) {
        isRunning = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [isDesktop, hasFinePointer, reducedMotion]);

  const primaryCore = preset.swapHues
    ? "var(--bg-glow-lime)"
    : "var(--bg-glow-emerald)";
  const primaryMid = preset.swapHues
    ? "var(--bg-glow-lime-mid)"
    : "var(--bg-glow-emerald-mid)";
  const secondaryCore = preset.swapHues
    ? "var(--bg-glow-emerald)"
    : "var(--bg-glow-lime)";
  const secondaryMid = preset.swapHues
    ? "var(--bg-glow-emerald-mid)"
    : "var(--bg-glow-lime-mid)";

  const cssVars = {
    "--route-glow-top": preset.topGlowTop,
    "--route-glow-left": preset.topGlowLeft,
    "--route-glow-bottom": preset.bottomGlowBottom,
    "--route-glow-right": preset.bottomGlowRight,
    "--route-glow-1-core": primaryCore,
    "--route-glow-1-mid": primaryMid,
    "--route-glow-2-core": secondaryCore,
    "--route-glow-2-mid": secondaryMid,
    "--mx": "74%",
    "--my": "36%",
  } as React.CSSProperties;

  const showFlashlight = isDesktop && !reducedMotion;

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      style={cssVars}
      className="fixed inset-0 z-0 pointer-events-none select-none overflow-clip bg-canvas"
    >
      {/* Layer 1: Base Solid Token with Soft Vertical Top-to-Base Surface Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, var(--bg-canvas-top) 0%, var(--bg-canvas) 62%, var(--bg-canvas) 100%)",
        }}
      />

      {/* Layer 2A: Pre-Blurred Top-Left Emerald/Lime Radial Glow (48s transform-only drift on desktop, static on mobile/reduced-motion) */}
      <div
        className="absolute w-[78vw] max-w-[920px] aspect-square rounded-full animate-bg-glow-primary transition-[top,left] duration-700 ease-out"
        style={{
          top: "var(--route-glow-top)",
          left: "var(--route-glow-left)",
          background:
            "radial-gradient(circle, var(--route-glow-1-core) 0%, var(--route-glow-1-mid) 38%, transparent 70%)",
        }}
      />

      {/* Layer 2B: Pre-Blurred Bottom-Right Lime/Emerald Radial Glow (56s transform-only drift on desktop, static on mobile/reduced-motion) */}
      <div
        className="absolute w-[74vw] max-w-[860px] aspect-square rounded-full animate-bg-glow-secondary transition-[bottom,right] duration-700 ease-out"
        style={{
          bottom: "var(--route-glow-bottom)",
          right: "var(--route-glow-right)",
          background:
            "radial-gradient(circle, var(--route-glow-2-core) 0%, var(--route-glow-2-mid) 38%, transparent 70%)",
        }}
      />

      {/* Layer 3: Architectural Grid Stack (Fades out toward bottom of viewport) */}
      <div className="absolute inset-0 bg-grid-bottom-fade">
        {/* 3a. 64px Base Graph (~3% opacity) with "+" registration marks at every 4th intersection (~6% opacity) */}
        <div className="absolute inset-0 bg-architectural-grid" />

        {/* 3b. Desktop Column Rails (~3% opacity): left edge, right edge, and every third of the 12 columns tied to .container-1200 */}
        <div className="hidden md:block absolute inset-0">
          <div className="container-1200 h-full">
            <div
              className="w-full h-full grid grid-cols-3 border-x"
              style={{ borderColor: "var(--bg-rail-line)" }}
            >
              <div
                className="h-full border-r"
                style={{ borderColor: "var(--bg-rail-line)" }}
              />
              <div
                className="h-full border-r"
                style={{ borderColor: "var(--bg-rail-line)" }}
              />
              <div className="h-full" />
            </div>
          </div>
        </div>

        {/* 3c. Flashlight 64px Grid (~14-16% opacity inside 260px radial mask around --mx, --my; parked behind hero portrait without fine pointer; disabled on mobile & reduced-motion) */}
        {showFlashlight && (
          <div className="hidden md:block absolute inset-0 bg-flashlight-grid" />
        )}
      </div>

      {/* Layer 4: Pre-rendered 160px Noise Tile Data-URI PNG at 3-4% opacity (Desktop >= 768px only) */}
      <div
        className="hidden md:block absolute inset-0 bg-repeat"
        style={{
          backgroundImage: NOISE_TILE_160_DATA_URI,
          backgroundSize: "160px 160px",
          opacity: "var(--bg-grain-opacity, 0.035)",
        }}
      />
    </div>
  );
};
