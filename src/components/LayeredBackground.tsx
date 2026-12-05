import React, { useEffect, useRef, useState } from "react";
import "./studio-light.css";

interface LayeredBackgroundProps {
  activeSection?: string;
}

interface StudioRoutePreset {
  x: string;
  y: string;
  spotOpacity: string;
}

const STUDIO_ROUTE_PRESETS: Record<string, StudioRoutePreset> = {
  home: { x: "76%", y: "22%", spotOpacity: "1" },
  about: { x: "24%", y: "20%", spotOpacity: "0.65" },
  education: { x: "24%", y: "20%", spotOpacity: "0.65" },
  skills: { x: "24%", y: "20%", spotOpacity: "0.65" },
  timeline: { x: "24%", y: "20%", spotOpacity: "0.65" },
  projects: { x: "70%", y: "26%", spotOpacity: "0.65" },
  explore: { x: "70%", y: "26%", spotOpacity: "0.65" },
  "github-archive": { x: "82%", y: "18%", spotOpacity: "0.6" },
  leetcode: { x: "18%", y: "24%", spotOpacity: "0.6" },
  achievements: { x: "68%", y: "20%", spotOpacity: "0.6" },
  contact: { x: "50%", y: "26%", spotOpacity: "0.7" },
};

const CONCENTRIC_RADII = [170, 260, 370, 500, 650] as const;

export const LayeredBackground: React.FC<LayeredBackgroundProps> = React.memo(
  ({ activeSection = "home" }) => {
    const spotlightRef = useRef<HTMLDivElement>(null);
    const [canRunSpotlight, setCanRunSpotlight] = useState(false);

    useEffect(() => {
      if (typeof window === "undefined") return;

      const finePointerMq = window.matchMedia(
        "(min-width: 768px) and (hover: hover) and (pointer: fine)"
      );
      const reducedMotionMq = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      );

      const updateEligibility = () => {
        setCanRunSpotlight(
          finePointerMq.matches && !reducedMotionMq.matches
        );
      };

      updateEligibility();
      finePointerMq.addEventListener("change", updateEligibility);
      reducedMotionMq.addEventListener("change", updateEligibility);

      return () => {
        finePointerMq.removeEventListener("change", updateEligibility);
        reducedMotionMq.removeEventListener("change", updateEligibility);
      };
    }, []);

    useEffect(() => {
      const spotEl = spotlightRef.current;
      if (!spotEl || !canRunSpotlight || typeof window === "undefined") {
        return;
      }

      let targetX = window.innerWidth * 0.72;
      let targetY = window.innerHeight * 0.28;
      let currentX = targetX;
      let currentY = targetY;
      let rafId: number | null = null;
      let isRunning = false;

      const writeSpotTransform = (x: number, y: number) => {
        spotEl.style.transform = `translate3d(${(x - 280).toFixed(1)}px, ${(
          y - 280
        ).toFixed(1)}px, 0)`;
      };

      writeSpotTransform(currentX, currentY);

      const tick = () => {
        const dx = targetX - currentX;
        const dy = targetY - currentY;

        currentX += dx * 0.14;
        currentY += dy * 0.14;

        writeSpotTransform(currentX, currentY);

        if (Math.abs(dx) > 0.35 || Math.abs(dy) > 0.35) {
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
    }, [canRunSpotlight]);

    const preset =
      STUDIO_ROUTE_PRESETS[activeSection] || STUDIO_ROUTE_PRESETS.home;

    const inlineTokens = {
      "--sl-x": preset.x,
      "--sl-y": preset.y,
      "--sl-spot-opacity": preset.spotOpacity,
    } as React.CSSProperties;

    return (
      <div
        aria-hidden="true"
        data-route-mood={activeSection}
        style={inlineTokens}
        className="sl-root"
      >
        {/* a. Base: linear-gradient(180deg, base-top, base-bottom) */}
        <div className="sl-base" />

        {/* b. Key light (.sl-key) */}
        <div className="sl-key" />

        {/* c. Bloom (.sl-bloom) */}
        <div className="sl-bloom" />

        {/* d. Halo (.sl-halo): 5 static concentric rings + 2 GPU-rotated orbits */}
        <div className="sl-halo">
          {/* Static concentric rings r = 170, 260, 370, 500, 650 */}
          <svg
            viewBox="-700 -700 1400 1400"
            className="sl-halo-svg"
            focusable="false"
          >
            {CONCENTRIC_RADII.map((r) => (
              <circle
                key={r}
                cx="0"
                cy="0"
                r={r}
                fill="none"
                stroke="var(--sl-ring)"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>

          {/* Orbit A: dotted circle r=315 (dasharray 2 14, round caps) + satellite dot (r 3.5) at (315, 0), 90s forward */}
          <div className="sl-orbit sl-orbit-a">
            <svg
              viewBox="-700 -700 1400 1400"
              className="sl-halo-svg"
              focusable="false"
            >
              <circle
                cx="0"
                cy="0"
                r="315"
                fill="none"
                stroke="var(--sl-ring-accent)"
                strokeWidth="1"
                strokeDasharray="2 14"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
              <circle
                cx="315"
                cy="0"
                r="3.5"
                fill="var(--sl-ring-accent)"
              />
            </svg>
          </div>

          {/* Orbit B: dotted circle r=435 (dasharray 1 10) + satellite dot (r 2.5) at (-435, 0), 140s reverse */}
          <div className="sl-orbit sl-orbit-b">
            <svg
              viewBox="-700 -700 1400 1400"
              className="sl-halo-svg"
              focusable="false"
            >
              <circle
                cx="0"
                cy="0"
                r="435"
                fill="none"
                stroke="var(--sl-ring-accent)"
                strokeWidth="1"
                strokeDasharray="1 10"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
              <circle
                cx="-435"
                cy="0"
                r="2.5"
                fill="var(--sl-ring-accent)"
              />
            </svg>
          </div>
        </div>

        {/* e. Vignette */}
        <div className="sl-vignette" />

        {/* f. Cursor spotlight (desktop fine pointer only, no reduced motion) */}
        {canRunSpotlight && (
          <div ref={spotlightRef} className="sl-spotlight" />
        )}

        {/* g. Grain: 160px tiled data-URI SVG with feTurbulence (hidden below 768px) */}
        <div className="sl-grain" />
      </div>
    );
  }
);
