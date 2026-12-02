import React, { useEffect, useRef, useState } from "react";

interface LayeredBackgroundProps {
  activeSection?: string;
}

/**
 * Global Cinematic Editorial Background System
 * - Mounted once globally inside RouterLayout.tsx.
 * - Consumes route-based CSS variables (`--route-glow-*` and `--section-glow`) inherited from
 *   the parent `[data-route-mood]` wrapper in `RouterLayout.tsx`.
 * - Uses standard Tailwind utilities combined with the layered background classes defined in `src/index.css`.
 */
export const LayeredBackground: React.FC<LayeredBackgroundProps> = React.memo(
  ({ activeSection }) => {
    const wrapperRef = useRef<HTMLDivElement>(null);
    const [isDesktop, setIsDesktop] = useState(false);
    const [hasFinePointer, setHasFinePointer] = useState(false);
    const [reducedMotion, setReducedMotion] = useState(false);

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

        currentX += dx * 0.14;
        currentY += dy * 0.14;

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

    const showFlashlight = isDesktop && !reducedMotion;

    return (
      <div
        ref={wrapperRef}
        aria-hidden="true"
        data-route-mood={activeSection}
        className="fixed inset-0 z-0 pointer-events-none select-none overflow-clip bg-canvas bg-cinematic-canvas"
      >
        {/* Layer 1A: Large Slow-Drifting Muted Bronze / Champagne Radial Light Field (600ms route shift) */}
        <div className="absolute w-[82vw] max-w-[960px] aspect-square rounded-full bg-route-glow-primary animate-bg-glow-primary transition-[top,left] duration-600 ease-out" />

        {/* Layer 1B: Large Slow-Drifting Warm Graphite / Warm Stone Radial Light Field (600ms route shift) */}
        <div className="absolute w-[78vw] max-w-[900px] aspect-square rounded-full bg-route-glow-secondary animate-bg-glow-secondary transition-[bottom,right] duration-600 ease-out" />

        {/* Layer 2: Refined Architectural Grid Stack (Softly masked toward edges and bottom) */}
        <div className="absolute inset-0 bg-grid-bottom-fade">
          {/* 2a. 64px Base Graph (~2.4% opacity) with subtle "+" registration marks every 256px */}
          <div className="absolute inset-0 bg-architectural-grid" />

          {/* 2b. Desktop Column Rails (~2.2% opacity) aligned to .container-1200 */}
          <div className="hidden md:block absolute inset-0">
            <div className="container-1200 h-full">
              <div className="w-full h-full grid grid-cols-3 border-x border-rail-line">
                <div className="h-full border-r border-rail-line" />
                <div className="h-full border-r border-rail-line" />
                <div className="h-full" />
              </div>
            </div>
          </div>

          {/* 2c. Subtle Warm Bronze/Champagne Flashlight Grid inside 260px pointer mask */}
          {showFlashlight && (
            <div className="hidden md:block absolute inset-0 bg-flashlight-grid" />
          )}
        </div>

        {/* Layer 3: Very Fine Film-Grain / Paper-Grain Texture (~2.4-2.6% opacity, desktop >= 768px) */}
        <div className="hidden md:block absolute inset-0 bg-repeat bg-film-grain" />
      </div>
    );
  }
);
