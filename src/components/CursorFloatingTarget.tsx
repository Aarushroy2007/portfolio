import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useCallback,
} from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  motion,
  transform,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";

interface CursorTargetContextValue {
  isActive: boolean;
  activeLabel: string;
  forceHide: () => void;
}

const CursorTargetContext = createContext<CursorTargetContextValue>({
  isActive: false,
  activeLabel: "",
  forceHide: () => {},
});

export function useCursorTargetContext(): CursorTargetContextValue {
  return useContext(CursorTargetContext);
}

/**
 * Helper hook for cards or preview containers that opt in to the floating cursor target.
 */
export function useCursorTarget(label = "View project"): {
  "data-cursor": "target";
  "data-cursor-label": string;
} {
  return {
    "data-cursor": "target",
    "data-cursor-label": label,
  };
}

/**
 * Resolve whether a DOM element under the pointer belongs to an opted-in
 * [data-cursor="target"] surface without being inside a [data-cursor="none"] child
 * or a modal dialog overlay.
 */
function resolveTargetElement(
  el: Element | null
): { targetEl: HTMLElement; label: string } | null {
  if (!el || !(el instanceof HTMLElement)) return null;

  // Never activate inside an open modal dialog
  if (el.closest('[role="dialog"], [aria-modal="true"]')) {
    return null;
  }

  // If pointer is over a descendant that explicitly opts out, hide the target
  const noneAncestor = el.closest<HTMLElement>('[data-cursor="none"]');
  const targetAncestor = el.closest<HTMLElement>('[data-cursor="target"]');

  if (!targetAncestor) return null;

  if (noneAncestor && targetAncestor.contains(noneAncestor)) {
    return null;
  }

  const rawLabel = targetAncestor.getAttribute("data-cursor-label");
  const label = rawLabel && rawLabel.trim().length > 0 ? rawLabel.trim() : "View project";

  return { targetEl: targetAncestor, label };
}

