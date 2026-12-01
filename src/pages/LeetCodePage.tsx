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
  Terminal,
  Code2,
  Network,
  Award,
} from "lucide-react";
import { usePortfolioData } from "../hooks/usePortfolioData";
import { CodingStatIconType } from "../data/codingStats";
import {
  LeetCodeProfileData,
  VERIFIED_LEETCODE_SNAPSHOT,
} from "../data/leetcode";
import { fetchLeetCodeStatistics } from "../services/leetcode";
import { LeetCodeProfile } from "../components/LeetCodeProfile";
import { LeetCodeStats } from "../components/LeetCodeStats";
import { PageHeaderBand } from "../components/PageHeaderBand";
import { NextPageStrip } from "../components/NextPageStrip";
import {
  gsap,
  ScrollTrigger,
  registerGsapPlugins,
  prefersReducedMotion,
} from "../animations/gsapConfig";

type LeetCodeTabId = "all" | "difficulty" | "topics" | "activity";
type TopicTierFilter = "all" | "fundamental" | "intermediate" | "advanced";

function renderStatIcon(icon: CodingStatIconType) {
  switch (icon) {
    case "problem-solving":
      return (
        <Terminal className="w-4 h-4 text-accent-text" aria-hidden="true" />
      );
    case "programming":
      return <Code2 className="w-4 h-4 text-accent-text" aria-hidden="true" />;
    case "dsa-knowledge":
      return (
        <Network className="w-4 h-4 text-accent-text" aria-hidden="true" />
      );
    case "coding-milestones":
      return <Award className="w-4 h-4 text-accent-text" aria-hidden="true" />;
  }
}

