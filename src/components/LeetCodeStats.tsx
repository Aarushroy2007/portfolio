import React, { useMemo } from "react";
import { ArrowUpRight, CheckCircle2, Code, Activity, Layers } from "lucide-react";
import { LeetCodeProfileData } from "../data/leetcode";

interface LeetCodeStatsProps {
  data: LeetCodeProfileData;
}

export const LeetCodeStats: React.FC<LeetCodeStatsProps> = ({ data }) => {
  const easyShareOfSolved =
    data.totalSolved > 0 ? Math.round((data.easySolved / data.totalSolved) * 100) : 0;
  const mediumShareOfSolved =
    data.totalSolved > 0 ? Math.round((data.mediumSolved / data.totalSolved) * 100) : 0;
  const hardShareOfSolved =
    data.totalSolved > 0 ? Math.round((data.hardSolved / data.totalSolved) * 100) : 0;

  const monthlyActivity = useMemo(() => {
    const monthMap = new Map<string, { label: string; sortKey: number; count: number; days: number }>();

    for (const [tsStr, countVal] of Object.entries(data.submissionCalendar)) {
      const tsSec = parseInt(tsStr, 10);
      if (Number.isNaN(tsSec) || typeof countVal !== "number") continue;
      const date = new Date(tsSec * 1000);
      const year = date.getUTCFullYear();
      const month = date.getUTCMonth();
      const key = `${year}-${String(month + 1).padStart(2, "0")}`;
      const label = date.toLocaleDateString("en-US", {
        month: "short",
        year: "2-digit",
        timeZone: "UTC",
      });

      const existing = monthMap.get(key);
      if (existing) {
        existing.count += countVal;
        existing.days += 1;
      } else {
        monthMap.set(key, {
          label,
          sortKey: year * 100 + month,
          count: countVal,
          days: 1,
        });
      }
    }

    return Array.from(monthMap.values()).sort((a, b) => a.sortKey - b.sortKey);
  }, [data.submissionCalendar]);

  const maxMonthlyCount = useMemo(() => {
    if (monthlyActivity.length === 0) return 1;
    return Math.max(...monthlyActivity.map((m) => m.count), 1);
  }, [monthlyActivity]);

  const maxLangSolved = useMemo(() => {
    if (!data.languages.length) return 1;
    return Math.max(...data.languages.map((l) => l.problemsSolved), 1);
  }, [data.languages]);

  return (
    <div className="space-y-8">
      {/* Row 1: Difficulty Distribution + Language & Submission Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Card (6 cols): Difficulty Breakdown & Visual Radial Ring */}
        <article
          data-gsap-reveal
          className="lg:col-span-6 rounded-xl surface-gradient-border bg-white dark:bg-[#12141c] p-6 sm:p-8 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between text-xs font-mono text-[#525767] dark:text-[#949bb0] pb-4 mb-6 border-b border-slate-200/80 dark:border-slate-800/80">
              <span className="mono-kicker text-blue-600 dark:text-blue-400">
                01 / Difficulty Distribution
              </span>
              <span className="tabular-nums">
                {data.totalSolved} / {data.totalQuestions} Total Solved
              </span>
            </div>

            {/* Radial SVG Progress + Difficulty Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center mb-6">
              {/* SVG Multi-Segment Ring */}
              <div className="sm:col-span-5 flex flex-col items-center justify-center">
                <div className="relative w-36 h-36 flex items-center justify-center">
                  <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90" aria-hidden="true">
                    <circle
                      cx="60"
                      cy="60"
                      r="48"
                      fill="none"
                      strokeWidth="10"
                      className="stroke-slate-200 dark:stroke-slate-800"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="48"
                      fill="none"
                      strokeWidth="10"
                      strokeDasharray={`${(easyShareOfSolved / 100) * 301.6} 301.6`}
                      strokeDashoffset="0"
                      strokeLinecap="round"
                      className="stroke-blue-500 transition-all duration-700"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="48"
                      fill="none"
                      strokeWidth="10"
                      strokeDasharray={`${(mediumShareOfSolved / 100) * 301.6} 301.6`}
                      strokeDashoffset={`-${(easyShareOfSolved / 100) * 301.6}`}
                      strokeLinecap="round"
                      className="stroke-amber-500 transition-all duration-700"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="48"
                      fill="none"
                      strokeWidth="10"
                      strokeDasharray={`${(hardShareOfSolved / 100) * 301.6} 301.6`}
                      strokeDashoffset={`-${((easyShareOfSolved + mediumShareOfSolved) / 100) * 301.6}`}
                      strokeLinecap="round"
                      className="stroke-violet-500 transition-all duration-700"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="font-display text-3xl font-bold text-slate-950 dark:text-white tabular-nums leading-none">
                      {data.totalSolved}
                    </span>
                    <span className="text-[11px] font-mono text-[#525767] dark:text-[#949bb0] mt-1">
                      Solved
                    </span>
                  </div>
                </div>
              </div>

              {/* 3 Difficulty Progress Bars */}
              <div className="sm:col-span-7 space-y-4">
                <div>
                  <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                    <span className="font-semibold text-blue-600 dark:text-blue-400">
                      Easy
                    </span>
                    <span className="tabular-nums text-[#111318] dark:text-slate-200 font-semibold">
                      {data.easySolved}{" "}
                      <span className="text-[#525767] dark:text-[#949bb0] font-normal">
                        / {data.totalEasy} ({easyShareOfSolved}%)
                      </span>
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-blue-500 transition-all duration-500"
                      style={{ width: `${Math.max(easyShareOfSolved, 4)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                    <span className="font-semibold text-amber-600 dark:text-amber-400">
                      Medium
                    </span>
                    <span className="tabular-nums text-[#111318] dark:text-slate-200 font-semibold">
                      {data.mediumSolved}{" "}
                      <span className="text-[#525767] dark:text-[#949bb0] font-normal">
                        / {data.totalMedium} ({mediumShareOfSolved}%)
                      </span>
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-amber-500 transition-all duration-500"
                      style={{ width: `${Math.max(mediumShareOfSolved, 4)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                    <span className="font-semibold text-violet-600 dark:text-violet-400">
                      Hard
                    </span>
                    <span className="tabular-nums text-[#111318] dark:text-slate-200 font-semibold">
                      {data.hardSolved}{" "}
                      <span className="text-[#525767] dark:text-[#949bb0] font-normal">
                        / {data.totalHard} ({hardShareOfSolved}%)
                      </span>
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-violet-500 transition-all duration-500"
                      style={{ width: `${Math.max(hardShareOfSolved, 4)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Language Breakdown */}
          <div className="pt-5 border-t border-slate-200/80 dark:border-slate-800/80">
            <div className="flex items-center justify-between text-xs font-mono text-[#525767] dark:text-[#949bb0] mb-3">
              <span className="inline-flex items-center gap-1.5 text-[#111318] dark:text-slate-300 font-semibold">
                <Code className="w-3.5 h-3.5 text-blue-500" aria-hidden="true" />
                <span>Problems Solved by Language</span>
              </span>
              <span className="tabular-nums">{data.languages.length} Languages</span>
            </div>

            <div className="space-y-2.5">
              {data.languages.map((lang) => {
                const widthPercent = Math.round(
                  (lang.problemsSolved / maxLangSolved) * 100
                );
                return (
                  <div key={lang.languageName} className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {lang.languageName}
                      </span>
                      <span className="tabular-nums text-[#525767] dark:text-[#949bb0]">
                        {lang.problemsSolved} solved
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-linear-to-r from-blue-500 to-violet-500"
                        style={{ width: `${Math.max(widthPercent, 6)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </article>

        {/* Right Card (6 cols): Submission Activity Chart & Recent Accepted Solutions */}
        <article
          data-gsap-reveal
          className="lg:col-span-6 rounded-xl surface-gradient-border bg-white dark:bg-[#12141c] p-6 sm:p-8 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between text-xs font-mono text-[#525767] dark:text-[#949bb0] pb-4 mb-6 border-b border-slate-200/80 dark:border-slate-800/80">
              <span className="inline-flex items-center gap-1.5 mono-kicker text-amber-600 dark:text-amber-400">
                <Activity className="w-3.5 h-3.5" aria-hidden="true" />
                <span>02 / Submission Activity & Cadence</span>
              </span>
              <span className="tabular-nums">
                {data.totalSubmissions} Submissions · {data.activeDays} Active Days
              </span>
            </div>

            {/* Monthly Submission Activity Bar Chart */}
            {monthlyActivity.length > 0 && (
              <div className="mb-7">
                <div className="text-xs font-mono text-[#525767] dark:text-[#949bb0] mb-3">
                  Monthly Submission Distribution (Verified Calendar)
                </div>
                <div className="grid grid-cols-6 gap-1.5 sm:gap-3 items-end h-32 pt-4 px-2 sm:px-3 pb-2 rounded-lg bg-[#f6f5f1]/70 dark:bg-[#0a0b10] border border-slate-200/70 dark:border-slate-800/70 overflow-hidden">
                  {monthlyActivity.map((item) => {
                    const heightPct = Math.max(
                      Math.round((item.count / maxMonthlyCount) * 100),
                      12
                    );
                    return (
                      <div
                        key={item.label}
                        className="flex flex-col items-center justify-end h-full gap-1.5 min-w-0"
                      >
                        <span className="text-[10px] sm:text-[11px] font-mono font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                          {item.count}
                        </span>
                        <div className="w-full max-w-[34px] bg-slate-200/70 dark:bg-slate-800/60 rounded-t-sm h-full flex items-end overflow-hidden">
                          <div
                            className="w-full rounded-t-sm bg-linear-to-t from-blue-600 via-blue-500 to-amber-400 transition-all duration-500"
                            style={{ height: `${heightPct}%` }}
                            title={`${item.label}: ${item.count} submissions across ${item.days} active days`}
                          />
                        </div>
                        <span className="text-[9px] sm:text-[10px] font-mono text-[#525767] dark:text-[#949bb0] truncate max-w-full">
                          {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Recent Accepted Submissions Feed */}
          <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80">
            <div className="flex items-center justify-between text-xs font-mono text-[#525767] dark:text-[#949bb0] mb-3">
              <span className="text-[#111318] dark:text-slate-300 font-semibold">
                Recent Accepted Solutions (AC)
              </span>
              <a
                href={data.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[36px] text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
              >
                <span>View All on LeetCode</span>
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>

            <div className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
              {data.recentSubmissions.slice(0, 5).map((sub, idx) => (
                <div
                  key={sub.id}
                  className="py-2 first:pt-0 last:pb-0 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" aria-hidden="true" />
                    <span className="font-mono text-[#525767] dark:text-[#949bb0] tabular-nums">
                      0{idx + 1}
                    </span>
                    <a
                      href={`https://leetcode.com/problems/${sub.titleSlug}/`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[36px] inline-flex items-center font-semibold text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 truncate transition-colors"
                    >
                      {sub.title}
                    </a>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#525767] dark:text-[#949bb0] shrink-0" aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>
        </article>
      </div>

      {/* Row 2: Verified Algorithmic Topic Breakdown from LeetCode Tag Counts */}
      <article
        data-gsap-reveal
        className="rounded-xl surface-gradient-border bg-white dark:bg-[#12141c] p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-6 border-b border-slate-200/80 dark:border-slate-800/80">
          <div className="flex items-center gap-2 text-xs font-mono">
            <Layers className="w-4 h-4 text-violet-500" aria-hidden="true" />
            <span className="mono-kicker text-violet-600 dark:text-violet-400">
              03 / Verified DSA Topic Mastery (@{data.username})
            </span>
          </div>
          <span className="text-xs font-mono text-[#525767] dark:text-[#949bb0] tabular-nums">
            {data.topTopics.length} Active Algorithmic Domains
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.topTopics.slice(0, 12).map((topic, index) => (
            <div
              key={topic.tagName}
              className="p-3.5 rounded-lg border border-slate-200/70 dark:border-slate-800/70 bg-[#f6f5f1]/60 dark:bg-[#0a0b10]/70 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="text-[10px] font-mono text-[#525767] dark:text-[#949bb0]">
                  {String(index + 1).padStart(2, "0")} · {topic.tier}
                </div>
                <div className="text-xs sm:text-sm font-bold font-display text-slate-900 dark:text-white truncate mt-0.5">
                  {topic.tagName}
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className="font-mono text-sm font-bold text-blue-600 dark:text-blue-400 tabular-nums">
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
    </div>
  );
};
