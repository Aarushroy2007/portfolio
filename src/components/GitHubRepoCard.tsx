import React from "react";
import {
  ArrowUpRight,
  Github,
  Star,
  GitFork,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Cpu,
  Clock,
  Archive,
  Globe,
} from "lucide-react";
import { GitHubRepository, ProjectCategoryType } from "../types/github";

interface GitHubRepoCardProps {
  repo: GitHubRepository;
  isFeatured?: boolean;
  onToggleFeatured?: (fullName: string) => void;
  variant?: "archive" | "featured";
}

export function formatShortDate(isoString: string | null | undefined): string {
  if (!isoString) return "Unknown date";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "Unknown date";
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function renderStatusLabel(category: ProjectCategoryType) {
  switch (category) {
    case "LIVE":
      return (
        <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
          <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
          <span>LIVE</span>
        </span>
      );
    case "WORKING":
      return (
        <span className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 font-semibold">
          <Cpu className="w-3 h-3" aria-hidden="true" />
          <span>WORKING</span>
        </span>
      );
    case "IN DEVELOPMENT":
      return (
        <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 font-semibold">
          <Clock className="w-3 h-3" aria-hidden="true" />
          <span>IN DEVELOPMENT</span>
        </span>
      );
    case "ARCHIVED":
      return (
        <span className="inline-flex items-center gap-1 text-[#525767] dark:text-[#949bb0] font-semibold">
          <Archive className="w-3 h-3" aria-hidden="true" />
          <span>ARCHIVED</span>
        </span>
      );
  }
}

export const GitHubRepoCard: React.FC<GitHubRepoCardProps> = ({
  repo,
  isFeatured = false,
  onToggleFeatured,
  variant = "archive",
}) => {
  const updatedFormatted = formatShortDate(repo.updated_at);
  const createdFormatted = formatShortDate(repo.created_at);
  const isLive = repo.category === "LIVE" && Boolean(repo.verifiedLiveUrl);
  const descriptionText =
    repo.curatedSummary ||
    repo.description ||
    `Public software repository hosted under @${repo.owner.login} (${repo.full_name}).`;

  return (
    <article
      className={`group rounded-lg bg-white dark:bg-[#12141c] p-6 flex flex-col justify-between transition-all duration-200 ${
        variant === "featured"
          ? "border border-blue-500/40 dark:border-blue-500/40 hover:border-blue-500"
          : "surface-gradient-border"
      }`}
    >
      <div>
        {/* Top Attribution & Verified Status Line */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#525767] dark:text-[#949bb0] pb-3 mb-4 border-b border-slate-200/80 dark:border-slate-800/80">
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            <a
              href={repo.sourceProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 font-semibold hover:underline truncate"
              title={`Source GitHub Profile: @${repo.sourceProfile}`}
            >
              @{repo.owner.login}
            </a>
            <span aria-hidden="true">·</span>
            {renderStatusLabel(repo.category)}
            {repo.fork && (
              <>
                <span aria-hidden="true">·</span>
                <span>Fork</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <span className="inline-flex items-center gap-1 tabular-nums" title="GitHub Stars">
              <Star className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
              <span>{repo.stargazers_count}</span>
            </span>
            {repo.forks_count > 0 && (
              <span className="inline-flex items-center gap-1 tabular-nums" title="Forks">
                <GitFork className="w-3.5 h-3.5 text-[#525767] dark:text-[#949bb0]" aria-hidden="true" />
                <span>{repo.forks_count}</span>
              </span>
            )}
            {onToggleFeatured && (
              <button
                type="button"
                onClick={() => onToggleFeatured(repo.full_name)}
                title={
                  isFeatured
                    ? "Remove from Featured Projects Showcase"
                    : "Pin to Featured Projects Showcase"
                }
                aria-label={
                  isFeatured
                    ? `Remove ${repo.full_name} from featured projects`
                    : `Pin ${repo.full_name} to featured projects`
                }
                className="w-11 h-11 -my-2 -mr-2 inline-flex items-center justify-center rounded-lg text-[#525767] dark:text-[#949bb0] hover:text-blue-500 transition-colors cursor-pointer"
              >
                {isFeatured ? (
                  <BookmarkCheck className="w-4 h-4 text-blue-500" aria-hidden="true" />
                ) : (
                  <Bookmark className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        </div>

        {/* Repository Title & Full Name */}
        <div className="mb-3">
          <h3 className="text-lg font-bold font-display tracking-tight text-slate-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors break-words">
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {repo.displayTitle || repo.name}
            </a>
          </h3>
          <div className="text-[11px] font-mono text-[#525767] dark:text-[#949bb0] mt-0.5 truncate">
            {repo.full_name}
          </div>
        </div>

        {/* Repository Description */}
        <p className="text-sm leading-relaxed mb-5 text-[#525767] dark:text-[#949bb0]">
          {descriptionText}
        </p>
      </div>

      {/* Bottom Stack: Technologies, Dates & Verified Action Links */}
      <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 space-y-3">
        {/* Technologies */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-[#525767] dark:text-[#949bb0]">
          {repo.technologies && repo.technologies.length > 0 ? (
            repo.technologies.slice(0, 5).map((tech, idx) => (
              <React.Fragment key={tech}>
                <span className={idx === 0 ? "font-semibold text-slate-900 dark:text-slate-200" : ""}>
                  {tech}
                </span>
                {idx < Math.min(repo.technologies.length, 5) - 1 && (
                  <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))
          ) : (
            <span className="font-semibold text-slate-900 dark:text-slate-200">
              {repo.language || "Repository"}
            </span>
          )}
        </div>

        {/* Timestamps */}
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#525767] dark:text-[#949bb0] tabular-nums">
          <span>Updated {updatedFormatted}</span>
          <span aria-hidden="true">·</span>
          <span>Created {createdFormatted}</span>
        </div>

        {/* Action Links (>= 44px touch targets) */}
        <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-semibold text-[#111318] dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
          >
            <Github className="w-3.5 h-3.5" aria-hidden="true" />
            <span>View Repository</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          {isLive && repo.verifiedLiveUrl && (
            <a
              href={repo.verifiedLiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-500 transition-colors whitespace-nowrap shrink-0"
            >
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Live Demo</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
