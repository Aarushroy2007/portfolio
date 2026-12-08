import React, { useEffect, useRef, useState } from "react";
import { LeetCodeProfileData } from "../data/leetcode";
import { prefersReducedMotion } from "../animations/gsapConfig";
import "./orbit.css";

export interface LeetCodeOrbitProps {
  data: LeetCodeProfileData;
}

type DifficultyKey = "easy" | "medium" | "hard";

interface OrbitTierConfig {
  id: DifficultyKey;
  label: string;
  radius: number;
  colorVar: string;
  solved: number;
  totalPool: number;
  share: number;
  sharePercent: number;
}

export const LeetCodeOrbit: React.FC<LeetCodeOrbitProps> = ({ data }) => {
  const figureRef = useRef<HTMLElement>(null);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    prefersReducedMotion()
  );
  const [hasEntered, setHasEntered] = useState<boolean>(() =>
    prefersReducedMotion()
  );
  const [isInView, setIsInView] = useState<boolean>(false);
  const [isInteracting, setIsInteracting] = useState<boolean>(false);
  const [activeDifficulty, setActiveDifficulty] =
    useState<DifficultyKey | null>(null);
  const [displaySolved, setDisplaySolved] = useState<number>(() =>
    prefersReducedMotion() ? data.totalSolved : 0
  );
  const countUpCompletedRef = useRef<boolean>(prefersReducedMotion());

  // Listen for prefers-reduced-motion changes
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = () => {
      const isReduced = mq.matches;
      setReducedMotion(isReduced);
      if (isReduced) {
        setHasEntered(true);
        countUpCompletedRef.current = true;
        setDisplaySolved(data.totalSolved);
      }
    };
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, [data.totalSolved]);

  // 1. One-time entry observer for arc draw-in and count-up (unobserves after first entry)
  useEffect(() => {
    if (reducedMotion || hasEntered) {
      setHasEntered(true);
      return;
    }

    const el = figureRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setHasEntered(true);
      return;
    }

    const entryObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          setHasEntered(true);
          entryObserver.unobserve(el);
        }
      },
      { threshold: 0.18 }
    );

    entryObserver.observe(el);
    return () => entryObserver.disconnect();
  }, [reducedMotion, hasEntered]);

  // 2. Off-screen visibility observer to pause orbital rotation when out of view
  // (skipped under prefers-reduced-motion where rotation is already disabled)
  useEffect(() => {
    if (reducedMotion) return;

    const el = figureRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsInView(true);
      return;
    }

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsInView(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );

    visibilityObserver.observe(el);
    return () => visibilityObserver.disconnect();
  }, [reducedMotion]);

  // One-time count-up when first entering viewport; afterwards tracks live data.totalSolved
  useEffect(() => {
    if (reducedMotion) {
      countUpCompletedRef.current = true;
      setDisplaySolved(data.totalSolved);
      return;
    }

    if (!hasEntered) {
      setDisplaySolved(0);
      return;
    }

    if (countUpCompletedRef.current) {
      setDisplaySolved(data.totalSolved);
      return;
    }

    const target = data.totalSolved;
    if (target <= 0) {
      countUpCompletedRef.current = true;
      setDisplaySolved(0);
      return;
    }

    let rafId: number | null = null;
    const durationMs = 950;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplaySolved(Math.round(eased * target));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        countUpCompletedRef.current = true;
        setDisplaySolved(target);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [hasEntered, reducedMotion, data.totalSolved]);

  const totalSolved = Math.max(0, data.totalSolved);
  const easyShare =
    totalSolved > 0
      ? Math.min(1, Math.max(0, data.easySolved / totalSolved))
      : 0;
  const mediumShare =
    totalSolved > 0
      ? Math.min(1, Math.max(0, data.mediumSolved / totalSolved))
      : 0;
  const hardShare =
    totalSolved > 0
      ? Math.min(1, Math.max(0, data.hardSolved / totalSolved))
      : 0;

  const easyPercent = totalSolved > 0 ? Math.round(easyShare * 100) : 0;
  const mediumPercent = totalSolved > 0 ? Math.round(mediumShare * 100) : 0;
  const hardPercent = totalSolved > 0 ? Math.round(hardShare * 100) : 0;

  const tiers: OrbitTierConfig[] = [
    {
      id: "easy",
      label: "Easy",
      radius: 80,
      colorVar: "var(--diff-easy)",
      solved: data.easySolved,
      totalPool: data.totalEasy,
      share: easyShare,
      sharePercent: easyPercent,
    },
    {
      id: "medium",
      label: "Medium",
      radius: 125,
      colorVar: "var(--diff-medium)",
      solved: data.mediumSolved,
      totalPool: data.totalMedium,
      share: mediumShare,
      sharePercent: mediumPercent,
    },
    {
      id: "hard",
      label: "Hard",
      radius: 170,
      colorVar: "var(--diff-hard)",
      solved: data.hardSolved,
      totalPool: data.totalHard,
      share: hardShare,
      sharePercent: hardPercent,
    },
  ];

  const getHighlightState = (id: DifficultyKey) => {
    if (!activeDifficulty) return "normal";
    return activeDifficulty === id ? "active" : "dimmed";
  };

  return (
    <figure
      ref={figureRef}
      data-paused={isInteracting || activeDifficulty !== null ? "true" : "false"}
      data-offscreen={!isInView ? "true" : "false"}
      onPointerEnter={() => setIsInteracting(true)}
      onPointerLeave={() => {
        setIsInteracting(false);
        setActiveDifficulty(null);
      }}
      className="lc-orbit-card card-surface p-5 sm:p-6 flex flex-col justify-between gap-5 h-full"
    >
      {/* Visually hidden accessible summary sentence */}
      <figcaption className="sr-only">
        {data.totalSolved} problems solved: {data.easySolved} Easy,{" "}
        {data.mediumSolved} Medium, {data.hardSolved} Hard.
      </figcaption>

      {/* Card Header */}
      <div className="flex items-center justify-between gap-3 pb-3 border-b border-hairline">
        <div className="flex items-center gap-2 min-w-0">
          <span className="mono-kicker tabular-nums text-accent-text font-semibold">
            00 /
          </span>
          <span className="mono-kicker text-muted truncate">
            Orbital Difficulty Share
          </span>
        </div>
        <span className="text-xs font-mono text-muted tabular-nums shrink-0">
          @{data.username}
        </span>
      </div>

      {/* Reserved Square Orbit Stage */}
      <div className="lc-orbit-stage">
        <div className="lc-orbit-center-glow" aria-hidden="true" />

        {/* Static Tracks & Animated Progress Arcs SVG */}
        <svg
          viewBox="-200 -200 400 400"
          aria-hidden="true"
          focusable="false"
          className="lc-orbit-svg"
        >
          {/* Subtle inner reference ring */}
          <circle
            cx="0"
            cy="0"
            r="48"
            fill="none"
            stroke="var(--orbit-track)"
            strokeWidth="1"
            strokeDasharray="2 8"
            vectorEffect="non-scaling-stroke"
          />

          {tiers.map((tier) => {
            const circumference = 2 * Math.PI * tier.radius;
            const visibleFraction = hasEntered || reducedMotion ? tier.share : 0;
            const dashOffset = circumference * (1 - visibleFraction);
            const isHighlighted = activeDifficulty === tier.id;
            const strokeWidth = isHighlighted ? 8 : 5.5;

            return (
              <g
                key={tier.id}
                data-highlight={getHighlightState(tier.id)}
                className="lc-orbit-group"
              >
                {/* Hairline Track Circle */}
                <circle
                  cx="0"
                  cy="0"
                  r={tier.radius}
                  fill="none"
                  stroke="var(--orbit-track)"
                  strokeWidth="1.25"
                  className="lc-orbit-track"
                  vectorEffect="non-scaling-stroke"
                />

                {/* Progress Arc (starts at 12 o'clock via -90deg rotation) */}
                <circle
                  cx="0"
                  cy="0"
                  r={tier.radius}
                  fill="none"
                  stroke={tier.colorVar}
                  strokeWidth={strokeWidth}
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  transform="rotate(-90)"
                  className={`lc-orbit-arc lc-orbit-arc--${tier.id}`}
                />

                {/* Invisible wider hit-ring for comfortable pointer hover on arc */}
                <circle
                  cx="0"
                  cy="0"
                  r={tier.radius}
                  fill="none"
                  stroke="transparent"
                  strokeWidth="22"
                  className="cursor-pointer"
                  onPointerEnter={() => setActiveDifficulty(tier.id)}
                  onPointerLeave={() => setActiveDifficulty(null)}
                />
              </g>
            );
          })}
        </svg>

        {/* Three GPU-Composited Rotating Elements (each containing its own SVG ring + satellite dot) */}
        {tiers.map((tier) => {
          // Place the satellite at the leading edge of the progress arc (or 12 o'clock if 0)
          const angleRad = tier.share * 2 * Math.PI - Math.PI / 2;
          const satX = Number((tier.radius * Math.cos(angleRad)).toFixed(2));
          const satY = Number((tier.radius * Math.sin(angleRad)).toFixed(2));
          const isHighlighted = activeDifficulty === tier.id;

          return (
            <div
              key={tier.id}
              data-highlight={getHighlightState(tier.id)}
              aria-hidden="true"
              className={`lc-orbit-rotator lc-orbit-rotator--${tier.id}`}
            >
              <svg
                viewBox="-200 -200 400 400"
                aria-hidden="true"
                focusable="false"
                className="lc-orbit-svg"
              >
                {/* Decorative dotted orbital ring */}
                <circle
                  cx="0"
                  cy="0"
                  r={tier.radius}
                  fill="none"
                  stroke="var(--orbit-dotted)"
                  strokeWidth="1"
                  strokeDasharray="2 14"
                  strokeLinecap="round"
                  opacity="0.45"
                  vectorEffect="non-scaling-stroke"
                />

                {/* Satellite outer ring */}
                <circle
                  cx={satX}
                  cy={satY}
                  r={isHighlighted ? 8.5 : 7}
                  fill="none"
                  stroke={tier.colorVar}
                  strokeWidth="1.25"
                  opacity="0.55"
                />

                {/* Satellite core dot */}
                <circle
                  cx={satX}
                  cy={satY}
                  r={isHighlighted ? 5 : 4}
                  fill={tier.colorVar}
                />
              </svg>
            </div>
          );
        })}

        {/* Center Readout: totalSolved, SOLVED, of {totalQuestions} on LeetCode */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-6">
          <div className="font-mono text-3xl sm:text-4xl font-semibold text-ink tabular-nums leading-none tracking-tight">
            {displaySolved}
          </div>
          <div className="mono-kicker text-[11px] text-accent-text font-semibold mt-1.5">
            SOLVED
          </div>
          <div className="text-[11px] font-mono text-muted tabular-nums mt-0.5">
            of {data.totalQuestions} on LeetCode
          </div>
        </div>
      </div>

      {/* Real HTML Interactive Legend */}
      <div className="pt-3 border-t border-hairline space-y-2">
        <div
          role="group"
          aria-label="LeetCode difficulty orbit legend"
          className="space-y-1.5"
        >
          {tiers.map((tier) => {
            const isHighlighted = activeDifficulty === tier.id;
            const isDimmed =
              activeDifficulty !== null && activeDifficulty !== tier.id;

            return (
              <button
                key={tier.id}
                type="button"
                aria-pressed={isHighlighted}
                onMouseEnter={() => setActiveDifficulty(tier.id)}
                onMouseLeave={() => setActiveDifficulty(null)}
                onFocus={() => {
                  setIsInteracting(true);
                  setActiveDifficulty(tier.id);
                }}
                onBlur={() => {
                  setIsInteracting(false);
                  setActiveDifficulty(null);
                }}
                className={`w-full px-3 py-2 rounded-xs border text-left font-mono text-xs flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                  isHighlighted
                    ? "border-ink bg-raised text-ink"
                    : "border-hairline bg-canvas text-ink hover:border-ink"
                } ${isDimmed ? "opacity-55" : "opacity-100"}`}
              >
                <span className="inline-flex items-center gap-2.5 min-w-0">
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: tier.colorVar }}
                  />
                  <span className="font-semibold text-ink">{tier.label}</span>
                </span>

                <span className="inline-flex items-center gap-3 tabular-nums shrink-0">
                  <span className="text-muted">
                    <strong className="text-ink font-semibold">
                      {tier.solved}
                    </strong>{" "}
                    / {tier.totalPool}
                  </span>
                  <span className="w-11 text-right font-semibold text-accent-text">
                    {tier.sharePercent}%
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="text-[11px] font-mono text-muted pt-1 text-center sm:text-left">
          Arc length = share of my solved problems.
        </div>
      </div>
    </figure>
  );
};

export default LeetCodeOrbit;
