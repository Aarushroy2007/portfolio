import React, { useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  Github,
  Globe,
  Terminal,
  BookmarkCheck,
  Bookmark,
  CheckCircle2,
  Cpu,
  Clock,
  Archive,
  Star,
} from "lucide-react";
import { GitHubRepository, ProjectCategoryType } from "../types/github";
import {
  getProjectSlug,
  inferProjectDomainCategory,
} from "../data/featuredProjects";
import { useCursorTarget } from "./CursorFloatingTarget";
import {
  ProjectArchitecturalPreview,
  resolveAssetUrl,
} from "./ProjectArchitecturalPreview";

export { resolveAssetUrl };

interface FeaturedGitHubProjectCardProps {
  repo: GitHubRepository;
  index: number;
  isPinned: boolean;
  onTogglePin: (fullName: string) => void;
  onInspect?: (repo: GitHubRepository) => void;
}

export function renderProjectStatusBadge(
  category: ProjectCategoryType,
  deploymentVerification?: string
) {
  if (deploymentVerification === "unverified") {
    return (
      <span className="inline-flex items-center gap-1.5 text-muted font-semibold">
        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Unverified</span>
      </span>
    );
  }

  switch (category) {
    case "LIVE":
      return (
        <span className="inline-flex items-center gap-1.5 text-accent-text font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Live</span>
        </span>
      );
    case "WORKING":
      return (
        <span className="inline-flex items-center gap-1.5 text-ink font-semibold">
          <Cpu className="w-3.5 h-3.5 text-accent-text" aria-hidden="true" />
          <span>Working</span>
        </span>
      );
    case "IN DEVELOPMENT":
      return (
        <span className="inline-flex items-center gap-1.5 text-ember font-semibold">
          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
          <span>In Development</span>
        </span>
      );
    case "EXPERIMENTAL":
      return (
        <span className="inline-flex items-center gap-1.5 text-muted font-semibold">
          <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Experimental</span>
        </span>
      );
    case "ARCHIVED":
      return (
        <span className="inline-flex items-center gap-1.5 text-muted font-semibold">
          <Archive className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Archived</span>
        </span>
      );
  }
}

export const FeaturedGitHubProjectCard: React.FC<
  FeaturedGitHubProjectCardProps
