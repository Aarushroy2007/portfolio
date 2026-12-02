import React, { useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import "./cursor/cursor.css";
import {
  startCursorEngine,
  type CursorCardTarget,
} from "./cursor/cursorEngine";

export interface CursorTargetHandlers {
  "data-cursor": "project";
  "data-cursor-label": string;
  onMouseEnter?: (e: React.MouseEvent<HTMLElement>) => void;
  onMouseMove?: (e: React.MouseEvent<HTMLElement>) => void;
  onMouseLeave?: () => void;
}

/**
 * Reusable hook to opt any project card into the floating cursor target.
 * Event delegation in cursorEngine detects `[data-cursor="project"]` and
 * `[data-cursor="none"]` without per-element event listeners.
 */
export function useCursorTarget(label: string): CursorTargetHandlers {
  return {
    "data-cursor": "project",
    "data-cursor-label": label,
  };
}

/**
 * State-based Cursor System mounted once in RouterLayout and rendered via
 * createPortal into document.body so page transforms cannot break position: fixed.
 */
export const CursorFloatingTarget: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [activeCard, setActiveCard] = useState<CursorCardTarget | null>(null);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringPosRef = useRef<HTMLDivElement | null>(null);
  const ringShapeRef = useRef<HTMLDivElement | null>(null);
  const cardPosRef = useRef<HTMLDivElement | null>(null);
  const trail0Ref = useRef<HTMLDivElement | null>(null);
  const trail1Ref = useRef<HTMLDivElement | null>(null);
  const trail2Ref = useRef<HTMLDivElement | null>(null);
  const ripplesRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const pointerQuery = window.matchMedia(
      "(min-width: 768px) and (hover: hover) and (pointer: fine)"
    );
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const updateEligibility = () => {
      const canRun = pointerQuery.matches && !reducedMotionQuery.matches;
      setEnabled(canRun);
      if (!canRun) {
        setActiveCard(null);
      }
    };

    updateEligibility();

    pointerQuery.addEventListener("change", updateEligibility);
    reducedMotionQuery.addEventListener("change", updateEligibility);

    return () => {
      pointerQuery.removeEventListener("change", updateEligibility);
      reducedMotionQuery.removeEventListener("change", updateEligibility);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const root = rootRef.current;
    const dot = dotRef.current;
    const ringPos = ringPosRef.current;
    const ringShape = ringShapeRef.current;
    const cardPos = cardPosRef.current;
    const t0 = trail0Ref.current;
    const t1 = trail1Ref.current;
    const t2 = trail2Ref.current;
    const ripples = ripplesRef.current;

    if (
      !root ||
      !dot ||
      !ringPos ||
      !ringShape ||
      !cardPos ||
      !t0 ||
      !t1 ||
      !t2 ||
      !ripples
    ) {
      return;
    }

    const cleanup = startCursorEngine(
      {
        root,
        dot,
        ringPos,
        ringShape,
        cardPos,
        trails: [t0, t1, t2],
        ripples,
      },
      {
        onCardChange: (next) => {
          setActiveCard(next);
        },
      }
    );

    return () => {
      cleanup();
      setActiveCard(null);
    };
  }, [enabled]);

  if (!enabled || typeof document === "undefined") return null;

  return createPortal(
    <div
      ref={rootRef}
      aria-hidden="true"
      data-state="default"
      data-visible="false"
      data-trail="false"
      className="cursor-system-root"
    >
      {/* 3 faint accent trail dots active inside [data-cursor-trail] (Hero) */}
      <div
        ref={trail0Ref}
        data-trail-index="0"
        className="cursor-trail-dot"
      />
      <div
        ref={trail1Ref}
        data-trail-index="1"
        className="cursor-trail-dot"
      />
      <div
        ref={trail2Ref}
        data-trail-index="2"
        className="cursor-trail-dot"
      />

      {/* Release ripple layer (capped at 4 concurrent nodes in engine) */}
      <div ref={ripplesRef} className="cursor-ripples-layer" />

      {/* Outer ring: positioned by ringPosRef, scaled/rotated/morphed on ringShapeRef */}
      <div ref={ringPosRef} className="cursor-ring-pos">
        <div ref={ringShapeRef} className="cursor-ring-shape" />
      </div>

      {/* Instant 6px accent center dot */}
      <div ref={dotRef} className="cursor-dot" />

      {/* 0.3-eased card target anchor with spring-animated corner-bracket label */}
      <div ref={cardPosRef} className="cursor-card-pos">
        <AnimatePresence>
          {activeCard && (
            <motion.div
              key="cursor-floating-target"
              initial={{ opacity: 0, scale: 0.84 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.84 }}
              transition={{
                type: "spring",
                stiffness: 520,
                damping: 32,
                mass: 0.4,
              }}
              className="relative flex items-center justify-center p-2.5 will-change-transform"
            >
              {/* 4 Architectural Corner Brackets [ ] in Accent Color */}
              <span className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-accent" />
              <span className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-accent" />
              <span className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-accent" />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-accent" />

              {/* High-Contrast Mono Uppercase Target Label */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xs bg-accent text-on-accent border border-ink/20 shadow-sm">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap">
                  [ {activeCard.label} ]
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-on-accent" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>,
    document.body
  );
};

