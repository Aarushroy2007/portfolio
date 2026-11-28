import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  ArrowUpRight,
  Code,
  Github,
  SlidersHorizontal,
  Terminal,
  Code2,
  Network,
  Award,
  AlertCircle,
} from "lucide-react";
import { usePortfolioData } from "../hooks/usePortfolioData";
import { CodingStatIconType } from "../data/codingStats";
import {
  LeetCodeProfileData,
  VERIFIED_LEETCODE_SNAPSHOT,
} from "../data/leetcode";
import { fetchLeetCodeStatistics } from "../services/leetcode";
import { SectionHeading } from "../components/SectionHeading";
import { LeetCodeProfile } from "../components/LeetCodeProfile";
import { LeetCodeStats } from "../components/LeetCodeStats";
import { gsap, registerGsapPlugins, prefersReducedMotion } from "../animations/gsapConfig";

function renderStatIcon(icon: CodingStatIconType, accent: "blue" | "violet") {
  const colorClass =
    accent === "blue"
      ? "text-blue-600 dark:text-blue-400"
      : "text-violet-600 dark:text-violet-400";

  switch (icon) {
    case "problem-solving":
      return <Terminal className={`w-4 h-4 ${colorClass}`} />;
    case "programming":
      return <Code2 className={`w-4 h-4 ${colorClass}`} />;
    case "dsa-knowledge":
      return <Network className={`w-4 h-4 ${colorClass}`} />;
    case "coding-milestones":
      return <Award className={`w-4 h-4 ${colorClass}`} />;
  }
}

function sanitizeDisplayValue(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "—";
  if (/editable|placeholder|example/i.test(trimmed)) {
    return "—";
  }
  return trimmed;
}

