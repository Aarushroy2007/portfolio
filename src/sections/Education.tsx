import React, { useState, useEffect, useRef } from "react";
import {
  GraduationCap,
  School,
  BookOpen,
  Compass,
  MapPin,
  Calendar,
  SlidersHorizontal,
  ArrowUpDown,
  ChevronRight,
} from "lucide-react";
import { usePortfolioData } from "../hooks/usePortfolioData";
import { EducationEntry } from "../data/education";
import { SectionHeading } from "../components/SectionHeading";
import { gsap, registerGsapPlugins, prefersReducedMotion } from "../animations/gsapConfig";

function renderEducationIcon(iconType: EducationEntry["iconType"], isHighlighted?: boolean) {
  const iconClass = isHighlighted
    ? "w-4 h-4 text-blue-600 dark:text-blue-400"
    : "w-4 h-4 text-[#525767] dark:text-[#949bb0] group-hover:text-blue-500 transition-colors";

  switch (iconType) {
    case "university":
      return <GraduationCap className={iconClass} aria-hidden="true" />;
    case "higher-secondary":
      return <Compass className={iconClass} aria-hidden="true" />;
    case "secondary":
      return <BookOpen className={iconClass} aria-hidden="true" />;
    case "school":
    default:
      return <School className={iconClass} aria-hidden="true" />;
  }
}

