import React, { useState } from "react";
import {
  CheckCircle2,
  Layers,
  Terminal,
  Activity,
  ArrowUpRight,
} from "lucide-react";
import { LeetCodeProfileData, LeetCodeTopicStat } from "../data/leetcode";

interface LeetCodeStatsProps {
  data: LeetCodeProfileData;
}

type TopicTierFilter = "all" | "fundamental" | "intermediate" | "advanced";

export const LeetCodeStats: React.FC<LeetCodeStatsProps> = ({ data }) => {
  const [tierFilter, setTierFilter] = useState<TopicTierFilter>("all");
  const [showAllTopics, setShowAllTopics] = useState(false);

  const easyPercentOfPool =
    data.totalEasy > 0
      ? ((data.easySolved / data.totalEasy) * 100).toFixed(1)
      : "0.0";
  const mediumPercentOfPool =
    data.totalMedium > 0
      ? ((data.mediumSolved / data.totalMedium) * 100).toFixed(1)
      : "0.0";
  const hardPercentOfPool =
    data.totalHard > 0
      ? ((data.hardSolved / data.totalHard) * 100).toFixed(1)
      : "0.0";

  const easyShareOfSolved =
    data.totalSolved > 0
      ? Math.round((data.easySolved / data.totalSolved) * 100)
      : 0;
  const mediumShareOfSolved =
    data.totalSolved > 0
      ? Math.round((data.mediumSolved / data.totalSolved) * 100)
      : 0;
  const hardShareOfSolved =
    data.totalSolved > 0
      ? Math.max(0, 100 - easyShareOfSolved - mediumShareOfSolved)
      : 0;

  const filteredTopics: LeetCodeTopicStat[] =
    tierFilter === "all"
      ? data.topTopics
      : data.topTopics.filter((t) => t.tier === tierFilter);

  const displayedTopics = showAllTopics
    ? filteredTopics
    : filteredTopics.slice(0, 12);

  const maxLanguageSolved =
    data.languages.length > 0
      ? Math.max(...data.languages.map((l) => l.problemsSolved), 1)
      : 1;

  return (
    <div className="space-y-8">
      {/* Row 1: Terminal Ledger Difficulty Bars + Language Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left 7 Cols: Terminal Ledger Difficulty Breakdown */}
        <article className="lg:col-span-7 card-surface p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-mono text-muted pb-4 mb-6 border-b border-hairline">
              <span className="mono-kicker text-accent-text font-semibold">
                01 / TERMINAL DIFFICULTY LEDGER
              </span>
              <span className="tabular-nums">
                {data.totalSolved} / {data.totalQuestions} Total Pool
              </span>
            </div>

            {/* Giant Mono Numeral Summary + Segmented Ledger Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-end pb-6 mb-6 border-b border-hairline">
              <div className="sm:col-span-5">
                <div className="mono-kicker text-xs text-muted mb-1">
                  TOTAL SOLVED
                </div>
                <div className="font-mono text-5xl sm:text-6xl font-semibold text-ink tabular-nums leading-none">
                  {data.totalSolved}
                </div>
                <div className="text-xs font-mono text-accent-text mt-2 tabular-nums">
                  {data.acceptanceRate}% Acceptance ({data.totalAcSubmissions} AC /{" "}
                  {data.totalSubmissions} Sub)
                </div>
              </div>

              <div className="sm:col-span-7 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-muted">
                  <span>SOLVED DISTRIBUTION BAR</span>
                  <span className="tabular-nums">
                    {easyShareOfSolved}% E · {mediumShareOfSolved}% M ·{" "}
                    {hardShareOfSolved}% H
                  </span>
                </div>
                <div className="w-full h-4 rounded-xs bg-raised border border-hairline p-0.5 flex gap-0.5 overflow-hidden">
                  <div
                    className="h-full bg-accent"
                    style={{ width: `${easyShareOfSolved}%` }}
                    title={`Easy: ${data.easySolved} (${easyShareOfSolved}%)`}
                  />
                  <div
                    className="h-full bg-ink"
                    style={{ width: `${mediumShareOfSolved}%` }}
                    title={`Medium: ${data.mediumSolved} (${mediumShareOfSolved}%)`}
                  />
                  <div
                    className="h-full bg-ember"
                    style={{ width: `${Math.max(hardShareOfSolved, 2)}%` }}
                    title={`Hard: ${data.hardSolved} (${hardShareOfSolved}%)`}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-muted pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-accent inline-block" />
                    <span>EASY ({data.easySolved})</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-ink inline-block" />
                    <span>MEDIUM ({data.mediumSolved})</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-ember inline-block" />
                    <span>HARD ({data.hardSolved})</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Individual Difficulty Progress Bars */}
            <div className="space-y-5">
              {/* Easy */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-accent-text font-semibold uppercase tracking-[0.08em]">
                    EASY TIER
                  </span>
                  <div className="flex items-center gap-2 tabular-nums">
                    <strong className="text-ink text-sm">
                      {data.easySolved}
                    </strong>
                    <span className="text-muted">
                      / {data.totalEasy} ({easyShareOfSolved}% of solved)
                    </span>
                  </div>
                </div>
                <div className="w-full h-2.5 rounded-xs bg-raised border border-hairline overflow-hidden">
                  <div
                    className="h-full bg-accent transition-all duration-500"
                    style={{
                      width: `${Math.max(Number(easyPercentOfPool), 6)}%`,
                    }}
                  />
                </div>
              </div>

              {/* Medium */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-ink font-semibold uppercase tracking-[0.08em]">
                    MEDIUM TIER
                  </span>
                  <div className="flex items-center gap-2 tabular-nums">
                    <strong className="text-ink text-sm">
                      {data.mediumSolved}
                    </strong>
                    <span className="text-muted">
                      / {data.totalMedium} ({mediumShareOfSolved}% of solved)
                    </span>
                  </div>
                </div>
                <div className="w-full h-2.5 rounded-xs bg-raised border border-hairline overflow-hidden">
                  <div
                    className="h-full bg-ink transition-all duration-500"
                    style={{
                      width: `${Math.max(Number(mediumPercentOfPool), 6)}%`,
                    }}
                  />
                </div>
              </div>

              {/* Hard */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-ember font-semibold uppercase tracking-[0.08em]">
                    HARD TIER
                  </span>
                  <div className="flex items-center gap-2 tabular-nums">
                    <strong className="text-ink text-sm">
                      {data.hardSolved}
                    </strong>
                    <span className="text-muted">
                      / {data.totalHard} ({hardShareOfSolved}% of solved)
                    </span>
                  </div>
                </div>
                <div className="w-full h-2.5 rounded-xs bg-raised border border-hairline overflow-hidden">
                  <div
                    className="h-full bg-ember transition-all duration-500"
                    style={{
                      width: `${Math.max(Number(hardPercentOfPool), 3)}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="pt-5 mt-6 border-t border-hairline flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-muted">
            <span>
              Total Accepted Submissions:{" "}
              <strong className="text-ink tabular-nums">
                {data.totalAcSubmissions}
              </strong>
            </span>
            <span className="tabular-nums">
              Total Submissions:{" "}
              <strong className="text-ink">{data.totalSubmissions}</strong>
            </span>
          </div>
        </article>

        {/* Right 5 Cols: Languages & Recent Accepted Submissions */}
        <article className="lg:col-span-5 card-surface p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-mono text-muted pb-4 mb-5 border-b border-hairline">
              <span className="mono-kicker text-accent-text inline-flex items-center gap-1.5 font-semibold">
                <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>02 / LANGUAGES & RECENT AC</span>
              </span>
              <span className="tabular-nums">
                {data.languages.length} Languages
              </span>
            </div>

            {/* Language Distribution Bars */}
            <div className="space-y-3.5 mb-6">
              {data.languages.map((lang) => {
                const widthPercent = Math.round(
                  (lang.problemsSolved / maxLanguageSolved) * 100
                );
                return (
                  <div key={lang.languageName} className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="font-semibold text-ink">
                        {lang.languageName}
                      </span>
                      <span className="tabular-nums text-muted">
                        <strong className="text-ink">
                          {lang.problemsSolved}
                        </strong>{" "}
                        problems
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-xs bg-raised border border-hairline overflow-hidden">
                      <div
                        className="h-full bg-accent"
                        style={{ width: `${Math.max(widthPercent, 4)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Recent Accepted Problems Preview */}
            {data.recentSubmissions.length > 0 && (
              <div className="pt-4 border-t border-hairline">
                <div className="flex items-center justify-between text-xs font-mono text-muted mb-3">
                  <span className="mono-kicker text-accent-text inline-flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Recent Accepted (AC)</span>
                  </span>
                </div>

                <ul className="space-y-2">
                  {data.recentSubmissions.slice(0, 4).map((sub) => (
                    <li key={sub.id}>
                      <a
                        href={`https://leetcode.com/problems/${sub.titleSlug}/`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-2 text-xs font-mono py-1.5 px-2.5 rounded-xs border border-hairline bg-canvas hover:border-ink transition-colors"
                      >
                        <span className="inline-flex items-center gap-1.5 text-ink group-hover:text-accent-text truncate">
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-accent-text shrink-0"
                            aria-hidden="true"
                          />
                          <span className="truncate">{sub.title}</span>
                        </span>
                        <ArrowUpRight
                          className="w-3 h-3 text-muted shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </article>
      </div>

      {/* Row 2: Algorithmic Topic Coverage Ledger */}
      <article className="card-surface p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b border-hairline">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-muted">
              <Layers
                className="w-3.5 h-3.5 text-accent-text"
                aria-hidden="true"
              />
              <span className="mono-kicker text-accent-text font-semibold">
                03 / DATA STRUCTURES & ALGORITHMS TOPIC LEDGER
              </span>
            </div>
            <p className="text-xs text-muted mt-1">
              Verified problem counts solved per topic tag on LeetCode across
              Fundamental, Intermediate, and Advanced categories.
            </p>
          </div>

          {/* Tier Filter Buttons */}
          <div
            role="group"
            aria-label="Filter LeetCode DSA topics by tier"
            className="flex flex-wrap items-center gap-1 p-1 rounded-xs bg-canvas border border-hairline"
          >
            {(
              [
                { id: "all", label: `All (${data.topTopics.length})` },
                { id: "fundamental", label: "Fundamental" },
                { id: "intermediate", label: "Intermediate" },
                { id: "advanced", label: "Advanced" },
              ] as { id: TopicTierFilter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTierFilter(tab.id)}
                className={`min-h-[36px] px-3 py-1.5 text-xs font-mono uppercase tracking-[0.08em] rounded-xs transition-colors cursor-pointer ${
                  tierFilter === tab.id
                    ? "bg-accent text-on-accent font-semibold"
                    : "text-muted hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Topic Ledger Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {displayedTopics.map((topic, idx) => (
            <div
              key={topic.tagName}
              className="p-3.5 rounded-xs border border-hairline bg-canvas flex flex-col justify-between gap-1.5 hover:border-ink transition-colors"
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-muted">
                <span className="uppercase">{topic.tier.slice(0, 4)}</span>
                <span className="tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="text-xs font-mono font-semibold text-ink truncate">
                {topic.tagName}
              </div>
              <div className="text-xs font-mono text-accent-text font-semibold tabular-nums">
                {topic.problemsSolved} solved
              </div>
            </div>
          ))}
        </div>

        {filteredTopics.length > 12 && (
          <div className="mt-6 pt-4 border-t border-hairline flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllTopics((prev) => !prev)}
              className="btn-secondary cursor-pointer"
            >
              {showAllTopics
                ? "Show Top 12 Topics"
                : `Show All ${filteredTopics.length} Topics`}
            </button>
          </div>
        )}
      </article>
    </div>
  );
};