export const CodingJourney: React.FC = () => {
  const { personal, codingStats, setIsStudioOpen } = usePortfolioData();
  const [leetCodeData, setLeetCodeData] = useState<LeetCodeProfileData>(
    VERIFIED_LEETCODE_SNAPSHOT
  );
  const [loadingLeetCode, setLoadingLeetCode] = useState<boolean>(true);
  const [refreshingLeetCode, setRefreshingLeetCode] = useState<boolean>(false);
  const [leetCodeNotice, setLeetCodeNotice] = useState<string | null>(null);

  const sectionRef = useRef<HTMLElement>(null);

  const loadLeetCode = useCallback(async (forceRefresh = false) => {
    if (forceRefresh) {
      setRefreshingLeetCode(true);
    } else {
      setLoadingLeetCode(true);
    }
    setLeetCodeNotice(null);

    try {
      const result = await fetchLeetCodeStatistics({ forceRefresh });
      setLeetCodeData(result.data);
      setLeetCodeNotice(result.warning);
    } catch {
      setLeetCodeNotice(
        "Displaying verified LeetCode profile snapshot for @Aarush2025."
      );
    } finally {
      setLoadingLeetCode(false);
      setRefreshingLeetCode(false);
    }
  }, []);

  useEffect(() => {
    loadLeetCode(false);
  }, [loadLeetCode]);

  useEffect(() => {
    const container = sectionRef.current;
    if (!container) return;
    registerGsapPlugins();

    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const revealItems = container.querySelectorAll("[data-gsap-reveal]");
      if (revealItems.length > 0) {
        gsap.fromTo(
          revealItems,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: container,
              start: "top 82%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      const statCards = container.querySelectorAll("[data-stat-card]");
      if (statCards.length > 0) {
        gsap.fromTo(
          statCards,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: statCards[0],
              start: "top 86%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, container);

    return () => ctx.revert();
  }, []);

  // Sync top-level Problems Solved card dynamically with live LeetCode data unless manually customized
  const resolvedStatCards = codingStats.map((card) => {
    if (card.id === "problems-solved" && (card.value === "95" || card.value === "—")) {
      return {
        ...card,
        value: String(leetCodeData.totalSolved),
        description: `${leetCodeData.easySolved} Easy · ${leetCodeData.mediumSolved} Medium · ${leetCodeData.hardSolved} Hard solved on LeetCode (@${leetCodeData.username}).`,
      };
    }
    return card;
  });

  return (
    <section
      id="coding-journey"
      ref={sectionRef}
      className="py-24 sm:py-28 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-100/50 dark:bg-[#080C17]"
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          index="06"
          kicker="Algorithms & Problem Solving"
          title="Coding Journey & LeetCode Statistics"
          description="Integrated with my live LeetCode profile (@Aarush2025) and GitHub accounts (@Aarushroy2007 and @Rikverse), tracking algorithmic problem solving across Java, C, Python, and JavaScript."
        />

        {/* Profile Links & Action Bar */}
        <div
          data-gsap-reveal
          className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-slate-200/80 dark:border-slate-800/80"
        >
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={leetCodeData.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-blue-600 text-white hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0"
            >
              <Code className="w-3.5 h-3.5" />
              <span>LeetCode · @{leetCodeData.username}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href="https://github.com/Aarushroy2007"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-blue-500 transition-colors whitespace-nowrap shrink-0"
            >
              <Github className="w-3.5 h-3.5" />
              <span>@Aarushroy2007</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href="https://github.com/Rikverse"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-blue-500 transition-colors whitespace-nowrap shrink-0"
            >
              <Github className="w-3.5 h-3.5" />
              <span>@Rikverse</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setIsStudioOpen(true)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Update Coding Metrics</span>
          </button>
        </div>

        {/* 1. Four Sophisticated Top-Level Statistic Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 items-stretch">
          {resolvedStatCards.map((card) => {
            const displayValue = sanitizeDisplayValue(card.value);
            const isBlue = card.accent === "blue";

            return (
              <article
                key={card.id}
                data-stat-card
                className={`group relative h-full min-h-[248px] rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white dark:bg-[#0B0F1A] p-6 sm:p-7 flex flex-col justify-between overflow-hidden transition-all duration-200 hover:-translate-y-1 ${
                  isBlue
                    ? "hover:border-blue-500/60 dark:hover:border-blue-500/60"
                    : "hover:border-violet-500/60 dark:hover:border-violet-500/60"
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-16 -right-16 w-36 h-36 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                    isBlue
                      ? "bg-blue-500/15 dark:bg-blue-500/20"
                      : "bg-violet-500/15 dark:bg-violet-500/20"
                  }`}
                />

                {/* Top Header */}
                <div className="relative flex items-center justify-between gap-3 pb-4 border-b border-slate-200/70 dark:border-slate-800/70">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        isBlue
                          ? "text-blue-600 dark:text-blue-400"
                          : "text-violet-600 dark:text-violet-400"
                      }`}
                    >
                      {card.index}.
                    </span>
                    <span className="font-mono text-xs font-medium tracking-wide text-slate-500 dark:text-slate-400 truncate">
                      {card.label}
                    </span>
                  </div>

                  <div
                    className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-colors duration-200 ${
                      isBlue
                        ? "border-blue-500/20 bg-blue-500/5 dark:bg-blue-500/10 group-hover:border-blue-500/50"
                        : "border-violet-500/20 bg-violet-500/5 dark:bg-violet-500/10 group-hover:border-violet-500/50"
                    }`}
                  >
                    {renderStatIcon(card.icon, card.accent)}
                  </div>
                </div>

                {/* Middle: Prominent Value + Title */}
                <div className="relative my-6">
                  <div className="font-display font-extrabold text-3xl sm:text-4xl leading-none tracking-tight text-slate-950 dark:text-white tabular-nums mb-2.5">
                    {displayValue}
                  </div>
                  <h3 className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-100">
                    {card.title}
                  </h3>
                </div>

                {/* Bottom Description */}
                <p className="relative text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed pt-3 border-t border-slate-100 dark:border-slate-800/60">
                  {card.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Optional Status Notice when third-party proxy falls back to verified snapshot */}
        {leetCodeNotice && (
          <div className="mb-8 rounded-xl border border-blue-500/30 bg-blue-500/5 px-4 py-3 flex items-center gap-2.5 text-xs font-mono text-slate-600 dark:text-slate-300">
            <AlertCircle className="w-4 h-4 text-blue-500 shrink-0" />
            <span>{leetCodeNotice}</span>
          </div>
        )}

        {/* 2. Dedicated LeetCode Profile & Statistics Dashboard */}
        <div className="space-y-8 mb-12">
          <LeetCodeProfile
            data={leetCodeData}
            loading={loadingLeetCode}
            refreshing={refreshingLeetCode}
            onRefresh={() => loadLeetCode(true)}
          />

          <LeetCodeStats data={leetCodeData} />
        </div>

        {/* 3. Problem-Solving Progression Milestones */}
        <div
          data-gsap-reveal
          className="rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white dark:bg-[#0B0F1A] p-6 sm:p-8"
        >
          <div className="pb-5 mb-6 border-b border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between">
            <div>
              <span className="text-xs font-mono text-blue-600 dark:text-blue-400 font-semibold">
                04 · Algorithmic Engineering Milestones
              </span>
              <h3 className="text-xl font-bold text-slate-950 dark:text-white mt-1">
                Problem-Solving & Systems Progression
              </h3>
            </div>
            <span className="text-xs font-mono text-slate-400 tabular-nums">
              {personal.codingJourney.milestones.length} milestones
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {personal.codingJourney.milestones.map((item, idx) => (
              <div
                key={item.id}
                className="p-5 rounded-xl border border-slate-200/70 dark:border-slate-800/70 bg-slate-50/50 dark:bg-[#080C15]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 mb-2">
                  <span>
                    0{idx + 1} · {item.category}
                  </span>
                  <span className="text-blue-600 dark:text-blue-400 font-semibold">
                    {item.status}
                  </span>
                </div>
                <h4 className="text-base font-bold text-slate-950 dark:text-white mb-1.5">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