export const LeetCodePage: React.FC = () => {
  const { personal, codingStats, setIsStudioOpen, canUseStudio } =
    usePortfolioData();
  const [leetCodeData, setLeetCodeData] = useState<LeetCodeProfileData>(
    VERIFIED_LEETCODE_SNAPSHOT
  );
  const [loadingLeetCode, setLoadingLeetCode] = useState<boolean>(true);
  const [refreshingLeetCode, setRefreshingLeetCode] = useState<boolean>(false);
  const [leetCodeNotice, setLeetCodeNotice] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<LeetCodeTabId>("all");
  const [topicTierFilter, setTopicTierFilter] =
    useState<TopicTierFilter>("all");

  const pageRef = useRef<HTMLDivElement>(null);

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
      setLeetCodeNotice(null);
    } finally {
      setLoadingLeetCode(false);
      setRefreshingLeetCode(false);
    }
  }, []);

  useEffect(() => {
    loadLeetCode(false);
  }, [loadLeetCode]);

  useEffect(() => {
    const container = pageRef.current;
    if (!container) return;
    registerGsapPlugins();
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.refresh();
    }, container);

    return () => ctx.revert();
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
    <div ref={pageRef} className="pt-28">
      <PageHeaderBand
        index="04 / LEETCODE"
        headingId="leetcode-page-heading"
        titlePrefix="LeetCode Analytics &"
        titleItalic="Algorithmic"
        titleSuffix="Mastery"
        description={
          <>
            Terminal & ledger dashboard for{" "}
            <strong>@{leetCodeData.username}</strong> on LeetCode—tracking{" "}
            {leetCodeData.totalSolved} solved problems across Easy, Medium, and
            Hard tiers, {leetCodeData.topTopics.length} DSA topic tags,
            languages, badges, and algorithmic milestones.
          </>
        }
        metaRight={`@${leetCodeData.username} · ${leetCodeData.totalSolved} SOLVED`}
      />

      <section
        id="leetcode"
        aria-labelledby="leetcode-page-heading"
        className="pb-20 border-b border-hairline"
      >
        <div className="container-1200">
          {/* LeetCode Page Signature: Terminal-Style Prompt Line Above Stats */}
          <div className="mb-6 rounded-xs border border-hairline bg-surface px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
            <div className="flex items-center gap-2.5 text-ink">
              <span className="text-accent-text font-semibold select-none">
                &gt; solved --total
              </span>
              <span aria-hidden="true" className="text-muted">
                —
              </span>
              <span className="tabular-nums text-ink font-semibold">
                {leetCodeData.totalSolved} problems
              </span>
              <span className="text-muted hidden sm:inline tabular-nums">
                ({leetCodeData.easySolved} easy · {leetCodeData.mediumSolved}{" "}
                medium · {leetCodeData.hardSolved} hard)
              </span>
            </div>
            <div className="text-muted tabular-nums">
              @{leetCodeData.username} · {leetCodeData.acceptanceRate}% AC
            </div>
          </div>

          {/* 1. Four Top-Level Terminal Ledger Stat Blocks */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10 items-stretch">
            {codingStats.map((card) => (
              <article
                key={card.id}
                className="group relative h-full min-h-[210px] card-interactive p-6 flex flex-col justify-between overflow-hidden"
              >
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-hairline">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="mono-kicker tabular-nums text-accent-text font-semibold">
                      {card.index} /
                    </span>
                    <span className="mono-kicker text-muted truncate">
                      {card.label}
                    </span>
                  </div>
                  <div className="w-8 h-8 rounded-xs border border-hairline bg-canvas flex items-center justify-center shrink-0">
                    {renderStatIcon(card.icon)}
                  </div>
                </div>

                <div className="my-5">
                  <div className="font-mono font-semibold text-2xl sm:text-3xl leading-none tracking-tight text-ink tabular-nums mb-2">
                    {card.value}
                  </div>
                  <h2 className="text-lg font-display text-ink">
                    {card.title}
                  </h2>
                </div>

                <p className="text-xs text-muted leading-relaxed pt-3 border-t border-hairline">
                  {card.description}
                </p>
              </article>
            ))}
          </div>

          {/* 2. LeetCode Interactive View Tabs & Profile Actions */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-8 border-b border-hairline">
            <div
              role="tablist"
              aria-label="LeetCode dashboard view tabs"
              className="flex flex-wrap items-center gap-1.5 p-1 rounded-xs bg-surface border border-hairline"
            >
              {[
                {
                  id: "all",
                  label: "Full Ledger",
                  icon: LayoutGrid,
                },
                {
                  id: "difficulty",
                  label: `Difficulty & Languages (${leetCodeData.totalSolved})`,
                  icon: PieChart,
                },
                {
                  id: "topics",
                  label: `DSA Topics (${leetCodeData.topTopics.length})`,
                  icon: Layers,
                },
                {
                  id: "activity",
                  label: `Recent AC (${leetCodeData.totalSubmissions})`,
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
                    className={`min-h-[38px] inline-flex items-center gap-2 px-3 py-1.5 text-xs font-mono uppercase tracking-[0.08em] rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? "bg-accent text-on-accent font-semibold"
                        : "text-muted hover:text-ink"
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
                className="btn-primary group whitespace-nowrap shrink-0"
              >
                <Code className="w-3.5 h-3.5" aria-hidden="true" />
                <span>@{leetCodeData.username} on LeetCode</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              {canUseStudio && (
                <button
                  type="button"
                  onClick={() => setIsStudioOpen(true)}
                  className="min-h-[44px] px-3 inline-flex items-center gap-1.5 text-xs font-mono text-accent-text hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <SlidersHorizontal
                    className="w-3.5 h-3.5"
                    aria-hidden="true"
                  />
                  <span>Configure LeetCode</span>
                </button>
              )}
            </div>
          </div>

          {leetCodeNotice && (
            <div className="mb-8 rounded-xs border border-hairline bg-surface px-4 py-3 flex items-center gap-2.5 text-xs font-mono text-muted">
              <AlertCircle
                className="w-4 h-4 text-accent-text shrink-0"
                aria-hidden="true"
              />
              <span>{leetCodeNotice}</span>
            </div>
          )}

          {/* 3. LeetCode Profile Identity & Badges Card */}
          <div className="mb-8">
            <LeetCodeProfile
              data={leetCodeData}
              loading={loadingLeetCode}
              refreshing={refreshingLeetCode}
              onRefresh={() => loadLeetCode(true)}
            />
          </div>

          {/* 4. Tab Views */}
          {activeTab === "all" && <LeetCodeStats data={leetCodeData} />}

          {activeTab === "difficulty" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <article className="lg:col-span-7 card-surface p-6 sm:p-8">
                <div className="flex items-center justify-between text-xs font-mono text-muted pb-4 mb-6 border-b border-hairline">
                  <span className="mono-kicker text-accent-text font-semibold">
                    01 / DIFFICULTY DISTRIBUTION (@{leetCodeData.username})
                  </span>
                  <span className="tabular-nums">
                    {leetCodeData.totalSolved} / {leetCodeData.totalQuestions}{" "}
                    Solved
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  <div className="p-4 rounded-xs border border-hairline bg-canvas">
                    <div className="mono-kicker text-xs text-accent-text">
                      Easy Tier
                    </div>
                    <div className="text-4xl font-mono font-semibold text-ink tabular-nums mt-1">
                      {leetCodeData.easySolved}
                    </div>
                    <div className="text-xs font-mono text-muted mt-1 tabular-nums">
                      of {leetCodeData.totalEasy} ({easyShareOfSolved}% of
                      solved)
                    </div>
                  </div>

                  <div className="p-4 rounded-xs border border-hairline bg-canvas">
                    <div className="mono-kicker text-xs text-ink">
                      Medium Tier
                    </div>
                    <div className="text-4xl font-mono font-semibold text-ink tabular-nums mt-1">
                      {leetCodeData.mediumSolved}
                    </div>
                    <div className="text-xs font-mono text-muted mt-1 tabular-nums">
                      of {leetCodeData.totalMedium} ({mediumShareOfSolved}% of
                      solved)
                    </div>
                  </div>

                  <div className="p-4 rounded-xs border border-hairline bg-canvas">
                    <div className="mono-kicker text-xs text-ember">
                      Hard Tier
                    </div>
                    <div className="text-4xl font-mono font-semibold text-ink tabular-nums mt-1">
                      {leetCodeData.hardSolved}
                    </div>
                    <div className="text-xs font-mono text-muted mt-1 tabular-nums">
                      of {leetCodeData.totalHard} ({hardShareOfSolved}% of
                      solved)
                    </div>
                  </div>
                </div>

                <p className="text-xs font-mono text-muted">
                  Total Accepted Submissions: {leetCodeData.totalAcSubmissions}{" "}
                  AC across {leetCodeData.totalSubmissions} total submissions (
                  {leetCodeData.acceptanceRate}% acceptance rate).
                </p>
              </article>

              <article className="lg:col-span-5 card-surface p-6 sm:p-8">
                <div className="flex items-center justify-between text-xs font-mono text-muted pb-4 mb-6 border-b border-hairline">
                  <span className="mono-kicker text-accent-text font-semibold">
                    02 / LANGUAGES USED ON LEETCODE
                  </span>
                  <span className="tabular-nums">
                    {leetCodeData.languages.length} Languages
                  </span>
                </div>

                <div className="space-y-4">
                  {leetCodeData.languages.map((lang) => {
                    const widthPercent = Math.round(
                      (lang.problemsSolved / maxLangSolved) * 100
                    );
                    return (
                      <div key={lang.languageName} className="space-y-1.5">
                        <div className="flex items-center justify-between text-sm font-mono">
                          <span className="font-bold text-ink">
                            {lang.languageName}
                          </span>
                          <span className="tabular-nums text-accent-text font-semibold">
                            {lang.problemsSolved} problems solved
                          </span>
                        </div>
                        <div className="w-full h-2.5 rounded-xs bg-raised border border-hairline overflow-hidden">
                          <div
                            className="h-full bg-accent"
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

          {activeTab === "topics" && (
            <article className="card-surface p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-hairline">
                <div>
                  <span className="mono-kicker text-accent-text font-semibold">
                    VERIFIED LEETCODE TAG COUNTS
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-display text-ink mt-1">
                    All {leetCodeData.topTopics.length} Algorithmic Domains
                    Solved by @{leetCodeData.username}
                  </h2>
                </div>

                <div
                  role="group"
                  aria-label="Filter DSA topics by difficulty tier"
                  className="flex flex-wrap items-center gap-1.5 p-1 rounded-xs bg-canvas border border-hairline"
                >
                  {(
                    [
                      {
                        id: "all",
                        label: `All Tiers (${leetCodeData.topTopics.length})`,
                      },
                      { id: "fundamental", label: "Fundamental" },
                      { id: "intermediate", label: "Intermediate" },
                      { id: "advanced", label: "Advanced" },
                    ] as { id: TopicTierFilter; label: string }[]
                  ).map((tier) => (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setTopicTierFilter(tier.id)}
                      className={`min-h-[36px] px-3 py-1.5 text-xs font-mono uppercase tracking-[0.08em] rounded-xs transition-colors cursor-pointer ${
                        topicTierFilter === tier.id
                          ? "bg-accent text-on-accent font-semibold"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      {tier.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
                {filteredTopics.map((topic, index) => (
                  <div
                    key={topic.tagName}
                    className="p-4 rounded-xs border border-hairline bg-canvas flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono uppercase text-muted">
                        {String(index + 1).padStart(2, "0")} · {topic.tier}
                      </div>
                      <div className="text-sm font-mono font-semibold text-ink truncate mt-0.5">
                        {topic.tagName}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-mono text-base font-bold text-accent-text tabular-nums">
                        {topic.problemsSolved}
                      </span>
                      <span className="block text-[10px] font-mono text-muted">
                        solved
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          )}

          {activeTab === "activity" && (
            <article className="card-surface p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-hairline">
                <div>
                  <span className="mono-kicker text-accent-text font-semibold">
                    VERIFIED ACCEPTED SUBMISSIONS (AC)
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-display text-ink mt-1">
                    Recent Accepted Problems on LeetCode
                  </h2>
                </div>
                <a
                  href={leetCodeData.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-mono text-accent-text hover:underline"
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
                    className="min-h-[52px] p-4 rounded-xs border border-hairline bg-canvas hover:border-ink transition-colors flex items-center justify-between gap-3 group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <CheckCircle2
                        className="w-4 h-4 text-accent-text shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-xs font-mono text-muted tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm font-mono font-semibold text-ink group-hover:text-accent-text truncate transition-colors">
                        {sub.title}
                      </span>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-muted group-hover:text-ink shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </article>
          )}

          {/* 5. Algorithmic & Problem-Solving Milestones */}
          <div className="mt-10 card-surface p-6 sm:p-8">
            <div className="pb-5 mb-6 border-b border-hairline flex items-center justify-between">
              <div>
                <span className="mono-kicker text-accent-text font-semibold">
                  04 / ALGORITHMIC ENGINEERING MILESTONES
                </span>
                <h2 className="text-2xl sm:text-3xl font-display text-ink mt-1">
                  Problem-Solving & Systems Progression
                </h2>
              </div>
              <span className="text-xs font-mono text-muted tabular-nums">
                {personal.codingJourney.milestones.length} milestones
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {personal.codingJourney.milestones.map((item, idx) => (
                <div
                  key={item.id}
                  className="p-5 rounded-xs border border-hairline bg-canvas"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-muted mb-2">
                    <span>
                      0{idx + 1} / {item.category}
                    </span>
                    <span className="text-accent-text font-semibold">
                      {item.status}
                    </span>
                  </div>
                  <h3 className="text-2xl font-display text-ink mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <NextPageStrip
        kicker="05 / NEXT CHAPTER"
        title="Achievements, Certifications & Milestones"
        description="Browse academic, technical, competition, and personal achievements with honest placeholder slots."
        to="/achievements"
        ctaLabel="Continue to Achievements"
      />
    </div>
  );
};

export default LeetCodePage;
