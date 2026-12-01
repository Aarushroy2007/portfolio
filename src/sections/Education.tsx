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
import { gsap, registerGsapPlugins, prefersReducedMotion } from "../animations/gsapConfig";

function renderEducationIcon(
  iconType: EducationEntry["iconType"],
  isHighlighted?: boolean
) {
  const iconClass = isHighlighted
    ? "w-4 h-4 text-on-accent"
    : "w-4 h-4 text-muted group-hover:text-ink transition-colors";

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
  const { educationHistory, setIsStudioOpen, canUseStudio } = usePortfolioData();
  const [selectedId, setSelectedId] = useState<string>("edu-kiit");
  const [sortOrder, setSortOrder] = useState<"latest-first" | "chronological">(
    "latest-first"
  );
  const [stageFilter, setStageFilter] = useState<
    "all" | "university" | "secondary" | "foundation"
  >("all");
  const [showHidden, setShowHidden] = useState<boolean>(false);

  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  const hiddenCount = React.useMemo(
    () => educationHistory.filter((item) => Boolean(item.hidden)).length,
    [educationHistory]
  );

  const visibleHistory = React.useMemo(
    () =>
      showHidden
        ? educationHistory
        : educationHistory.filter((item) => !item.hidden),
    [educationHistory, showHidden]
  );

  const hasFoundationVisible = React.useMemo(
    () => visibleHistory.some((item) => item.levelCategory === "foundation"),
    [visibleHistory]
  );

  const displayedEntries = React.useMemo(() => {
    const effectiveFilter =
      stageFilter === "foundation" && !hasFoundationVisible ? "all" : stageFilter;
    const filtered =
      effectiveFilter === "all"
        ? [...visibleHistory]
        : visibleHistory.filter((item) => item.levelCategory === effectiveFilter);

    if (sortOrder === "latest-first") {
      return filtered.reverse();
    }
    return filtered;
  }, [visibleHistory, sortOrder, stageFilter, hasFoundationVisible]);

  const activeEntry =
    visibleHistory.find((item) => item.id === selectedId) ||
    visibleHistory[visibleHistory.length - 1] ||
    educationHistory[educationHistory.length - 1];

  useEffect(() => {
    const container = sectionRef.current;
    if (!container) return;
    registerGsapPlugins();

    if (prefersReducedMotion()) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop:
          "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        isMobile:
          "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { isDesktop } = context.conditions as { isDesktop: boolean };
        const translateDistance = isDesktop ? 18 : 10;

        const headingItems = container.querySelectorAll("[data-gsap-reveal]");
        if (headingItems.length > 0) {
          gsap.fromTo(
            headingItems,
            { y: translateDistance, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.06,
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
      className="section-padding border-b border-hairline"
    >
      <div className="container-1200">
        {/* Asymmetric Two-Column Layout with Sticky Side Label */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 3 Cols: Sticky Side Label & Active Institution Inspector */}
          <div
            data-gsap-reveal
            className="lg:col-span-3 lg:sticky lg:top-28 space-y-6 pb-6 lg:pb-0 border-b lg:border-b-0 border-hairline"
          >
            <div className="space-y-3">
              <div className="font-mono text-5xl font-semibold text-muted/40 tabular-nums leading-none">
                02
              </div>
              <div className="mono-kicker text-accent-text font-semibold">
                02 / EDUCATION LEDGER
              </div>
              <p className="text-xs font-mono text-muted leading-relaxed">
                From early schooling in West Bengal to undergraduate Computer
                Science & Engineering at KIIT.
              </p>
              <div className="h-[2px] w-12 bg-accent" />
            </div>

            {activeEntry && (
              <div className="card-surface p-5 space-y-3">
                <div className="flex items-center justify-between text-[11px] font-mono text-muted pb-2.5 border-b border-hairline">
                  <span className="text-accent-text font-semibold">
                    ACTIVE STAGE {activeEntry.index}
                  </span>
                  <span className="tabular-nums text-ink">
                    {activeEntry.duration}
                  </span>
                </div>
                <div className="font-display text-2xl text-ink leading-tight">
                  {activeEntry.institution}
                </div>
                <div className="text-xs font-mono text-muted flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-ember shrink-0" />
                  <span>{activeEntry.location}</span>
                </div>
                <p className="text-xs text-muted leading-relaxed">
                  {activeEntry.summary}
                </p>
              </div>
            )}
          </div>

          {/* Right 9 Cols: Heading, Filters, and Interactive Education Ledger */}
          <div className="lg:col-span-9 space-y-8">
            <div
              data-gsap-reveal
              className="space-y-3 pb-6 border-b border-hairline"
            >
              <h2
                id="education-heading"
                className="section-heading-fluid text-ink text-balance"
              >
                Education Journey &{" "}
                <em className="italic text-accent-text font-normal">
                  Academic
                </em>{" "}
                Path
              </h2>
              <p className="text-sm sm:text-base text-muted max-w-2xl leading-relaxed">
                Select any institution row below to inspect its curriculum
                focus, duration, and academic stage.
              </p>
            </div>

            {/* Interactive Capabilities Control Bar */}
            <div
              data-gsap-reveal
              className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-hairline"
            >
              <div
                role="group"
                aria-label="Filter education stages"
                className="flex flex-wrap items-center gap-1.5 p-1 rounded-xs bg-surface border border-hairline"
              >
                {[
                  {
                    id: "all",
                    label: `All (${visibleHistory.length})`,
                  },
                  { id: "university", label: "University (KIIT)" },
                  { id: "secondary", label: "Secondary" },
                  ...(hasFoundationVisible
                    ? [{ id: "foundation", label: "Foundation" }]
                    : []),
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() =>
                      setStageFilter(tab.id as typeof stageFilter)
                    }
                    className={`min-h-[38px] px-3 py-1.5 text-xs font-mono uppercase tracking-[0.08em] rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      (stageFilter === "foundation" && !hasFoundationVisible
                        ? "all"
                        : stageFilter) === tab.id
                        ? "bg-accent text-on-accent font-semibold"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 min-w-0">
                {hiddenCount > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowHidden((prev) => {
                        const next = !prev;
                        if (!next && stageFilter === "foundation") {
                          setStageFilter("all");
                        }
                        return next;
                      });
                    }}
                    className="btn-secondary cursor-pointer"
                  >
                    <span>
                      {showHidden
                        ? "Hide Early Schooling"
                        : `Show Early Schooling (+${hiddenCount})`}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() =>
                    setSortOrder((prev) =>
                      prev === "latest-first"
                        ? "chronological"
                        : "latest-first"
                    )
                  }
                  className="btn-secondary cursor-pointer"
                >
                  <ArrowUpDown
                    className="w-3.5 h-3.5 text-accent-text shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {sortOrder === "latest-first"
                      ? "Latest First"
                      : "Chronological"}
                  </span>
                </button>

                {canUseStudio && (
                  <button
                    type="button"
                    onClick={() => setIsStudioOpen(true)}
                    className="min-h-[44px] px-2 inline-flex items-center gap-1.5 text-xs font-mono text-accent-text hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <SlidersHorizontal
                      className="w-3.5 h-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Edit Records</span>
                  </button>
                )}
              </div>
            </div>

            {/* Interactive Vertical Timeline */}
            <div data-edu-timeline className="relative pl-2">
              <div
                aria-hidden="true"
                className="absolute left-7 top-6 bottom-6 w-px bg-hairline"
              />
              <div
                ref={lineRef}
                aria-hidden="true"
                className="absolute left-7 top-6 bottom-6 w-[2px] bg-accent origin-top"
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
                      className="group relative flex items-start gap-4 sm:gap-5 cursor-pointer"
                    >
                      {/* Timeline Node Marker */}
                      <div className="relative z-10 pt-3.5 shrink-0">
                        <div
                          className={`w-11 h-11 rounded-xs border flex items-center justify-center transition-colors duration-150 ${
                            isSelected || isCurrent
                              ? "border-accent bg-accent text-on-accent"
                              : "border-hairline bg-surface group-hover:border-ink"
                          }`}
                        >
                          {renderEducationIcon(
                            item.iconType,
                            isSelected || isCurrent
                          )}
                        </div>
                      </div>

                      {/* Timeline Entry Card */}
                      <div
                        className={`flex-1 min-w-0 card-interactive p-5 sm:p-6 ${
                          isSelected ? "border-ink bg-raised" : ""
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-muted pb-3 mb-3 border-b border-hairline">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="mono-kicker tabular-nums text-accent-text font-semibold">
                              {item.index} / {item.stageLabel}
                            </span>
                            {item.status && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-ink font-semibold">
                                  {item.status}
                                </span>
                              </>
                            )}
                          </div>

                          <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-ink">
                            <Calendar
                              className="w-3.5 h-3.5 text-accent-text"
                              aria-hidden="true"
                            />
                            <span>{item.duration}</span>
                          </span>
                        </div>

                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="text-2xl sm:text-3xl font-display text-ink group-hover:text-accent-text transition-colors leading-tight">
                              {item.institution}
                            </h3>
                            {item.degree && (
                              <p className="text-xs sm:text-sm font-mono font-semibold text-accent-text mt-1">
                                {item.degree} · {item.department}
                              </p>
                            )}
                            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-muted mt-1.5">
                              <MapPin
                                className="w-3.5 h-3.5 text-ember"
                                aria-hidden="true"
                              />
                              <span>{item.location}</span>
                            </div>
                          </div>

                          <ChevronRight
                            aria-hidden="true"
                            className={`w-4 h-4 mt-1 shrink-0 transition-transform duration-150 ${
                              isSelected
                                ? "text-accent-text translate-x-0.5"
                                : "text-muted group-hover:translate-x-0.5"
                            }`}
                          />
                        </div>

                        {item.focusAreas && item.focusAreas.length > 0 && (
                          <div className="mt-4 pt-3 border-t border-hairline flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-muted">
                            {item.focusAreas.map((area, idx) => (
                              <React.Fragment key={area}>
                                <span>{area}</span>
                                {idx < item.focusAreas.length - 1 && (
                                  <span aria-hidden="true">·</span>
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
      </div>
    </section>
  );
};
