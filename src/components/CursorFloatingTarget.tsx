import React, { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";

interface ActiveTarget {
  label: string;
}

type CursorTargetListener = (target: ActiveTarget | null) => void;

const listeners = new Set<CursorTargetListener>();
let currentTarget: ActiveTarget | null = null;

function notifyTargetChange(target: ActiveTarget | null) {
  currentTarget = target;
  listeners.forEach((listener) => listener(target));
}

export interface CursorTargetHandlers {
  "data-cursor": "project";
  "data-cursor-label": string;
  onMouseEnter: (e: React.MouseEvent<HTMLElement>) => void;
  onMouseMove: (e: React.MouseEvent<HTMLElement>) => void;
  onMouseLeave: () => void;
}

/**
 * Reusable hook to opt any project card into the floating cursor target.
 * Nested buttons/links with `data-cursor="none"` automatically suspend the target
 * so native pointer clicks work cleanly.
 */
export function useCursorTarget(label: string): CursorTargetHandlers {
  const isOverOptOut = (target: EventTarget | null): boolean => {
    if (!(target instanceof Element)) return false;
    return Boolean(target.closest('[data-cursor="none"]'));
  };

  const onMouseEnter = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (isOverOptOut(e.target)) {
        notifyTargetChange(null);
      } else {
        notifyTargetChange({ label });
      }
    },
    [label]
  );

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (isOverOptOut(e.target)) {
        if (currentTarget !== null) {
          notifyTargetChange(null);
        }
      } else if (!currentTarget || currentTarget.label !== label) {
        notifyTargetChange({ label });
      }
    },
    [label]
  );

  const onMouseLeave = useCallback(() => {
    notifyTargetChange(null);
  }, []);

  return {
    "data-cursor": "project",
    "data-cursor-label": label,
    onMouseEnter,
    onMouseMove,
    onMouseLeave,
  };
}

/**
 * STEP 4: Restyled "Graphite & Acid" Floating Cursor Target
 * - Corner brackets ([ ]) and dot/ring cursor in the accent color
 * - Labels in mono uppercase with +0.08em tracking
 * - Preserves opt-in data-cursor="project" and data-cursor="none" behavior
 */
export const CursorFloatingTarget: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [activeTarget, setActiveTarget] = useState<ActiveTarget | null>(currentTarget);
  const [pointerVisible, setPointerVisible] = useState(false);
  const activeTargetRef = useRef<ActiveTarget | null>(currentTarget);

  const pointerX = useMotionValue(-200);
  const pointerY = useMotionValue(-200);

  // Spring physics for the floating target & ring
  const springConfig = { stiffness: 460, damping: 34, mass: 0.45 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);

  useEffect(() => {
    activeTargetRef.current = activeTarget;
  }, [activeTarget]);

  useEffect(() => {
    const listener: CursorTargetListener = (target) => {
      setActiveTarget(target);
    };
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateEligibility = () => {
      const canRun = finePointerQuery.matches && !reducedMotionQuery.matches;
      setEnabled(canRun);
      if (!canRun) {
        notifyTargetChange(null);
      }
    };

    updateEligibility();

    finePointerQuery.addEventListener("change", updateEligibility);
    reducedMotionQuery.addEventListener("change", updateEligibility);

    return () => {
      finePointerQuery.removeEventListener("change", updateEligibility);
      reducedMotionQuery.removeEventListener("change", updateEligibility);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handlePointerMove = (e: PointerEvent) => {
      pointerX.set(e.clientX);
      pointerY.set(e.clientY);
      if (!pointerVisible) {
        setPointerVisible(true);
      }

      const el = document.elementFromPoint(e.clientX, e.clientY);
      if (!el) {
        if (activeTargetRef.current !== null) notifyTargetChange(null);
        return;
      }

      if (el.closest('[data-cursor="none"]')) {
        if (activeTargetRef.current !== null) notifyTargetChange(null);
        return;
      }

      const projectHost = el.closest<HTMLElement>('[data-cursor="project"]');
      if (projectHost) {
        const hostLabel =
          projectHost.getAttribute("data-cursor-label") || "VIEW PROJECT";
        if (
          !activeTargetRef.current ||
          activeTargetRef.current.label !== hostLabel
        ) {
          notifyTargetChange({ label: hostLabel });
        }
      } else if (activeTargetRef.current !== null) {
        notifyTargetChange(null);
      }
    };

    const handleWindowBlur = () => {
      notifyTargetChange(null);
      setPointerVisible(false);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("blur", handleWindowBlur);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("blur", handleWindowBlur);
    };
  }, [enabled, pointerVisible, pointerX, pointerY]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {/* Subtle Acid Accent Dot / Ring Cursor when moving across the page */}
      {pointerVisible && !activeTarget && (
        <motion.div
          style={{
            x: smoothX,
            y: smoothY,
            translateX: "-50%",
            translateY: "-50%",
          }}
          className="fixed top-0 left-0 w-5 h-5 rounded-full border border-accent/70 flex items-center justify-center will-change-transform"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
        </motion.div>
      )}

      {/* Architectural Corner-Bracket Floating Target on Project Cards */}
      <AnimatePresence>
        {activeTarget && (
          <motion.div
            key="cursor-floating-target"
            style={{
              x: smoothX,
              y: smoothY,
              translateX: "-50%",
              translateY: "-50%",
            }}
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.86 }}
            transition={{ duration: 0.14, ease: "easeOut" }}
            className="fixed top-0 left-0 flex items-center justify-center p-2.5 will-change-transform"
          >
            {/* 4 Architectural Corner Brackets [ ] in Accent Color */}
            <span className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-accent" />
            <span className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-accent" />
            <span className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-accent" />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-accent" />

            {/* High-Contrast Mono Uppercase Target Label */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xs bg-accent text-on-accent border border-ink/20 shadow-sm">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap">
                [ {activeTarget.label} ]
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-on-accent" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
