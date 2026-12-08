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
import { formatShortDate } from "./GitHubRepoCard";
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

  const isLive = repo.category === "LIVE" && Boolean(repo.verifiedLiveUrl);
  const isAlternatingReverse = index % 2 === 1;
  const displayIndex = String(index + 1).padStart(2, "0");
  const domainCategory = inferProjectDomainCategory(repo);
  const descriptionText =
    repo.curatedSummary ||
    repo.description ||
    `Public software repository published under @${repo.owner.login} (${repo.full_name}).`;
  const documentedContribution =
    repo.documentedContribution || repo.caseStudy?.myContribution;

  const cursorTargetProps = useCursorTarget("VIEW PROJECT");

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
      className="group relative w-full min-w-0 card-interactive overflow-hidden flex flex-col lg:grid lg:grid-cols-12 lg:items-stretch"
    >
      {/* Preview Visual Column — Alternates sides on desktop, always top on mobile */}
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
        aria-label={`Open ${repo.displayTitle} case study`}
        className={`photo-frame-animated relative overflow-hidden bg-raised border-b lg:border-b-0 border-hairline aspect-16/10 lg:aspect-auto lg:h-full min-h-[260px] sm:min-h-[340px] lg:min-h-[420px] lg:col-span-6 xl:col-span-7 ${
          isAlternatingReverse
            ? "lg:order-2 lg:border-l"
            : "lg:order-1 lg:border-r"
        }`}
      >
        <ProjectArchitecturalPreview repo={repo} displayIndex={displayIndex} />
      </div>

      {/* Editorial Content Column */}
      <div
        className={`p-6 sm:p-8 lg:p-10 flex flex-col justify-between relative lg:col-span-6 xl:col-span-5 min-w-0 ${
          isAlternatingReverse ? "lg:order-1" : "lg:order-2"
        }`}
      >
        <div>
          {/* Top Metadata Strip (Clean unboxed typography with typographic separators) */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-muted pb-3.5 mb-5 border-b border-hairline">
            <div className="flex flex-wrap items-center gap-2">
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
                className="text-ink hover:text-accent-text font-medium hover:underline"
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
                className="w-11 h-11 -my-2 -mr-2 inline-flex items-center justify-center rounded-xs text-muted hover:text-accent-text transition-colors cursor-pointer"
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

          {/* Oversized Outlined Index Numeral Beside Project Title */}
          <div className="flex items-baseline gap-4 mb-3.5">
            <span
              aria-hidden="true"
              className="project-index-outlined text-5xl sm:text-6xl lg:text-7xl tabular-nums shrink-0 transition-opacity duration-200"
            >
              {displayIndex}
            </span>
            <h3 className="text-3xl sm:text-4xl font-display tracking-tight text-ink group-hover:text-accent-text transition-colors text-balance leading-[1.03] min-w-0">
              <Link
                to={projectDetailUrl}
                onClick={(e) => {
                  if (onInspect) {
                    e.preventDefault();
                    onInspect(repo);
                  }
                }}
                className="text-left rounded-xs"
              >
                {repo.displayTitle}
              </Link>
            </h3>
          </div>

          {/* Project Description */}
          <p className="text-sm sm:text-base text-muted leading-relaxed mb-5">
            {descriptionText}
          </p>

          {/* Documented Personal Contribution (displayed only where documented) */}
          {documentedContribution && (
            <div className="mb-5 pt-3.5 border-t border-hairline">
              <div className="mono-kicker text-[11px] text-accent-text font-semibold mb-1">
                My Contribution
              </div>
              <p className="text-xs sm:text-sm text-ink/90 leading-relaxed">
                {documentedContribution}
              </p>
            </div>
          )}

          {/* Key Architectural Highlights */}
          {repo.architectureHighlights &&
            repo.architectureHighlights.length > 0 && (
              <div className="mb-5 pt-3.5 border-t border-hairline">
                <div className="mono-kicker text-[11px] text-muted mb-2">
                  Architecture & Implementation
                </div>
                <ul className="space-y-1.5 text-xs text-muted">
                  {repo.architectureHighlights.slice(0, 3).map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="font-mono text-accent-text"
                      >
                        —
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
        </div>

        {/* Footer: Technologies & Prominent Action Links */}
        <div className="pt-4 border-t border-hairline space-y-4">
          {/* Clean Unboxed Technology List */}
          <div>
            <div className="mono-kicker text-[10px] text-muted mb-1">
              Technologies Used
            </div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-muted">
              {repo.technologies.length > 0 ? (
                repo.technologies.map((tech, idx) => (
                  <React.Fragment key={tech}>
                    <span className="text-ink">{tech}</span>
                    {idx < repo.technologies.length - 1 && (
                      <span aria-hidden="true" className="text-muted">
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))
              ) : (
                <span>{repo.language || "Public Repository"}</span>
              )}
            </div>
          </div>

          {/* Action Buttons (>= 44px touch targets, native cursor via data-cursor="none") */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                to={projectDetailUrl}
                data-cursor="none"
                onClick={(e) => {
                  e.stopPropagation();
                  if (onInspect) {
                    e.preventDefault();
                    onInspect(repo);
                  }
                }}
                className="btn-primary group/btn whitespace-nowrap shrink-0"
              >
                <span>Case Study</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>

              {isLive && repo.verifiedLiveUrl && (
                <a
                  href={repo.verifiedLiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="none"
                  onClick={(e) => e.stopPropagation()}
                  className="btn-secondary whitespace-nowrap shrink-0"
                >
                  <Globe
                    className="w-3.5 h-3.5 text-accent-text"
                    aria-hidden="true"
                  />
                  <span>Live Demo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}

              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="none"
                onClick={(e) => e.stopPropagation()}
                className="btn-secondary whitespace-nowrap shrink-0"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>GitHub Source</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <span className="text-[11px] font-mono text-muted tabular-nums">
              Updated {formatShortDate(repo.updated_at)}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};
