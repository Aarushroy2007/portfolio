import React, { useState, useRef, useEffect } from "react";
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
import { getProjectSlug } from "../data/featuredProjects";
import { formatShortDate } from "./GitHubRepoCard";
import { useCursorTarget } from "./CursorFloatingTarget";

interface FeaturedGitHubProjectCardProps {
  repo: GitHubRepository;
  index: number;
  isPinned: boolean;
  onTogglePin: (fullName: string) => void;
  onInspect?: (repo: GitHubRepository) => void;
}

function renderStatusText(category: ProjectCategoryType) {
  switch (category) {
    case "LIVE":
      return (
        <span className="inline-flex items-center gap-1.5 text-accent-text font-semibold">
          <span
            aria-hidden="true"
            className="inline-block w-1.5 h-1.5 rounded-full bg-ember"
          />
          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>VERIFIED LIVE</span>
        </span>
      );
    case "WORKING":
      return (
        <span className="inline-flex items-center gap-1.5 text-ink font-semibold">
          <Cpu className="w-3.5 h-3.5 text-accent-text" aria-hidden="true" />
          <span>WORKING · REPO</span>
        </span>
      );
    case "IN DEVELOPMENT":
      return (
        <span className="inline-flex items-center gap-1.5 text-ember font-semibold">
          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
          <span>IN DEVELOPMENT</span>
        </span>
      );
    case "EXPERIMENTAL":
      return (
        <span className="inline-flex items-center gap-1.5 text-muted font-semibold">
          <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
          <span>EXPERIMENTAL</span>
        </span>
      );
    case "ARCHIVED":
      return (
        <span className="inline-flex items-center gap-1.5 text-muted font-semibold">
          <Archive className="w-3.5 h-3.5" aria-hidden="true" />
          <span>ARCHIVED</span>
        </span>
      );
  }
}