> = ({ repo, index, isPinned, onTogglePin, onInspect }) => {
  const cardRef = useRef<HTMLElement>(null);
  const navigate = useNavigate();

  const projectSlug = getProjectSlug(repo);
  const projectDetailUrl = `/projects/${projectSlug}`;

  const handleOpenDetail = () => {
    if (onInspect) {
      onInspect(repo);
    } else {
      navigate(projectDetailUrl);
    }
  };

  const hasLiveSite = Boolean(repo.verifiedLiveUrl);
  const isAlternatingReverse = index % 2 === 1;
  const displayIndex = String(index + 1).padStart(2, "0");
  const domainCategory = inferProjectDomainCategory(repo);
  const descriptionText =
    repo.curatedSummary ||
    repo.description ||
    `Public software repository published under @${repo.owner.login} (${repo.full_name}).`;

  const visibleTechChips =
    repo.technologies.length > 0
      ? repo.technologies.slice(0, 5)
      : repo.language
        ? [repo.language]
        : [];

  const cursorLabel = hasLiveSite ? "Open live site" : "View on GitHub";
  const cursorTargetProps = useCursorTarget(cursorLabel);
  const displayUrl = repo.verifiedLiveUrl || repo.html_url;

  const handleCardSurfaceClick = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement | null;
    if (target && target.closest('[data-cursor="none"], a, button')) {
      return;
    }
    handleOpenDetail();
  };

  return (
    <article
      ref={cardRef}
      data-gsap-reveal
      data-project-slide={isAlternatingReverse ? "right" : "left"}
      {...cursorTargetProps}
      onClick={handleCardSurfaceClick}
      className="group relative w-full min-w-0 card-interactive overflow-hidden flex flex-col lg:grid lg:grid-cols-12 lg:items-center"
    >
      {/* Preview Visual Column — Strictly 16:9 aspect ratio, reserves no extra height */}
      <div
        onClick={handleOpenDetail}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleOpenDetail();
          }
        }}
        aria-label={`Open ${repo.displayTitle} details`}
        className={`photo-frame-animated relative w-full aspect-16/9 overflow-hidden bg-raised border-b lg:border-b-0 border-hairline focus-visible:outline-2 focus-visible:-outline-offset-2 lg:col-span-6 xl:col-span-7 ${
          isAlternatingReverse
            ? "lg:order-2 lg:border-l"
            : "lg:order-1 lg:border-r"
        }`}
      >
        <ProjectArchitecturalPreview repo={repo} displayIndex={displayIndex} />
      </div>

      {/* Editorial Content Column */}
      <div
        className={`p-6 sm:p-8 flex flex-col justify-between gap-5 relative lg:col-span-6 xl:col-span-5 min-w-0 ${
          isAlternatingReverse ? "lg:order-1" : "lg:order-2"
        }`}
      >
        <div className="space-y-3.5 min-w-0">
          {/* Top Metadata Strip (Index, Status, Category, Owner, and Star count only if > 0) */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-muted pb-3 border-b border-hairline">
            <div className="flex flex-wrap items-center gap-2 min-w-0">
              <span className="text-accent-text font-semibold tabular-nums">
                {displayIndex}
              </span>
              <span aria-hidden="true">·</span>
              {renderProjectStatusBadge(
                repo.category,
                repo.deploymentVerification
              )}
              <span aria-hidden="true">·</span>
              <span className="text-ink">{domainCategory}</span>
              <span aria-hidden="true">·</span>
              <a
                href={repo.sourceProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="none"
                onClick={(e) => e.stopPropagation()}
                className="text-ink hover:text-accent-text font-medium hover:underline rounded-xs focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                @{repo.owner.login}
              </a>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              {repo.stargazers_count > 0 && (
                <span
                  className="inline-flex items-center gap-1 tabular-nums text-ink"
                  title="GitHub Stars"
                >
                  <Star className="w-3.5 h-3.5 text-ember" aria-hidden="true" />
                  <span>{repo.stargazers_count}</span>
                </span>
              )}

              <button
                type="button"
                data-cursor="none"
                onClick={(e) => {
                  e.stopPropagation();
                  onTogglePin(repo.full_name);
                }}
                title={
                  isPinned
                    ? "Remove from Featured Showcase"
                    : "Include in Featured Showcase"
                }
                aria-label={
                  isPinned
                    ? `Remove ${repo.full_name} from featured projects`
                    : `Add ${repo.full_name} to featured projects`
                }
                className="w-9 h-9 -my-1.5 -mr-1.5 inline-flex items-center justify-center rounded-xs text-muted hover:text-accent-text transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {isPinned ? (
                  <BookmarkCheck
                    className="w-4 h-4 text-accent-text"
                    aria-hidden="true"
                  />
                ) : (
                  <Bookmark className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Project Title */}
          <h3 className="text-2xl sm:text-3xl font-display tracking-tight text-ink group-hover:text-accent-text transition-colors text-balance leading-[1.06] min-w-0">
            <Link
              to={projectDetailUrl}
              onClick={(e) => {
                if (onInspect) {
                  e.preventDefault();
                  onInspect(repo);
                }
              }}
              className="text-left rounded-xs focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              {repo.displayTitle}
            </Link>
          </h3>

          {/* Persistent Readable URL Line */}
          {displayUrl && (
            <div className="text-xs font-mono text-muted truncate">
              <a
                href={displayUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="none"
                onClick={(e) => e.stopPropagation()}
                className="hover:text-accent-text hover:underline rounded-xs focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {displayUrl.replace(/^https?:\/\//i, "").replace(/\/$/, "")}
              </a>
            </div>
          )}

          {/* Project Summary — Strictly limited to 2 lines on card (full text in detail view) */}
          <p className="text-sm sm:text-base text-muted leading-relaxed line-clamp-2">
            {descriptionText}
          </p>
        </div>

        {/* Footer: Up to 5 Tech Chips + Live Demo & GitHub Buttons */}
        <div className="pt-4 border-t border-hairline space-y-4">
          {visibleTechChips.length > 0 && (
            <ul
              aria-label="Technologies used"
              className="flex flex-wrap items-center gap-1.5"
            >
              {visibleTechChips.map((tech) => (
                <li
                  key={tech}
                  className="px-2.5 py-1 text-xs font-mono rounded-xs bg-surface border border-hairline text-ink"
                >
                  {tech}
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-wrap items-center gap-2.5">
            {hasLiveSite && repo.verifiedLiveUrl && (
              <a
                href={repo.verifiedLiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="none"
                onClick={(e) => e.stopPropagation()}
                className="btn-primary whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Live demo</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}

            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="none"
              onClick={(e) => e.stopPropagation()}
              className="btn-secondary whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <Github className="w-3.5 h-3.5" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};
