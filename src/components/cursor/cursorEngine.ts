export type CursorState =
  | "default"
  | "link"
  | "lock"
  | "text"
  | "card"
  | "native";

export interface CursorCardTarget {
  label: string;
}

export interface CursorEngineElements {
  root: HTMLDivElement;
  dot: HTMLDivElement;
  ringPos: HTMLDivElement;
  ringShape: HTMLDivElement;
  cardPos: HTMLDivElement;
  trails: (HTMLDivElement | null)[];
  ripples: HTMLDivElement;
}

export interface CursorEngineCallbacks {
  onCardChange: (target: CursorCardTarget | null) => void;
}

const NATIVE_SELECTOR =
  '[data-cursor="none"], input, textarea, [contenteditable=""], [contenteditable="true"]';
const CARD_SELECTOR = '[data-cursor="project"]';
const LOCK_SELECTOR = '[data-magnetic], .btn-primary, .btn-secondary';
const LINK_SELECTOR =
  'a[href], button, [role="button"], summary, label[for], select';
const TEXT_SELECTOR = "p, li, blockquote, figcaption, dd";
const TRAIL_SELECTOR = "[data-cursor-trail]";

const RING_EASE = 0.18;
const CARD_EASE = 0.3;
const TRAIL_EASES = [0.12, 0.085, 0.055];
const MAX_LOCK_PULL_PX = 8;
const LOCK_PADDING_PX = 14;
const MAX_RIPPLES = 4;

/**
 * Framework-agnostic state-based cursor engine.
 * - One passive pointermove listener feeds a requestAnimationFrame loop that stops when settled.
 * - Uses event delegation (pointerover with capture) and rAF-throttled scroll elementFromPoint detection.
 * - Never triggers React re-renders on mouse move; calls onCardChange only when card label appears/disappears.
 */
