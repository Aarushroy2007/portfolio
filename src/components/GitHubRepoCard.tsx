import React from "react";
import { Link } from "react-router-dom";
import {
  Star,
  GitFork,
  ArrowUpRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Cpu,
  Clock,
  Terminal,
  Archive,
  Globe,
} from "lucide-react";
import { GitHubRepository, ProjectCategoryType } from "../types/github";
import { getProjectSlug } from "../data/featuredProjects";
import { useCursorTarget } from "./CursorFloatingTarget";

interface GitHubRepoCardProps {
  repo: GitHubRepository;
  isFeatured: boolean;
  onToggleFeatured: (fullName: string) => void;
  variant?: "featured" | "archive";
}

export function formatShortDate(isoDate: string): string {
  if (!isoDate) return "Recent";
  try {
    const date = new Date(isoDate);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "Recent";
  }
}

function renderCategoryStatus(category: ProjectCategoryType) {
  switch (category) {
    case "LIVE":
      return (
        <span className="inline-flex items-center gap-1 text-accent-text font-semibold">
          <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
          <span>LIVE</span>
        </span>
      );
    case "WORKING":
      return (
        <span className="inline-flex items-center gap-1 text-ink font-semibold">
          <Cpu className="w-3 h-3 text-accent-text" aria-hidden="true" />
          <span>WORKING</span>
        </span>
      );
    case "IN DEVELOPMENT":
      return (
        <span className="inline-flex items-center gap-1 text-ember font-semibold">
          <Clock className="w-3 h-3" aria-hidden="true" />
          <span>IN DEV</span>
        </span>
      );
    case "EXPERIMENTAL":
      return (
        <span className="inline-flex items-center gap-1 text-muted font-semibold">
          <Terminal className="w-3 h-3" aria-hidden="true" />
          <span>EXPERIMENTAL</span>
        </span>
      );
    case "ARCHIVED":
      return (
        <span className="inline-flex items-center gap-1 text-muted font-semibold">
          <Archive className="w-3 h-3" aria-hidden="true" />
          <span>ARCHIVED</span>
        </span>
      );
  }
}

export const GitHubRepoCard: React.FC<GitHubRepoCardProps> = ({
  repo,
  isFeatured,
  onToggleFeatured,
}) => {
  const isLive = repo.category === "LIVE" && Boolean(repo.verifiedLiveUrl);
  const summaryText =
    repo.curatedSummary ||
    repo.description ||
    `Public software repository published under @${repo.owner.login} (${repo.full_name}).`;

  const cursorTargetProps = useCursorTarget(
    repo.verifiedLiveUrl ? "Open live site" : "View on GitHub"
  );
  const slug = getProjectSlug(repo);

  const handleCardSurfaceClick = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement | null;
    if (target && target.closest('[data-cursor="none"], a, button')) {
      return;
    }
    window.open(repo.html_url, "_blank", "noopener,noreferrer");
  };

  return (
    <article
      {...cursorTargetProps}
      onClick={handleCardSurfaceClick}
      className="group relative h-full min-w-0 card-interactive p-6 flex flex-col justify-between"
    >
      <div>
        {/* Top Metadata Row: Unboxed Status · Source Account · Stars & Pin */}
        <div className="flex items-center justify-between gap-2 pb-3.5 mb-4 border-b border-hairline text-xs font-mono text-muted">
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            {renderCategoryStatus(repo.category)}
            <span aria-hidden="true">·</span>
            <a
              href={repo.sourceProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="none"
              onClick={(e) => e.stopPropagation()}
              className="text-ink hover:text-accent-text truncate hover:underline"
              title={`Source GitHub account: @${repo.owner.login}`}
            >
              @{repo.owner.login}
            </a>
            {repo.fork && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-ember">FORK</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {repo.stargazers_count > 0 && (
              <span
                className="inline-flex items-center gap-1 tabular-nums text-ink"
                title="GitHub Stars"
              >
                <Star className="w-3.5 h-3.5 text-ember" aria-hidden="true" />
                <span>{repo.stargazers_count}</span>
              </span>
            )}

            {repo.forks_count > 0 && (
              <span
                className="inline-flex items-center gap-1 tabular-nums"
                title="Forks"
              >
                <GitFork className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{repo.forks_count}</span>
              </span>
            )}

            <button
              type="button"
              data-cursor="none"
              onClick={(e) => {
                e.stopPropagation();
                onToggleFeatured(repo.full_name);
              }}
              title={
                isFeatured
                  ? "Remove from Featured Showcase"
                  : "Pin to Featured Showcase"
              }
              aria-label={
                isFeatured
                  ? `Remove ${repo.full_name} from featured projects`
                  : `Pin ${repo.full_name} to featured projects`
              }
              className={`w-10 h-10 -my-2 -mr-2 inline-flex items-center justify-center rounded-xs transition-colors cursor-pointer ${
                isFeatured
                  ? "text-accent-text hover:text-ink"
                  : "text-muted hover:text-ink"
              }`}
            >
              {isFeatured ? (
                <BookmarkCheck className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Bookmark className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Repository Title & Full Name */}
        <div className="mb-2.5">
          <h3 className="text-2xl font-display tracking-tight text-ink group-hover:text-accent-text transition-colors leading-tight">
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5"
            >
              <span>{repo.displayTitle || repo.name}</span>
            </a>
          </h3>
          <div className="text-[11px] font-mono text-muted truncate mt-0.5">
            {repo.full_name}
          </div>
        </div>

        {/* Concise Repository Description */}
        <p className="text-sm text-muted leading-relaxed mb-5 line-clamp-3">
          {summaryText}
        </p>
      </div>

      {/* Footer: Unboxed Language & Technologies + Action Links */}
      <div className="pt-4 border-t border-hairline space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-muted">
          <span className="text-ink font-semibold truncate">
            {repo.technologies.slice(0, 3).join(" · ") ||
              repo.language ||
              "Repository"}
          </span>
          <span className="tabular-nums shrink-0">
            {formatShortDate(repo.updated_at)}
          </span>
        </div>

        {/* Action Links */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs font-mono uppercase tracking-[0.08em]">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="none"
              onClick={(e) => e.stopPropagation()}
              className="min-h-[44px] inline-flex items-center gap-1 font-semibold text-ink hover:text-accent-text transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <Link
              to={`/projects/${slug}`}
              data-cursor="none"
              onClick={(e) => e.stopPropagation()}
              className="min-h-[44px] inline-flex items-center gap-1 font-semibold text-muted hover:text-ink transition-colors"
            >
              <span>Details</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {isLive && repo.verifiedLiveUrl && (
            <a
              href={repo.verifiedLiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="none"
              onClick={(e) => e.stopPropagation()}
              className="min-h-[44px] inline-flex items-center gap-1 font-semibold text-accent-text hover:underline"
            >
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Live</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