export const Education: React.FC = () => {
  const { educationHistory, setIsStudioOpen } = usePortfolioData();
  const [selectedId, setSelectedId] = useState<string>("edu-kiit");
  const [sortOrder, setSortOrder] = useState<"latest-first" | "chronological">("latest-first");
  const [stageFilter, setStageFilter] = useState<"all" | "university" | "secondary" | "foundation">("all");

  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  // Filter & order entries
  const displayedEntries = React.useMemo(() => {
    const filtered =
      stageFilter === "all"
        ? [...educationHistory]
        : educationHistory.filter((item) => item.levelCategory === stageFilter);

    if (sortOrder === "latest-first") {
      return filtered.reverse();
    }
    return filtered;
  }, [educationHistory, sortOrder, stageFilter]);

  const activeEntry =
    educationHistory.find((item) => item.id === selectedId) ||
    educationHistory[educationHistory.length - 1];

  useEffect(() => {
    const container = sectionRef.current;
    if (!container) return;
    registerGsapPlugins();

    if (prefersReducedMotion()) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        isMobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { isDesktop } = context.conditions as { isDesktop: boolean };
        const translateDistance = isDesktop ? 20 : 12;

        const headingItems = container.querySelectorAll("[data-gsap-reveal]");
        if (headingItems.length > 0) {
          gsap.fromTo(
            headingItems,
            { y: translateDistance, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.07,
              ease: "power3.out",
              scrollTrigger: {
                trigger: container,
                start: "top 84%",
                toggleActions: "play none none none",
              },
            }
          );
        }

        if (lineRef.current) {
          gsap.fromTo(
            lineRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: container.querySelector("[data-edu-timeline]"),
                start: "top 80%",
                end: "bottom 75%",
                scrub: 0.4,
              },
            }
          );
        }

        const entries = container.querySelectorAll("[data-edu-entry]");
        entries.forEach((entry) => {
          gsap.fromTo(
            entry,
            { y: translateDistance, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              ease: "power3.out",
              scrollTrigger: {
                trigger: entry,
                start: "top 88%",
                toggleActions: "play none none none",
              },
            }
          );
        });
      },
      container
    );

    return () => mm.revert();
  }, [displayedEntries.length, sortOrder, stageFilter]);

  return (
    <section
      id="education"
      ref={sectionRef}
      aria-labelledby="education-heading"
      className="section-padding border-b border-slate-200/80 dark:border-slate-800/80 bg-[#eeece6]/50 dark:bg-[#0d0f17]"
    >
      <div className="container-1200">
        <SectionHeading
          index="02"
          kicker="Education"
          title="Education Journey & Academic Foundation"
          description="Interactive academic ledger from early schooling in Tarakeswar, Rishra, and Serampore to undergraduate Computer Science and Engineering studies at KIIT. Select any institution to inspect academic focus areas."
          align="split"
          headingId="education-heading"
        />

        {/* Interactive Capabilities Control Bar */}
        <div
          data-gsap-reveal
          className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-slate-200/80 dark:border-slate-800/80"
        >
          {/* Stage Filter Tabs */}
          <div
            role="group"
            aria-label="Filter education stages"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-slate-200/80 dark:bg-[#12141c] border border-slate-300/70 dark:border-slate-800"
          >
            {[
              { id: "all", label: `All Institutions (${educationHistory.length})` },
              { id: "university", label: "University (KIIT)" },
              { id: "secondary", label: "Secondary & Higher Sec" },
              { id: "foundation", label: "Primary Foundation" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStageFilter(tab.id as typeof stageFilter)}
                className={`min-h-[44px] px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  stageFilter === tab.id
                    ? "bg-white dark:bg-blue-600 text-slate-950 dark:text-white shadow-xs"
                    : "text-[#525767] dark:text-[#949bb0] hover:text-slate-950 dark:hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Sort Direction & Customize Trigger */}
          <div className="flex flex-wrap items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() =>
                setSortOrder((prev) =>
                  prev === "latest-first" ? "chronological" : "latest-first"
                )
              }
              className="min-h-[44px] inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#12141c] text-[#111318] dark:text-[#f3f4f8] hover:border-blue-500 transition-colors cursor-pointer sm:whitespace-nowrap text-left"
            >
              <ArrowUpDown className="w-3.5 h-3.5 text-blue-500 shrink-0" aria-hidden="true" />
              <span>
                Order: {sortOrder === "latest-first" ? "Latest First (2025 → 2010)" : "Chronological (2010 → 2025)"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsStudioOpen(true)}
              className="min-h-[44px] px-3 inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Edit Education Records</span>
            </button>
          </div>
        </div>

        {/* 2-Column Interactive Split: Sticky Institution Spotlight + Interactive Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column (5 cols): Active Institution Spotlight Card */}
          {activeEntry && (
            <div data-gsap-reveal className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="rounded-xl surface-gradient-border bg-white dark:bg-[#12141c] p-6 sm:p-8 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="hidden lg:block pointer-events-none absolute -top-24 -right-24 w-56 h-56 rounded-full bg-blue-500/10 dark:bg-blue-500/15 blur-3xl"
                />

                {/* Top Kicker */}
                <div className="relative flex items-center justify-between text-xs font-mono text-[#525767] dark:text-[#949bb0] pb-4 mb-5 border-b border-slate-200/80 dark:border-slate-800/80">
                  <span className="mono-kicker text-blue-600 dark:text-blue-400">
                    Stage {activeEntry.index} / {activeEntry.stageLabel}
                  </span>
                  <span className="tabular-nums font-semibold text-slate-900 dark:text-slate-200">
                    {activeEntry.duration}
                  </span>
                </div>

                {/* Institution Name & Location */}
                <div className="relative space-y-2 mb-6">
                  <h3 className="text-2xl font-bold font-display tracking-tight text-slate-950 dark:text-white leading-snug">
                    {activeEntry.institution}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#525767] dark:text-[#949bb0]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-violet-500" aria-hidden="true" />
                      <span>{activeEntry.location}</span>
                    </span>
                    {activeEntry.status && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-blue-600 dark:text-blue-400 font-semibold">
                          {activeEntry.status}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* Degree & Department Callout (for KIIT or any higher ed) */}
                {(activeEntry.degree || activeEntry.department) && (
                  <div className="relative mb-6 p-4 rounded-lg border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/80 dark:bg-[#0a0b10] space-y-2">
                    {activeEntry.degree && (
                      <div>
                        <div className="mono-kicker text-[#525767] dark:text-[#949bb0]">
                          Degree Program
                        </div>
                        <div className="text-sm font-bold text-slate-950 dark:text-white mt-0.5">
                          {activeEntry.degree}
                        </div>
                      </div>
                    )}
                    {activeEntry.department && (
                      <div>
                        <div className="mono-kicker text-[#525767] dark:text-[#949bb0]">
                          Department
                        </div>
                        <div className="text-sm font-semibold text-blue-600 dark:text-blue-400 mt-0.5">
                          {activeEntry.department}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Academic Summary */}
                <p className="relative text-sm text-[#525767] dark:text-[#949bb0] leading-relaxed mb-6">
                  {activeEntry.summary}
                </p>

                {/* Focus Areas / Curriculum Pillars */}
                {activeEntry.focusAreas && activeEntry.focusAreas.length > 0 && (
                  <div className="relative pt-5 border-t border-slate-200/80 dark:border-slate-800/80">
                    <div className="mono-kicker text-blue-600 dark:text-blue-400 mb-3">
                      Core Academic Focus
                    </div>
                    <ul className="space-y-2">
                      {activeEntry.focusAreas.map((focus, fIdx) => (
                        <li
                          key={focus}
                          className="flex items-baseline gap-2.5 text-sm text-[#111318] dark:text-slate-300"
                        >
                          <span className="font-mono text-xs text-[#525767] dark:text-[#949bb0] tabular-nums">
                            0{fIdx + 1}.
                          </span>
                          <span>{focus}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Quick Stepper between stages */}
                <div className="relative mt-6 pt-4 border-t border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between text-xs font-mono text-[#525767] dark:text-[#949bb0]">
                  <span>Select any timeline node to inspect</span>
                  <span className="tabular-nums">
                    {activeEntry.index} / 0{educationHistory.length}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Right Column (7 cols): Interactive Vertical Timeline */}
          <div data-edu-timeline className="lg:col-span-7 relative pl-2">
            {/* Background Static Hairline Track */}
            <div
              aria-hidden="true"
              className="absolute left-7 top-6 bottom-6 w-px bg-slate-300 dark:bg-slate-800/90"
            />

            {/* GSAP Animated Progress Spine */}
            <div
              ref={lineRef}
              aria-hidden="true"
              className="absolute left-7 top-6 bottom-6 w-px bg-linear-to-b from-blue-500 via-violet-500 to-blue-400 origin-top"
            />

            <div className="space-y-5">
              {displayedEntries.map((item) => {
                const isSelected = activeEntry?.id === item.id;
                const isCurrent = Boolean(item.isCurrent);

                return (
                  <article
                    key={item.id}
                    data-edu-entry
                    onClick={() => setSelectedId(item.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedId(item.id);
                      }
                    }}
                    aria-label={`Select ${item.institution} (${item.duration})`}
                    className="group relative flex items-start gap-4 sm:gap-5 cursor-pointer rounded-xl"
                  >
                    {/* Timeline Node Marker (>= 44px touch target) */}
                    <div className="relative z-10 pt-3.5 shrink-0">
                      <div
                        className={`w-11 h-11 rounded-lg border flex items-center justify-center transition-all duration-200 ${
                          isSelected || isCurrent
                            ? "border-blue-500 bg-blue-50 dark:bg-[#151c33]"
                            : "border-slate-200 dark:border-slate-800 bg-white dark:bg-[#12141c] group-hover:border-blue-500/60"
                        }`}
                      >
                        {renderEducationIcon(item.iconType, isSelected || isCurrent)}
                      </div>
                    </div>

                    {/* Timeline Entry Card */}
                    <div
                      className={`flex-1 min-w-0 rounded-xl p-5 sm:p-6 transition-all duration-200 ${
                        isSelected
                          ? "border border-blue-500/80 dark:border-blue-500/80 bg-white dark:bg-[#151926]"
                          : "surface-gradient-border bg-white dark:bg-[#12141c]"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#525767] dark:text-[#949bb0] pb-3 mb-3 border-b border-slate-200/70 dark:border-slate-800/70">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`mono-kicker tabular-nums ${
                              isSelected || isCurrent
                                ? "text-blue-600 dark:text-blue-400"
                                : "text-[#111318] dark:text-slate-300"
                            }`}
                          >
                            {item.index} / {item.stageLabel}
                          </span>
                          {item.status && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-blue-600 dark:text-blue-400 font-semibold">
                                {item.status}
                              </span>
                            </>
                          )}
                        </div>

                        <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-[#111318] dark:text-slate-300">
                          <Calendar className="w-3.5 h-3.5 text-blue-500" aria-hidden="true" />
                          <span>{item.duration}</span>
                        </span>
                      </div>

                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-lg sm:text-xl font-bold font-display tracking-tight text-slate-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {item.institution}
                          </h3>
                          {item.degree && (
                            <p className="text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 mt-0.5">
                              {item.degree} · {item.department}
                            </p>
                          )}
                          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#525767] dark:text-[#949bb0] mt-1.5">
                            <MapPin className="w-3.5 h-3.5 text-violet-500" aria-hidden="true" />
                            <span>{item.location}</span>
                          </div>
                        </div>

                        <ChevronRight
                          aria-hidden="true"
                          className={`w-4 h-4 mt-1 shrink-0 transition-transform duration-200 ${
                            isSelected
                              ? "text-blue-500 translate-x-0.5"
                              : "text-slate-400 group-hover:translate-x-0.5"
                          }`}
                        />
                      </div>

                      {/* Unboxed Focus Areas Preview */}
                      {item.focusAreas && item.focusAreas.length > 0 && (
                        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/60 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-[#525767] dark:text-[#949bb0]">
                          {item.focusAreas.map((area, idx) => (
                            <React.Fragment key={area}>
                              <span>{area}</span>
                              {idx < item.focusAreas.length - 1 && (
                                <span
                                  aria-hidden="true"
                                  className="text-slate-300 dark:text-slate-700"
                                >
                                  ·
                                </span>
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
