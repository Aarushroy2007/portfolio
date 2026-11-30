import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import {
  ArrowUpRight,
  Code,
  SlidersHorizontal,
  AlertCircle,
  LayoutGrid,
  PieChart,
  Layers,
  Activity,
  CheckCircle2,
} from "lucide-react";
import { usePortfolioData } from "../hooks/usePortfolioData";
import {
  LeetCodeProfileData,
  VERIFIED_LEETCODE_SNAPSHOT,
} from "../data/leetcode";
import { fetchLeetCodeStatistics } from "../services/leetcode";
import { SectionHeading } from "../components/SectionHeading";
import { LeetCodeProfile } from "../components/LeetCodeProfile";
import { LeetCodeStats } from "../components/LeetCodeStats";
import { animateSectionReveal, refreshScrollTriggers } from "../animations/scrollAnimations";

type LeetCodeTabId = "all" | "difficulty" | "topics" | "activity";
type TopicTierFilter = "all" | "fundamental" | "intermediate" | "advanced";

export const LeetCodeSection: React.FC = () => {
  const { setIsStudioOpen } = usePortfolioData();
  const [leetCodeData, setLeetCodeData] = useState<LeetCodeProfileData>(
    VERIFIED_LEETCODE_SNAPSHOT
  );
  const [loadingLeetCode, setLoadingLeetCode] = useState<boolean>(true);
  const [refreshingLeetCode, setRefreshingLeetCode] = useState<boolean>(false);
  const [leetCodeNotice, setLeetCodeNotice] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<LeetCodeTabId>("all");
  const [topicTierFilter, setTopicTierFilter] = useState<TopicTierFilter>("all");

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
    return animateSectionReveal(sectionRef.current);
  }, []);

  useEffect(() => {
    refreshScrollTriggers();
  }, [activeTab, topicTierFilter]);

  const filteredTopics = useMemo(() => {
    if (topicTierFilter === "all") return leetCodeData.topTopics;
    return leetCodeData.topTopics.filter((t) => t.tier === topicTierFilter);
  }, [leetCodeData.topTopics, topicTierFilter]);

  const easyShareOfSolved =
    leetCodeData.totalSolved > 0
      ? Math.round((leetCodeData.easySolved / leetCodeData.totalSolved) * 100)
      : 0;
  const mediumShareOfSolved =
    leetCodeData.totalSolved > 0
      ? Math.round((leetCodeData.mediumSolved / leetCodeData.totalSolved) * 100)
      : 0;
  const hardShareOfSolved =
    leetCodeData.totalSolved > 0
      ? Math.round((leetCodeData.hardSolved / leetCodeData.totalSolved) * 100)
      : 0;

  const maxLangSolved = useMemo(() => {
    if (!leetCodeData.languages.length) return 1;
    return Math.max(...leetCodeData.languages.map((l) => l.problemsSolved), 1);
  }, [leetCodeData.languages]);

  return (
    <section
      id="leetcode"
      ref={sectionRef}
      aria-labelledby="leetcode-heading"
      className="section-padding border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="container-1200">
        <SectionHeading
          index="06"
          kicker="LeetCode"
          title="LeetCode Analytics & Algorithmic Mastery"
          description="Dedicated real-time and verified GraphQL dashboard for @Aarush2025 on LeetCode—tracking 95 solved problems across Easy, Medium, and Hard tiers, 29 DSA topic tags, and submission cadence."
          align="split"
          headingId="leetcode-heading"
        />

        {/* Top LeetCode Interactive View Tabs & Profile Actions */}
        <div
          data-gsap-reveal
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-10 border-b border-slate-200/80 dark:border-slate-800/80"
        >
          {/* Dedicated LeetCode Sub-Tab Bar */}
          <div
            role="tablist"
            aria-label="LeetCode dashboard view tabs"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-slate-200/80 dark:bg-[#12141c] border border-slate-300/70 dark:border-slate-800"
          >
            {[
              {
                id: "all",
                label: "Full LeetCode Dashboard",
                icon: LayoutGrid,
              },
              {
                id: "difficulty",
                label: `Difficulty & Languages (${leetCodeData.totalSolved})`,
                icon: PieChart,
              },
              {
                id: "topics",
                label: `DSA Topic Mastery (${leetCodeData.topTopics.length})`,
                icon: Layers,
              },
              {
                id: "activity",
                label: `Recent AC & Activity (${leetCodeData.totalSubmissions})`,
                icon: Activity,
              },
            ].map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id as LeetCodeTabId)}
                  className={`min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? "bg-white dark:bg-blue-600 text-slate-950 dark:text-white shadow-xs"
                      : "text-[#525767] dark:text-[#949bb0] hover:text-slate-950 dark:hover:text-white"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={leetCodeData.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-amber-500 text-slate-950 hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0"
            >
              <Code className="w-3.5 h-3.5" aria-hidden="true" />
              <span>@{leetCodeData.username} on LeetCode</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setIsStudioOpen(true)}
              className="min-h-[44px] px-3 inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Configure LeetCode</span>
            </button>
          </div>
        </div>

        {/* Optional Status Notice */}
        {leetCodeNotice && (
          <div className="mb-8 rounded-lg border border-blue-500/30 bg-blue-500/5 px-4 py-3 flex items-center gap-2.5 text-xs font-mono text-[#525767] dark:text-slate-300">
            <AlertCircle className="w-4 h-4 text-blue-500 shrink-0" aria-hidden="true" />
            <span>{leetCodeNotice}</span>
          </div>
        )}

        {/* Always-Visible LeetCode Profile Identity Card */}
        <div className="mb-8">
          <LeetCodeProfile
            data={leetCodeData}
            loading={loadingLeetCode}
            refreshing={refreshingLeetCode}
            onRefresh={() => loadLeetCode(true)}
          />
        </div>

        {/* Tab 1: Full Dashboard */}
        {activeTab === "all" && <LeetCodeStats data={leetCodeData} />}

        {/* Tab 2: Focused Difficulty & Language Breakdown */}
        {activeTab === "difficulty" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <article className="lg:col-span-7 rounded-xl surface-gradient-border bg-white dark:bg-[#12141c] p-6 sm:p-8">
              <div className="flex items-center justify-between text-xs font-mono text-[#525767] dark:text-[#949bb0] pb-4 mb-6 border-b border-slate-200/80 dark:border-slate-800/80">
                <span className="mono-kicker text-blue-600 dark:text-blue-400">
                  01 / Difficulty Distribution (@{leetCodeData.username})
                </span>
                <span className="tabular-nums">
                  {leetCodeData.totalSolved} / {leetCodeData.totalQuestions} Solved
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="p-4 rounded-lg border border-blue-500/25 bg-blue-500/5">
                  <div className="mono-kicker text-xs text-blue-600 dark:text-blue-400">
                    Easy Tier
                  </div>
                  <div className="text-3xl font-bold font-display text-slate-950 dark:text-white tabular-nums mt-1">
                    {leetCodeData.easySolved}
                  </div>
                  <div className="text-xs font-mono text-[#525767] dark:text-[#949bb0] mt-1 tabular-nums">
                    of {leetCodeData.totalEasy} ({easyShareOfSolved}% of solved)
                  </div>
                </div>

                <div className="p-4 rounded-lg border border-amber-500/25 bg-amber-500/5">
                  <div className="mono-kicker text-xs text-amber-600 dark:text-amber-400">
                    Medium Tier
                  </div>
                  <div className="text-3xl font-bold font-display text-slate-950 dark:text-white tabular-nums mt-1">
                    {leetCodeData.mediumSolved}
                  </div>
                  <div className="text-xs font-mono text-[#525767] dark:text-[#949bb0] mt-1 tabular-nums">
                    of {leetCodeData.totalMedium} ({mediumShareOfSolved}% of solved)
                  </div>
                </div>

                <div className="p-4 rounded-lg border border-violet-500/25 bg-violet-500/5">
                  <div className="mono-kicker text-xs text-violet-600 dark:text-violet-400">
                    Hard Tier
                  </div>
                  <div className="text-3xl font-bold font-display text-slate-950 dark:text-white tabular-nums mt-1">
                    {leetCodeData.hardSolved}
                  </div>
                  <div className="text-xs font-mono text-[#525767] dark:text-[#949bb0] mt-1 tabular-nums">
                    of {leetCodeData.totalHard} ({hardShareOfSolved}% of solved)
                  </div>
                </div>
              </div>

              <p className="text-xs font-mono text-[#525767] dark:text-[#949bb0]">
                Total Accepted Submissions: {leetCodeData.totalAcSubmissions} AC across{" "}
                {leetCodeData.totalSubmissions} total submissions ({leetCodeData.acceptanceRate}%
                acceptance rate).
              </p>
            </article>

            <article className="lg:col-span-5 rounded-xl surface-gradient-border bg-white dark:bg-[#12141c] p-6 sm:p-8">
              <div className="flex items-center justify-between text-xs font-mono text-[#525767] dark:text-[#949bb0] pb-4 mb-6 border-b border-slate-200/80 dark:border-slate-800/80">
                <span className="mono-kicker text-violet-600 dark:text-violet-400">
                  02 / Languages Used on LeetCode
                </span>
                <span className="tabular-nums">{leetCodeData.languages.length} Languages</span>
              </div>

              <div className="space-y-4">
                {leetCodeData.languages.map((lang) => {
                  const widthPercent = Math.round(
                    (lang.problemsSolved / maxLangSolved) * 100
                  );
                  return (
                    <div key={lang.languageName} className="space-y-1.5">
                      <div className="flex items-center justify-between text-sm font-mono">
                        <span className="font-bold text-slate-900 dark:text-white">
                          {lang.languageName}
                        </span>
                        <span className="tabular-nums text-blue-600 dark:text-blue-400 font-semibold">
                          {lang.problemsSolved} problems solved
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-linear-to-r from-blue-500 to-violet-500"
                          style={{ width: `${Math.max(widthPercent, 6)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </article>
          </div>
        )}

        {/* Tab 3: Complete 29-Topic DSA Mastery Explorer */}
        {activeTab === "topics" && (
          <article className="rounded-xl surface-gradient-border bg-white dark:bg-[#12141c] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-200/80 dark:border-slate-800/80">
              <div>
                <span className="mono-kicker text-violet-600 dark:text-violet-400">
                  Verified LeetCode Tag Counts
                </span>
                <h3 className="text-xl font-bold font-display text-slate-950 dark:text-white mt-1">
                  All {leetCodeData.topTopics.length} Algorithmic Domains Solved by @{leetCodeData.username}
                </h3>
              </div>

              <div
                role="group"
                aria-label="Filter DSA topics by difficulty tier"
                className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-slate-200/80 dark:bg-[#0a0b10] border border-slate-300/70 dark:border-slate-800"
              >
                {(
                  [
                    { id: "all", label: `All Tiers (${leetCodeData.topTopics.length})` },
                    { id: "fundamental", label: "Fundamental" },
                    { id: "intermediate", label: "Intermediate" },
                    { id: "advanced", label: "Advanced" },
                  ] as { id: TopicTierFilter; label: string }[]
                ).map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setTopicTierFilter(tier.id)}
                    className={`min-h-[38px] px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                      topicTierFilter === tier.id
                        ? "bg-white dark:bg-blue-600 text-slate-950 dark:text-white shadow-xs"
                        : "text-[#525767] dark:text-[#949bb0] hover:text-slate-950 dark:hover:text-white"
                    }`}
                  >
                    {tier.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredTopics.map((topic, index) => (
                <div
                  key={topic.tagName}
                  className="p-4 rounded-lg border border-slate-200/70 dark:border-slate-800/70 bg-[#f6f5f1]/60 dark:bg-[#0a0b10]/70 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono text-[#525767] dark:text-[#949bb0]">
                      {String(index + 1).padStart(2, "0")} · {topic.tier}
                    </div>
                    <div className="text-sm font-bold font-display text-slate-900 dark:text-white truncate mt-0.5">
                      {topic.tagName}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-mono text-base font-bold text-blue-600 dark:text-blue-400 tabular-nums">
                      {topic.problemsSolved}
                    </span>
                    <span className="block text-[10px] font-mono text-[#525767] dark:text-[#949bb0]">
                      solved
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </article>
        )}

        {/* Tab 4: Recent Accepted Solutions & Submission Activity */}
        {activeTab === "activity" && (
          <article className="rounded-xl surface-gradient-border bg-white dark:bg-[#12141c] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-200/80 dark:border-slate-800/80">
              <div>
                <span className="mono-kicker text-emerald-600 dark:text-emerald-400">
                  Verified Accepted Submissions (AC)
                </span>
                <h3 className="text-xl font-bold font-display text-slate-950 dark:text-white mt-1">
                  Recent Accepted Problems on LeetCode
                </h3>
              </div>
              <a
                href={leetCodeData.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
              >
                <span>Open Full Submission Log on LeetCode</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {leetCodeData.recentSubmissions.map((sub, idx) => (
                <a
                  key={sub.id}
                  href={`https://leetcode.com/problems/${sub.titleSlug}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[52px] p-4 rounded-lg border border-slate-200/80 dark:border-slate-800/80 bg-[#f6f5f1]/60 dark:bg-[#0a0b10]/70 hover:border-blue-500 transition-colors flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" aria-hidden="true" />
                    <span className="text-xs font-mono text-[#525767] dark:text-[#949bb0] tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 truncate transition-colors">
                      {sub.title}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#525767] dark:text-[#949bb0] group-hover:text-blue-500 shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          </article>
        )}
      </div>
    </section>
  );
};
