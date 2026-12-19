import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  academics,
  formatPercent,
  getCompletedSemesters,
  getTrend,
} from "../data/academics";
import { prefersReducedMotion } from "../animations/gsapConfig";

const BAR_DURATION_MS = 900;
const BAR_STAGGER_MS = 120;

function getDecimalPlaces(value: number): number {
  const str = String(value);
  const dotIndex = str.indexOf(".");
  return dotIndex === -1 ? 0 : str.length - dotIndex - 1;
}

function isSafeLink(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  return /^(https?:\/\/|\/)/i.test(trimmed);
}

function formatAnimatedPercent(current: number, target: number, done: boolean): string {
  if (done) return formatPercent(target);
  const decimals = getDecimalPlaces(target);
  return `${current.toFixed(decimals)}%`;
}

export const AcademicRecord: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);

  const schoolResults = useMemo(() => academics.school, []);
  const completedSemesters = useMemo(
    () => getCompletedSemesters(academics.semesters),
    []
  );
  const trend = useMemo(() => getTrend(academics.semesters), []);

  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    prefersReducedMotion()
  );
  const [hasEntered, setHasEntered] = useState<boolean>(() =>
    prefersReducedMotion()
  );
  const [displaySchool, setDisplaySchool] = useState<number[]>(() =>
    schoolResults.map((s) => (prefersReducedMotion() ? s.percentage : 0))
  );
  const [displayCgpa, setDisplayCgpa] = useState<number>(() =>
    prefersReducedMotion() ? academics.cgpa : 0
  );
  const [displaySgpas, setDisplaySgpas] = useState<number[]>(() =>
    completedSemesters.map((s) => (prefersReducedMotion() ? s.sgpa : 0))
  );
  const [countDone, setCountDone] = useState<boolean>(() =>
    prefersReducedMotion()
  );

  // Respect live changes to prefers-reduced-motion
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = () => {
      const isReduced = mq.matches;
      setReducedMotion(isReduced);
      if (isReduced) {
        setHasEntered(true);
        setDisplaySchool(schoolResults.map((s) => s.percentage));
        setDisplayCgpa(academics.cgpa);
        setDisplaySgpas(completedSemesters.map((s) => s.sgpa));
        setCountDone(true);
      }
    };
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, [schoolResults, completedSemesters]);

  // One-time IntersectionObserver to trigger bar fill & count-up
  useEffect(() => {
    if (reducedMotion || hasEntered) {
      setHasEntered(true);
      return;
    }

    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          setHasEntered(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion, hasEntered]);

  // Count-up animation synchronized with bar fill duration & stagger
  useEffect(() => {
    if (reducedMotion) {
      setDisplaySchool(schoolResults.map((s) => s.percentage));
      setDisplayCgpa(academics.cgpa);
      setDisplaySgpas(completedSemesters.map((s) => s.sgpa));
      setCountDone(true);
      return;
    }

    if (!hasEntered) {
      setDisplaySchool(schoolResults.map(() => 0));
      setDisplayCgpa(0);
      setDisplaySgpas(completedSemesters.map(() => 0));
      setCountDone(false);
      return;
    }

    const cgpaOrder = schoolResults.length;
    const maxOrder = cgpaOrder + completedSemesters.length;
    const totalDuration = BAR_DURATION_MS + maxOrder * BAR_STAGGER_MS;
    const startTime = performance.now();
    let rafId = 0;

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const tick = (now: number) => {
      const elapsed = now - startTime;

      setDisplaySchool(
        schoolResults.map((item, idx) => {
          const itemElapsed = Math.max(0, elapsed - idx * BAR_STAGGER_MS);
          const progress = Math.min(1, itemElapsed / BAR_DURATION_MS);
          return item.percentage * easeOutCubic(progress);
        })
      );

      const cgpaElapsed = Math.max(0, elapsed - cgpaOrder * BAR_STAGGER_MS);
      const cgpaProgress = Math.min(1, cgpaElapsed / BAR_DURATION_MS);
      setDisplayCgpa(academics.cgpa * easeOutCubic(cgpaProgress));

      setDisplaySgpas(
        completedSemesters.map((sem, idx) => {
          const semOrder = cgpaOrder + 1 + idx;
          const rowElapsed = Math.max(0, elapsed - semOrder * BAR_STAGGER_MS);
          const rowProgress = Math.min(1, rowElapsed / BAR_DURATION_MS);
          return sem.sgpa * easeOutCubic(rowProgress);
        })
      );

      if (elapsed < totalDuration) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setDisplaySchool(schoolResults.map((s) => s.percentage));
        setDisplayCgpa(academics.cgpa);
        setDisplaySgpas(completedSemesters.map((s) => s.sgpa));
        setCountDone(true);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [hasEntered, reducedMotion, schoolResults, completedSemesters]);

  if (schoolResults.length === 0 && completedSemesters.length === 0) return null;

  const previousSemester =
    completedSemesters.length >= 2
      ? completedSemesters[completedSemesters.length - 2]
      : null;
  const latestSemester =
    completedSemesters.length > 0
      ? completedSemesters[completedSemesters.length - 1]
      : null;

  const cgpaOrder = schoolResults.length;
  const cgpaDecimals = getDecimalPlaces(academics.cgpa);
  const formattedCgpa = countDone
    ? String(academics.cgpa)
    : displayCgpa.toFixed(cgpaDecimals);
  const cgpaRatio = Math.max(0, Math.min(1, academics.cgpa / academics.scale));

  const schoolSrSummary = schoolResults
    .map((s) => `${s.level} ${s.board}: ${formatPercent(s.percentage).replace("%", " percent")}.`)
    .join(" ");
  const semesterSrSummary = completedSemesters
    .map((s) => `${s.label} SGPA ${s.sgpa}`)
    .join(", ");
  const srSummary = `${schoolSrSummary} ${academics.institution} B.Tech: CGPA ${academics.cgpa} out of ${academics.scale} after the first year${semesterSrSummary ? `, ${semesterSrSummary}` : ""}.`;

  const gradeCardHref = academics.gradeCardUrl.trim();
  const showGradeCardLink = isSafeLink(gradeCardHref);

  return (
    <section
      ref={containerRef}
      aria-labelledby="academic-record-heading"
      className="card-surface p-5 sm:p-8 space-y-6 min-w-0"
    >
      {/* Screen-reader textual summary */}
      <p className="sr-only">{srSummary}</p>

      {/* Kicker & Serif Heading */}
      <div className="flex flex-wrap items-end justify-between gap-3 pb-4 border-b border-hairline">
        <div className="space-y-1.5 min-w-0">
          <div className="mono-kicker text-xs text-accent-text font-semibold">
            01 · Academic Record
          </div>
          <h3
            id="academic-record-heading"
            className="text-3xl sm:text-4xl font-display text-ink leading-tight"
          >
            Academic{" "}
            <em className="italic text-accent-text font-normal">Record</em>
          </h3>
        </div>

        {showGradeCardLink && (
          <a
            href={gradeCardHref}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[38px] inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.08em] font-semibold text-accent-text hover:underline whitespace-nowrap shrink-0 rounded-xs focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <span>View grade card</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        )}
      </div>

      {/* Chronological 3-Stage Timeline: Vertical hairline on mobile, horizontal on desktop */}
      <div className="relative pl-6 md:pl-0 min-w-0">
        {/* Mobile vertical hairline connector */}
        <div
          aria-hidden="true"
          className="md:hidden absolute left-[5px] top-3 bottom-3 w-px bg-hairline pointer-events-none"
        />

        <ol className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.85fr)] gap-5 lg:gap-6 items-start min-w-0">
          {/* School Stages: Class 10 (ICSE) & Class 12 (CBSE) */}
          {schoolResults.map((item, idx) => {
            const ratio = Math.max(0, Math.min(1, item.percentage / 100));
            const formattedValue = formatAnimatedPercent(
              displaySchool[idx] ?? 0,
              item.percentage,
              countDone
            );

            return (
              <li
                key={item.level}
                className="relative flex flex-col min-w-0"
              >
                {/* Mobile timeline node */}
                <span
                  aria-hidden="true"
                  className="md:hidden absolute -left-6 top-6 w-[11px] h-[11px] rounded-full border border-hairline bg-surface flex items-center justify-center"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-muted" />
                </span>

                {/* Desktop horizontal timeline node + connecting line to next stage */}
                <div
                  aria-hidden="true"
                  className="hidden md:flex items-center mb-3 min-w-0"
                >
                  <span className="w-2.5 h-2.5 rounded-full border border-hairline bg-surface shrink-0 flex items-center justify-center">
                    <span className="w-1 h-1 rounded-full bg-muted" />
                  </span>
                  <span className="h-px bg-hairline flex-1 md:-mr-5 lg:-mr-6" />
                </div>

                {/* School Stage Card */}
                <div className="rounded-xs border border-hairline bg-canvas p-4 sm:p-5 flex flex-col gap-5 min-w-0">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono">
                      <span className="text-accent-text font-semibold uppercase tracking-[0.08em]">
                        {item.board}
                      </span>
                      {item.year && (
                        <span className="text-muted tabular-nums">
                          {item.year}
                        </span>
                      )}
                    </div>
                    <div className="font-display text-2xl text-ink leading-tight">
                      {item.level}
                    </div>
                  </div>

                  <div className="space-y-3 min-w-0">
                    <div className="flex items-baseline gap-1.5 flex-wrap">
                      <span
                        aria-hidden="true"
                        className="font-mono text-3xl sm:text-4xl font-semibold text-ink tabular-nums leading-none tracking-tight"
                      >
                        {formattedValue}
                      </span>
                    </div>

                    {/* Decorative Hairline Track with Percentage ScaleX Fill */}
                    <div
                      aria-hidden="true"
                      className="w-full h-1.5 rounded-xs bg-raised border border-hairline overflow-hidden"
                    >
                      <div
                        className="h-full w-full bg-ink/75 origin-left"
                        style={{
                          transform: hasEntered
                            ? `scaleX(${ratio})`
                            : "scaleX(0)",
                          transitionProperty: reducedMotion
                            ? "none"
                            : "transform",
                          transitionDuration: reducedMotion
                            ? "0ms"
                            : `${BAR_DURATION_MS}ms`,
                          transitionTimingFunction:
                            "cubic-bezier(0.22, 1, 0.36, 1)",
                          transitionDelay: reducedMotion
                            ? "0ms"
                            : `${idx * BAR_STAGGER_MS}ms`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </li>
            );
          })}

          {/* University Stage: B.Tech at KIIT (CGPA + Separate Semester SGPAs) */}
          <li className="relative flex flex-col min-w-0">
            {/* Mobile timeline node (accented current stage) */}
            <span
              aria-hidden="true"
              className="md:hidden absolute -left-6 top-6 w-[11px] h-[11px] rounded-full border border-accent bg-surface flex items-center justify-center"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            </span>

            {/* Desktop horizontal timeline node */}
            <div
              aria-hidden="true"
              className="hidden md:flex items-center mb-3 min-w-0"
            >
              <span className="w-2.5 h-2.5 rounded-full border border-accent bg-surface shrink-0 flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              </span>
              <span className="h-px bg-hairline flex-1 opacity-40" />
            </div>

            {/* KIIT Stage Card */}
            <div className="flex-1 rounded-xs border border-accent/35 bg-raised p-4 sm:p-5 flex flex-col justify-between gap-4 min-w-0">
              {/* Stage Header + Large CGPA Total */}
              <div className="space-y-3 min-w-0">
                <div className="flex items-start justify-between gap-3 flex-wrap min-w-0">
                  <div className="space-y-1 min-w-0">
                    <div className="font-mono text-xs text-accent-text font-semibold uppercase tracking-[0.08em]">
                      {academics.institution} · B.Tech
                    </div>
                    <div className="font-display text-2xl text-ink leading-tight">
                      {academics.cgpaLabel}
                    </div>
                  </div>

                  <div className="flex items-baseline gap-1.5 shrink-0">
                    <span
                      aria-hidden="true"
                      className="font-mono text-4xl sm:text-5xl font-semibold text-ink tabular-nums leading-none tracking-tight"
                    >
                      {formattedCgpa}
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-mono text-xs sm:text-sm text-muted tabular-nums"
                    >
                      / {academics.scale}
                    </span>
                  </div>
                </div>

                {/* Cumulative CGPA Bar */}
                <div
                  aria-hidden="true"
                  className="w-full h-2 rounded-xs bg-surface border border-hairline overflow-hidden"
                >
                  <div
                    className="h-full w-full bg-accent origin-left"
                    style={{
                      transform: hasEntered
                        ? `scaleX(${cgpaRatio})`
                        : "scaleX(0)",
                      transitionProperty: reducedMotion ? "none" : "transform",
                      transitionDuration: reducedMotion
                        ? "0ms"
                        : `${BAR_DURATION_MS}ms`,
                      transitionTimingFunction:
                        "cubic-bezier(0.22, 1, 0.36, 1)",
                      transitionDelay: reducedMotion
                        ? "0ms"
                        : `${cgpaOrder * BAR_STAGGER_MS}ms`,
                    }}
                  />
                </div>
              </div>

              {/* Separate Semester SGPA Rows */}
              {completedSemesters.length > 0 && (
                <div className="pt-3 border-t border-hairline space-y-2.5 min-w-0">
                  <ul className="space-y-2 min-w-0">
                    {completedSemesters.map((sem, idx) => {
                      const targetRatio = Math.max(
                        0,
                        Math.min(1, sem.sgpa / academics.scale)
                      );
                      const decimals = getDecimalPlaces(sem.sgpa);
                      const currentNum = displaySgpas[idx] ?? 0;
                      const formattedSgpa = countDone
                        ? String(sem.sgpa)
                        : currentNum.toFixed(decimals);
                      const semOrder = cgpaOrder + 1 + idx;

                      return (
                        <li
                          key={sem.semester}
                          className="rounded-xs border border-hairline bg-canvas px-3 py-2.5 space-y-1.5 min-w-0"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="text-ink font-medium">
                              {sem.label}
                            </span>
                            <span
                              aria-hidden="true"
                              className="text-ink font-semibold tabular-nums"
                            >
                              {formattedSgpa}{" "}
                              <span className="text-muted font-normal">
                                / {academics.scale}
                              </span>
                            </span>
                          </div>

                          <div
                            aria-hidden="true"
                            className="w-full h-1.5 rounded-xs bg-raised border border-hairline overflow-hidden"
                          >
                            <div
                              className="h-full w-full bg-accent origin-left"
                              style={{
                                transform: hasEntered
                                  ? `scaleX(${targetRatio})`
                                  : "scaleX(0)",
                                transitionProperty: reducedMotion
                                  ? "none"
                                  : "transform",
                                transitionDuration: reducedMotion
                                  ? "0ms"
                                  : `${BAR_DURATION_MS}ms`,
                                transitionTimingFunction:
                                  "cubic-bezier(0.22, 1, 0.36, 1)",
                                transitionDelay: reducedMotion
                                  ? "0ms"
                                  : `${semOrder * BAR_STAGGER_MS}ms`,
                              }}
                            />
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Trend Chip (hidden when fewer than 2 completed semesters exist) */}
                  {completedSemesters.length >= 2 &&
                    trend !== null &&
                    previousSemester &&
                    latestSemester && (
                      <div className="pt-0.5 flex flex-wrap items-center">
                        {trend > 0 ? (
                          <span className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 rounded-xs border border-hairline bg-canvas text-[11px] sm:text-xs font-mono font-semibold text-accent-text tabular-nums leading-snug">
                            <span aria-hidden="true" className="shrink-0">
                              ▲
                            </span>
                            <span>
                              {Number(trend.toFixed(2))} from{" "}
                              {previousSemester.label} to{" "}
                              <span className="whitespace-nowrap">
                                {latestSemester.label}
                              </span>
                            </span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded-xs border border-hairline bg-canvas text-[11px] sm:text-xs font-mono font-medium text-ink tabular-nums">
                            <span>
                              {latestSemester.label}: {latestSemester.sgpa}
                            </span>
                          </span>
                        )}
                      </div>
                    )}
                </div>
              )}
            </div>
          </li>
        </ol>
      </div>

      {/* Explanatory Scale Caption */}
      <p className="pt-4 border-t border-hairline text-xs font-mono text-muted leading-relaxed">
        School results are percentages (/ 100). KIIT results are on a{" "}
        {academics.scale}-point scale (SGPA = semester, CGPA = cumulative).
      </p>
    </section>
  );
};