export function startCursorEngine(
  elements: CursorEngineElements,
  callbacks: CursorEngineCallbacks
): () => void {
  const { root, dot, ringPos, ringShape, cardPos, trails, ripples } = elements;
  const { onCardChange } = callbacks;

  let isVisible = false;
  let isPressed = false;
  let currentState: CursorState = "default";
  let inTrailZone = false;
  let activeCardLabel: string | null = null;

  let pointerX = -200;
  let pointerY = -200;
  let ringX = -200;
  let ringY = -200;
  let cardX = -200;
  let cardY = -200;

  const trailCoords = trails.map(() => ({ x: -200, y: -200 }));

  let currentStretch = 1;
  let currentAngle = 0;

  let lockedElement: HTMLElement | null = null;
  let lockPullX = 0;
  let lockPullY = 0;
  const releasingElements = new Map<HTMLElement, { x: number; y: number }>();

  let rafId: number | null = null;
  let scrollRafId: number | null = null;
  const activeRipples: HTMLDivElement[] = [];

  const setHtmlCursorClass = (active: boolean) => {
    const html = document.documentElement;
    if (active) {
      if (!html.classList.contains("cursor-custom")) {
        html.classList.add("cursor-custom");
      }
    } else {
      html.classList.remove("cursor-custom");
      html.removeAttribute("data-cursor-state");
    }
  };

  const updateStateAttributes = (
    nextState: CursorState,
    nextTrail: boolean,
    nextCardLabel: string | null
  ) => {
    if (currentState !== nextState) {
      currentState = nextState;
      root.setAttribute("data-state", nextState);
      if (isVisible) {
        document.documentElement.setAttribute("data-cursor-state", nextState);
      }
    }

    if (inTrailZone !== nextTrail) {
      inTrailZone = nextTrail;
      root.setAttribute("data-trail", nextTrail ? "true" : "false");
    }

    if (activeCardLabel !== nextCardLabel) {
      activeCardLabel = nextCardLabel;
      onCardChange(nextCardLabel ? { label: nextCardLabel } : null);
    }
  };

  const releaseLockedElement = (el: HTMLElement | null) => {
    if (!el) return;
    if (Math.hypot(lockPullX, lockPullY) > 0.15) {
      releasingElements.set(el, { x: lockPullX, y: lockPullY });
    } else {
      el.style.translate = "";
    }
    lockPullX = 0;
    lockPullY = 0;
  };

  const inspectElement = (target: Element | null) => {
    if (!target) {
      if (lockedElement) {
        releaseLockedElement(lockedElement);
        lockedElement = null;
      }
      updateStateAttributes("default", false, null);
      return;
    }

    const trailHost = target.closest(TRAIL_SELECTOR);
    const nextTrail = Boolean(trailHost);

    // 1. Native state: data-cursor="none", input, textarea, contenteditable
    const nativeHost = target.closest(NATIVE_SELECTOR);
    if (nativeHost) {
      if (lockedElement) {
        releaseLockedElement(lockedElement);
        lockedElement = null;
      }
      updateStateAttributes("native", false, null);
      return;
    }

    // 2. Card state: data-cursor="project"
    const cardHost = target.closest<HTMLElement>(CARD_SELECTOR);
    if (cardHost) {
      if (lockedElement) {
        releaseLockedElement(lockedElement);
        lockedElement = null;
      }
      const label =
        cardHost.getAttribute("data-cursor-label")?.trim() || "VIEW PROJECT";
      updateStateAttributes("card", false, label);
      return;
    }

    // 3. Lock (Magnetic) state: [data-magnetic], .btn-primary, .btn-secondary
    const lockHost = target.closest<HTMLElement>(LOCK_SELECTOR);
    if (lockHost) {
      if (lockedElement !== lockHost) {
        releaseLockedElement(lockedElement);
        lockedElement = lockHost;
        releasingElements.delete(lockHost);
        const existing = releasingElements.get(lockHost);
        lockPullX = existing ? existing.x : 0;
        lockPullY = existing ? existing.y : 0;
      }
      const rect = lockHost.getBoundingClientRect();
      const computedStyle = window.getComputedStyle(lockHost);
      const radiusPx = parseFloat(computedStyle.borderRadius) || 3;
      root.style.setProperty(
        "--lock-w",
        `${Math.round(rect.width + LOCK_PADDING_PX)}px`
      );
      root.style.setProperty(
        "--lock-h",
        `${Math.round(rect.height + LOCK_PADDING_PX)}px`
      );
      root.style.setProperty("--lock-r", `${Math.round(radiusPx + 3)}px`);
      updateStateAttributes("lock", nextTrail, null);
      return;
    }

    if (lockedElement) {
      releaseLockedElement(lockedElement);
      lockedElement = null;
    }

    // 4. Link state: a[href], button, [role="button"], summary, label[for], select
    const linkHost = target.closest(LINK_SELECTOR);
    if (linkHost) {
      updateStateAttributes("link", nextTrail, null);
      return;
    }

    // 5. Text state: p, li, blockquote, figcaption, dd
    const textHost = target.closest(TEXT_SELECTOR);
    if (textHost) {
      updateStateAttributes("text", nextTrail, null);
      return;
    }

    // 6. Default state
    updateStateAttributes("default", nextTrail, null);
  };

  const ensureLoop = () => {
    if (rafId === null) {
      rafId = window.requestAnimationFrame(tick);
    }
  };

  const tick = () => {
    rafId = null;

    // Ease releasing magnetic elements back to 0px 0px
    releasingElements.forEach((pos, el) => {
      pos.x *= 0.76;
      pos.y *= 0.76;
      if (Math.hypot(pos.x, pos.y) < 0.15 || !el.isConnected) {
        el.style.translate = "";
        releasingElements.delete(el);
      } else {
        el.style.translate = `${pos.x.toFixed(2)}px ${pos.y.toFixed(2)}px`;
      }
    });

    // Determine target ring position (pointer or locked element center)
    let targetRingX = pointerX;
    let targetRingY = pointerY;
    let lockSettled = true;

    if (currentState === "lock" && lockedElement && lockedElement.isConnected) {
      const rect = lockedElement.getBoundingClientRect();
      // Subtract current lockPull offset to find the true un-pulled element center
      const baseCenterX = rect.left + rect.width / 2 - lockPullX;
      const baseCenterY = rect.top + rect.height / 2 - lockPullY;

      const dx = pointerX - baseCenterX;
      const dy = pointerY - baseCenterY;
      const halfW = Math.max(rect.width / 2, 1);
      const halfH = Math.max(rect.height / 2, 1);

      const targetPullX = Math.max(
        -MAX_LOCK_PULL_PX,
        Math.min(MAX_LOCK_PULL_PX, (dx / halfW) * MAX_LOCK_PULL_PX)
      );
      const targetPullY = Math.max(
        -MAX_LOCK_PULL_PX,
        Math.min(MAX_LOCK_PULL_PX, (dy / halfH) * MAX_LOCK_PULL_PX)
      );

      lockPullX += (targetPullX - lockPullX) * 0.22;
      lockPullY += (targetPullY - lockPullY) * 0.22;

      lockedElement.style.translate = `${lockPullX.toFixed(
        2
      )}px ${lockPullY.toFixed(2)}px`;

      targetRingX = baseCenterX + lockPullX * 1.15;
      targetRingY = baseCenterY + lockPullY * 1.15;

      root.style.setProperty(
        "--lock-w",
        `${Math.round(rect.width + LOCK_PADDING_PX)}px`
      );
      root.style.setProperty(
        "--lock-h",
        `${Math.round(rect.height + LOCK_PADDING_PX)}px`
      );

      if (
        Math.abs(targetPullX - lockPullX) > 0.1 ||
        Math.abs(targetPullY - lockPullY) > 0.1
      ) {
        lockSettled = false;
      }
    }

    // 1. Update instant dot
    const dotScale =
      currentState === "link" || currentState === "lock"
        ? 0.45
        : isPressed
        ? 0.75
        : 1;
    dot.style.transform = `translate3d(${pointerX.toFixed(
      1
    )}px, ${pointerY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${dotScale})`;

    // 2. Update lagging ring position (0.18 easing)
    const rdx = targetRingX - ringX;
    const rdy = targetRingY - ringY;
    ringX += rdx * RING_EASE;
    ringY += rdy * RING_EASE;

    ringPos.style.transform = `translate3d(${ringX.toFixed(
      2
    )}px, ${ringY.toFixed(2)}px, 0) translate(-50%, -50%)`;

    // 3. Velocity stretch along direction of travel (default & link states only)
    const speed = Math.hypot(rdx, rdy);
    const allowStretch =
      currentState === "default" || currentState === "link";
    const targetStretch = allowStretch
      ? Math.min(1 + speed * 0.011, 1.5)
      : 1;
    currentStretch += (targetStretch - currentStretch) * 0.25;

    if (allowStretch && speed > 0.75) {
      currentAngle = Math.atan2(rdy, rdx) * (180 / Math.PI);
    }

    const squeeze =
      allowStretch && currentStretch > 1.005
        ? Math.max(0.76, 1 / Math.sqrt(currentStretch))
        : 1;
    const pressScale = isPressed ? 0.82 : 1;

    if (currentState === "lock" || currentState === "text") {
      ringShape.style.transform = `scale(${pressScale})`;
    } else {
      ringShape.style.transform = `rotate(${currentAngle.toFixed(
        1
      )}deg) scale(${(currentStretch * pressScale).toFixed(3)}, ${(
        squeeze * pressScale
      ).toFixed(3)})`;
    }

    // 4. Update floating card position (0.3 easing, offset above-right of pointer so underlying text/URL stays readable)
    const cdx = pointerX - cardX;
    const cdy = pointerY - cardY;
    cardX += cdx * CARD_EASE;
    cardY += cdy * CARD_EASE;
    cardPos.style.transform = `translate3d(${cardX.toFixed(
      2
    )}px, ${cardY.toFixed(2)}px, 0) translate(14px, -120%)`;

    // 5. Update 3 hero trail dots chasing the ring with slower easing
    let trailsSettled = true;
    for (let i = 0; i < trails.length; i++) {
      const el = trails[i];
      if (!el) continue;
      const coord = trailCoords[i];
      const ease = TRAIL_EASES[i] || 0.06;
      const leaderX = i === 0 ? ringX : trailCoords[i - 1].x;
      const leaderY = i === 0 ? ringY : trailCoords[i - 1].y;
      const tdx = leaderX - coord.x;
      const tdy = leaderY - coord.y;
      coord.x += tdx * ease;
      coord.y += tdy * ease;
      el.style.transform = `translate3d(${coord.x.toFixed(
        2
      )}px, ${coord.y.toFixed(2)}px, 0) translate(-50%, -50%)`;
      if (Math.hypot(tdx, tdy) > 0.15) {
        trailsSettled = false;
      }
    }

    const ringSettled = Math.hypot(rdx, rdy) < 0.15;
    const cardSettled = Math.hypot(cdx, cdy) < 0.15;
    const stretchSettled = Math.abs(currentStretch - 1) < 0.01;

    if (
      !ringSettled ||
      !cardSettled ||
      !trailsSettled ||
      !stretchSettled ||
      !lockSettled ||
      releasingElements.size > 0
    ) {
      rafId = window.requestAnimationFrame(tick);
    }
  };

  const spawnRipple = (x: number, y: number) => {
    if (currentState === "native" || !isVisible) return;

    while (activeRipples.length >= MAX_RIPPLES) {
      const oldest = activeRipples.shift();
      oldest?.remove();
    }

    const ripple = document.createElement("div");
    ripple.className = "cursor-ripple";
    ripple.style.left = `${x.toFixed(1)}px`;
    ripple.style.top = `${y.toFixed(1)}px`;
    ripples.appendChild(ripple);
    activeRipples.push(ripple);

    const removeRipple = () => {
      const idx = activeRipples.indexOf(ripple);
      if (idx !== -1) activeRipples.splice(idx, 1);
      ripple.remove();
    };

    if (typeof ripple.animate === "function") {
      const anim = ripple.animate(
        [
          { transform: "translate(-50%, -50%) scale(0.3)", opacity: 0.55 },
          { transform: "translate(-50%, -50%) scale(2.1)", opacity: 0 },
        ],
        {
          duration: 480,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "forwards",
        }
      );
      anim.onfinish = removeRipple;
      anim.oncancel = removeRipple;
    } else {
      window.setTimeout(removeRipple, 480);
    }
  };

  const handlePointerMove = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;

    const firstMove = !isVisible;
    pointerX = e.clientX;
    pointerY = e.clientY;

    if (firstMove) {
      isVisible = true;
      ringX = pointerX;
      ringY = pointerY;
      cardX = pointerX;
      cardY = pointerY;
      trailCoords.forEach((c) => {
        c.x = pointerX;
        c.y = pointerY;
      });
      root.setAttribute("data-visible", "true");
      setHtmlCursorClass(true);
      document.documentElement.setAttribute("data-cursor-state", currentState);
      const hit = document.elementFromPoint(pointerX, pointerY);
      inspectElement(hit);
    }

    ensureLoop();
  };

  const handlePointerOver = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    const target = e.target instanceof Element ? e.target : null;
    inspectElement(target);
    if (isVisible) {
      ensureLoop();
    }
  };

  const handlePointerDown = (e: PointerEvent) => {
    if (e.pointerType === "touch" || e.button !== 0) return;
    isPressed = true;
    ensureLoop();
  };

  const handlePointerUp = (e: PointerEvent) => {
    if (e.pointerType === "touch" || e.button !== 0) return;
    if (isPressed) {
      isPressed = false;
      spawnRipple(e.clientX, e.clientY);
      ensureLoop();
    }
  };

  const hideCursor = () => {
    isVisible = false;
    isPressed = false;
    root.setAttribute("data-visible", "false");
    setHtmlCursorClass(false);
    if (lockedElement) {
      lockedElement.style.translate = "";
      lockedElement = null;
      lockPullX = 0;
      lockPullY = 0;
    }
    updateStateAttributes("default", false, null);
  };

  const handleVisibilityChange = () => {
    if (document.hidden) {
      hideCursor();
    }
  };

  const handleScroll = () => {
    if (!isVisible || scrollRafId !== null) return;
    scrollRafId = window.requestAnimationFrame(() => {
      scrollRafId = null;
      if (!isVisible) return;
      const hit = document.elementFromPoint(pointerX, pointerY);
      inspectElement(hit);
      ensureLoop();
    });
  };

  root.setAttribute("data-state", "default");
  root.setAttribute("data-trail", "false");
  root.setAttribute("data-visible", "false");

  window.addEventListener("pointermove", handlePointerMove, { passive: true });
  document.addEventListener("pointerover", handlePointerOver, {
    capture: true,
    passive: true,
  });
  window.addEventListener("pointerdown", handlePointerDown, { passive: true });
  window.addEventListener("pointerup", handlePointerUp, { passive: true });
  window.addEventListener("blur", hideCursor);
  document.addEventListener("mouseleave", hideCursor);
  document.addEventListener("visibilitychange", handleVisibilityChange);
  window.addEventListener("scroll", handleScroll, {
    capture: true,
    passive: true,
  });

  return () => {
    window.removeEventListener("pointermove", handlePointerMove);
    document.removeEventListener("pointerover", handlePointerOver, {
      capture: true,
    });
    window.removeEventListener("pointerdown", handlePointerDown);
    window.removeEventListener("pointerup", handlePointerUp);
    window.removeEventListener("blur", hideCursor);
    document.removeEventListener("mouseleave", hideCursor);
    document.removeEventListener("visibilitychange", handleVisibilityChange);
    window.removeEventListener("scroll", handleScroll, { capture: true });

    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (scrollRafId !== null) {
      window.cancelAnimationFrame(scrollRafId);
      scrollRafId = null;
    }

    if (lockedElement) {
      lockedElement.style.translate = "";
      lockedElement = null;
    }
    releasingElements.forEach((_, el) => {
      el.style.translate = "";
    });
    releasingElements.clear();

    while (activeRipples.length > 0) {
      activeRipples.pop()?.remove();
    }

    setHtmlCursorClass(false);
    onCardChange(null);
  };
}