function getHostname(url: string | null): string {
  if (!url) return "";
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

export function resolveAssetUrl(assetPath?: string): string | undefined {
  if (!assetPath) return undefined;
  if (/^(https?:)?\/\//i.test(assetPath) || assetPath.startsWith("data:")) {
    return assetPath;
  }
  const base = import.meta.env.BASE_URL || "/";
  if (assetPath.startsWith("/") && base !== "/" && !assetPath.startsWith(base)) {
    return `${base.replace(/\/$/, "")}${assetPath}`;
  }
  return assetPath;
}

function formatProjectCursorLabel(displayTitle: string): string {
  if (!displayTitle) return "VIEW PROJECT";
  const primary = displayTitle.split(/[—(]/)[0].trim();
  const words = primary.split(/\s+/).filter(Boolean);
  if (words.length === 0) return "VIEW PROJECT";
  const shortName = words.slice(0, 2).join(" ");
  return `OPEN ${shortName.toUpperCase()}`;
}

export const FeaturedGitHubProjectCard: React.FC<FeaturedGitHubProjectCardProps> = ({
  repo,
  index,
  isPinned,
  onTogglePin,
  onInspect,
}) => {
  const [imageError, setImageError] = useState(false);
  const cardRef = useRef<HTMLElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    setImageError(false);
  }, [repo.previewImage]);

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
  const descriptionText =
    repo.curatedSummary ||
    repo.description ||
    `Public software repository published under @${repo.owner.login} (${repo.full_name}).`;

  const cursorLabel = formatProjectCursorLabel(repo.displayTitle || repo.name);
  const cursorTargetProps = useCursorTarget(cursorLabel);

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
      {/* Preview Visual Slot — Alternates sides on desktop, always top on mobile */}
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
        aria-label={`Inspect ${repo.displayTitle} architecture and details`}
        className={`photo-frame-animated relative overflow-hidden bg-raised border-b lg:border-b-0 border-hairline aspect-16/10 lg:aspect-auto lg:h-full min-h-[250px] sm:min-h-[320px] lg:min-h-[380px] lg:col-span-7 ${
          isAlternatingReverse
            ? "lg:order-2 lg:border-l"
            : "lg:order-1 lg:border-r"
        }`}
      >
        {!imageError && repo.previewImage ? (
          <img
            src={resolveAssetUrl(repo.previewImage)}
            alt={`${repo.displayTitle} architectural preview`}
            width={960}
            height={536}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
            className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.045]"
          />
        ) : (
          /* Authentic Architectural Blueprint Canvas */
          <div className="w-full h-full p-6 sm:p-8 flex flex-col justify-between bg-canvas text-ink relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-warm-surface-gradient pointer-events-none"
            />

            {/* Top Terminal Frame Header */}
            <div className="relative flex items-center justify-between gap-3 pb-3.5 border-b border-hairline text-xs font-mono">
              <div className="flex items-center gap-2 text-ink truncate">
                {isLive ? (
                  <Globe className="w-3.5 h-3.5 text-accent-text shrink-0" aria-hidden="true" />
                ) : (
                  <Terminal className="w-3.5 h-3.5 text-accent-text shrink-0" aria-hidden="true" />
                )}
                <span className="truncate">
                  {isLive ? getHostname(repo.verifiedLiveUrl) : repo.full_name}
                </span>
              </div>
              <span className="text-[11px] text-accent-text shrink-0 tabular-nums font-semibold">
                {displayIndex} / @{repo.owner.login}
              </span>
            </div>

            {/* Center Architectural Title & Large Index Numeral */}
            <div className="relative my-auto py-6 space-y-2.5">
              <div className="font-mono text-5xl sm:text-6xl font-semibold text-muted/35 tabular-nums leading-none">
                {displayIndex}
              </div>
              <div className="mono-kicker text-xs text-accent-text">
                {repo.full_name}
              </div>
              <div className="font-display text-3xl sm:text-4xl text-ink tracking-tight leading-none">
                {repo.displayTitle}
              </div>
              {isLive && repo.verifiedLiveUrl && (
                <div className="text-xs font-mono text-accent-text truncate">
                  Verified Endpoint · {repo.verifiedLiveUrl}
                </div>
              )}
            </div>

            {/* Bottom Blueprint Stack Summary */}
            <div className="relative pt-3.5 border-t border-hairline flex items-center justify-between text-[11px] font-mono text-muted">
              <span className="truncate">
                {repo.technologies.slice(0, 4).join(" · ") || "Software Repository"}
              </span>
              <span className="inline-flex items-center gap-1 text-ink shrink-0 group-hover:translate-x-0.5 transition-transform">
                <span>INSPECT</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>
          </div>
        )}

        {/* Sharp Editorial Index Tag when image is used */}
        {!imageError && repo.previewImage && (
          <div className="absolute top-3 left-3 px-2.5 py-1 bg-canvas/90 border border-hairline text-xs font-mono uppercase tracking-[0.08em] text-ink flex items-center gap-2">
            <span className="text-accent-text font-semibold tabular-nums">
              {displayIndex}
            </span>
            <span aria-hidden="true">/</span>
            <span>{repo.full_name}</span>
          </div>
        )}
      </div>

      {/* Editorial Content Column */}
      <div
        className={`p-6 sm:p-8 lg:p-9 flex flex-col justify-between relative lg:col-span-5 min-w-0 ${
          isAlternatingReverse ? "lg:order-1" : "lg:order-2"
        }`}
      >
        <div>
          {/* Top Metadata Strip with Large Index Numeral & Status */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-muted pb-3.5 mb-5 border-b border-hairline">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-1.5 py-0.5 bg-accent text-on-accent font-semibold tabular-nums rounded-xs">
                {displayIndex}
              </span>
              {renderStatusText(repo.category)}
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
              {repo.language && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-ink font-semibold">
                    {repo.language}
                  </span>
                </>
              )}
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <span
                className="inline-flex items-center gap-1 tabular-nums text-ink"
                title="GitHub Stars"
              >
                <Star className="w-3.5 h-3.5 text-ember" aria-hidden="true" />
                <span>{repo.stargazers_count}</span>
              </span>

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
                  <BookmarkCheck className="w-4 h-4 text-accent-text" aria-hidden="true" />
                ) : (
                  <Bookmark className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Oversized Outlined Index Numeral Beside Project Title (Projects Page Signature) */}
          <div className="flex items-baseline gap-4 mb-3">
            <span
              aria-hidden="true"
              className="project-index-outlined text-5xl sm:text-6xl lg:text-7xl tabular-nums shrink-0 transition-opacity duration-200"
            >
              {displayIndex}
            </span>
            <h3 className="text-3xl sm:text-4xl font-display tracking-tight text-ink group-hover:text-accent-text transition-colors text-balance leading-none min-w-0">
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
          <p className="text-sm sm:text-base text-muted leading-relaxed mb-6">
            {descriptionText}
          </p>

          {/* Key Architectural Highlights */}
          {repo.architectureHighlights && repo.architectureHighlights.length > 0 && (
            <ul className="mb-6 space-y-1.5 text-xs text-muted border-t border-hairline pt-4">
              {repo.architectureHighlights.slice(0, 2).map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span aria-hidden="true" className="font-mono text-accent-text">
                    —
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer: Technologies & Prominent Action Links */}
        <div className="pt-4 border-t border-hairline space-y-4">
          {/* Clean Unboxed Technology List */}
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
              <span>Public Repository</span>
            )}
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
                  <Globe className="w-3.5 h-3.5 text-accent-text" aria-hidden="true" />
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
                <span>GitHub</span>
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