export const CursorFloatingTarget: React.FC = () => {
  const [isEligibleDevice, setIsEligibleDevice] = useState<boolean>(false);
  const [isReducedMotion, setIsReducedMotion] = useState<boolean>(false);
  const [isActive, setIsActive] = useState<boolean>(false);
  const [activeLabel, setActiveLabel] = useState<string>("View project");

  // Raw pointer coordinates updated inside rAF without triggering React re-renders
  const pointerX = useMotionValue(-200);
  const pointerY = useMotionValue(-200);

  // Subtle pointer velocity delta for inner fill-circle directional shift
  const velocityX = useMotionValue(0);
  const velocityY = useMotionValue(0);

  // Outer target position springs (stiffness 500, damping 40, mass 0.6)
  const springX = useSpring(pointerX, { stiffness: 500, damping: 40, mass: 0.6 });
  const springY = useSpring(pointerY, { stiffness: 500, damping: 40, mass: 0.6 });

  // Inner fill-circle subtle offset driven by useTransform + transform()
  const smoothVelX = useSpring(velocityX, { stiffness: 320, damping: 32, mass: 0.5 });
  const smoothVelY = useSpring(velocityY, { stiffness: 320, damping: 32, mass: 0.5 });

  const innerOffsetX = useTransform(smoothVelX, (v) =>
    transform(v, [-45, 45], [-6, 6])
  );
  const innerOffsetY = useTransform(smoothVelY, (v) =>
    transform(v, [-45, 45], [-6, 6])
  );

  // Mutable tracking refs to avoid React state updates on every pointermove
  const lastClientXRef = useRef<number>(-200);
  const lastClientYRef = useRef<number>(-200);
  const isActiveRef = useRef<boolean>(false);
  const activeLabelRef = useRef<string>("View project");
  const moveRafIdRef = useRef<number | null>(null);
  const scrollRafIdRef = useRef<number | null>(null);

  const setTargetState = useCallback((nextActive: boolean, nextLabel?: string) => {
    if (nextActive !== isActiveRef.current) {
      isActiveRef.current = nextActive;
      setIsActive(nextActive);
      if (typeof document !== "undefined") {
        if (nextActive) {
          document.documentElement.setAttribute("data-floating-cursor-active", "true");
        } else {
          document.documentElement.removeAttribute("data-floating-cursor-active");
        }
      }
    }
    if (nextLabel && nextLabel !== activeLabelRef.current) {
      activeLabelRef.current = nextLabel;
      setActiveLabel(nextLabel);
    }
  }, []);

  const forceHide = useCallback(() => {
    velocityX.set(0);
    velocityY.set(0);
    setTargetState(false);
  }, [setTargetState, velocityX, velocityY]);

  // 1. Media query subscription: only enable on (hover: hover) and (pointer: fine) and >= 768px
  useEffect(() => {
    if (typeof window === "undefined") return;

    const pointerMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const tabletMq = window.matchMedia("(min-width: 768px)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateMediaStates = () => {
      const eligible = pointerMq.matches && tabletMq.matches;
      setIsEligibleDevice(eligible);
      setIsReducedMotion(motionMq.matches);
      if (!eligible) {
        forceHide();
      }
    };

    updateMediaStates();

    pointerMq.addEventListener("change", updateMediaStates);
    tabletMq.addEventListener("change", updateMediaStates);
    motionMq.addEventListener("change", updateMediaStates);

    return () => {
      pointerMq.removeEventListener("change", updateMediaStates);
      tabletMq.removeEventListener("change", updateMediaStates);
      motionMq.removeEventListener("change", updateMediaStates);
    };
  }, [forceHide]);

  // 2. Passive pointermove, scroll, blur, and modal observation when device is eligible
  useEffect(() => {
    if (!isEligibleDevice || typeof window === "undefined") {
      return;
    }

    let pendingX = lastClientXRef.current;
    let pendingY = lastClientYRef.current;
    let pendingTarget: EventTarget | null = null;

    const processPointerFrame = () => {
      moveRafIdRef.current = null;

      const dx = pendingX - lastClientXRef.current;
      const dy = pendingY - lastClientYRef.current;
      lastClientXRef.current = pendingX;
      lastClientYRef.current = pendingY;

      // Jump immediately on first entry so the circle never flies in from (0,0)
      if (!isActiveRef.current) {
        pointerX.jump(pendingX);
        pointerY.jump(pendingY);
        springX.jump(pendingX);
        springY.jump(pendingY);
      } else {
        pointerX.set(pendingX);
        pointerY.set(pendingY);
      }

      velocityX.set(dx);
      velocityY.set(dy);

      const candidateEl =
        pendingTarget instanceof Element
          ? pendingTarget
          : document.elementFromPoint(pendingX, pendingY);

      const resolved = resolveTargetElement(candidateEl);
      if (resolved) {
        setTargetState(true, resolved.label);
      } else {
        setTargetState(false);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
        forceHide();
        return;
      }
      pendingX = e.clientX;
      pendingY = e.clientY;
      pendingTarget = e.target;

      if (moveRafIdRef.current === null) {
        moveRafIdRef.current = window.requestAnimationFrame(processPointerFrame);
      }
    };

    const handleScroll = () => {
      if (scrollRafIdRef.current !== null) return;
      scrollRafIdRef.current = window.requestAnimationFrame(() => {
        scrollRafIdRef.current = null;
        const x = lastClientXRef.current;
        const y = lastClientYRef.current;
        if (x < 0 || y < 0) return;

        velocityX.set(0);
        velocityY.set(0);

        const elUnderPointer = document.elementFromPoint(x, y);
        const resolved = resolveTargetElement(elUnderPointer);
        if (resolved) {
          setTargetState(true, resolved.label);
        } else if (isActiveRef.current) {
          setTargetState(false);
        }
      });
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Tab") {
        forceHide();
      }
    };

    const handleClick = () => {
      // Re-evaluate element under pointer on the next frame in case a detail modal opened
      handleScroll();
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true, capture: true });
    window.addEventListener("click", handleClick, { passive: true, capture: true });
    window.addEventListener("blur", forceHide);
    window.addEventListener("keydown", handleKeyDown, { passive: true });
    document.documentElement.addEventListener("pointerleave", forceHide);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll, { capture: true });
      window.removeEventListener("click", handleClick, { capture: true });
      window.removeEventListener("blur", forceHide);
      window.removeEventListener("keydown", handleKeyDown);
      document.documentElement.removeEventListener("pointerleave", forceHide);

      if (moveRafIdRef.current !== null) {
        window.cancelAnimationFrame(moveRafIdRef.current);
        moveRafIdRef.current = null;
      }
      if (scrollRafIdRef.current !== null) {
        window.cancelAnimationFrame(scrollRafIdRef.current);
        scrollRafIdRef.current = null;
      }
      document.documentElement.removeAttribute("data-floating-cursor-active");
    };
  }, [
    isEligibleDevice,
    forceHide,
    pointerX,
    pointerY,
    springX,
    springY,
    velocityX,
    velocityY,
    setTargetState,
  ]);

  if (!isEligibleDevice || typeof document === "undefined") {
    return null;
  }

  const activeX = isReducedMotion ? pointerX : springX;
  const activeY = isReducedMotion ? pointerY : springY;

  return createPortal(
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[9999] pointer-events-none select-none overflow-visible"
    >
      <AnimatePresence>
        {isActive && (
          <motion.div
            key="cursor-floating-target"
            style={{
              x: activeX,
              y: activeY,
              translateX: "-50%",
              translateY: "-50%",
            }}
            className="target relative w-24 h-24 flex items-center justify-center will-change-transform pointer-events-none"
          >
            {/* Layer 1: Outer ring ("target-circle") */}
            <motion.div
              initial={
                isReducedMotion
                  ? { opacity: 0, scale: 1 }
                  : { opacity: 0, scale: 0.4 }
              }
              animate={{ opacity: 1, scale: 1 }}
              exit={
                isReducedMotion
                  ? { opacity: 0, scale: 1 }
                  : { opacity: 0, scale: 0.4 }
              }
              transition={
                isReducedMotion
                  ? { duration: 0.12 }
                  : { type: "spring", stiffness: 340, damping: 28, mass: 0.55 }
              }
              className="target-circle absolute inset-0 rounded-full flex items-center justify-center border border-[#2557d6]/60 dark:border-[#4f7cff]/70 bg-white/85 dark:bg-[#0a0b10]/85 backdrop-blur-md shadow-[0_8px_30px_rgba(37,87,214,0.28),0_0_24px_rgba(109,40,217,0.18)] dark:shadow-[0_10px_34px_rgba(79,124,255,0.35),0_0_28px_rgba(139,92,246,0.26)] overflow-hidden"
            >
              {/* Layer 2: Inner animated fill disc ("fill-circle") */}
              <motion.div
                initial={
                  isReducedMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0.5, scale: 0.25 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  isReducedMotion
                    ? { opacity: 0, scale: 1 }
                    : { opacity: 0, scale: 0.2 }
                }
                transition={
                  isReducedMotion
                    ? { duration: 0.1 }
                    : { type: "spring", stiffness: 280, damping: 26, mass: 0.5 }
                }
                style={
                  isReducedMotion
                    ? undefined
                    : { x: innerOffsetX, y: innerOffsetY }
                }
                className="fill-circle w-[84px] h-[84px] rounded-full bg-linear-to-br from-[#2557d6] to-[#6d28d9] dark:from-[#4f7cff] dark:to-[#6d28d9] opacity-95"
              />
            </motion.div>

            {/* Layer 3: Centered mono uppercase label ("text") */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14 }}
              className="text relative z-10 px-2.5 text-center font-mono text-[10px] font-semibold uppercase tracking-[0.08em] leading-tight text-white drop-shadow-xs break-words max-w-[84px]"
            >
              {activeLabel}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>,
    document.body
  );
};
