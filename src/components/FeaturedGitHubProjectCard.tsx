import React, { useState, useRef } from "react";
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
} from "lucide-react";
import { GitHubRepository, ProjectCategoryType } from "../types/github";
import { formatShortDate } from "./GitHubRepoCard";

interface FeaturedGitHubProjectCardProps {
  repo: GitHubRepository;
  index: number;
  featuredLayout?: boolean;
  horizontalCard?: boolean;
  isPinned: boolean;
  onTogglePin: (fullName: string) => void;
  onInspect: (repo: GitHubRepository) => void;
}

function renderStatusText(category: ProjectCategoryType) {
  switch (category) {
    case "LIVE":
      return (
        <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>LIVE</span>
        </span>
      );
    case "WORKING":
      return (
        <span className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 font-semibold">
          <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
          <span>WORKING</span>
        </span>
      );
    case "IN DEVELOPMENT":
      return (
        <span className="inline-flex items-center gap-1.5 text-amber-600 dark:text-amber-400 font-semibold">
          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
          <span>IN DEVELOPMENT</span>
        </span>
      );
    case "ARCHIVED":
      return (
        <span className="inline-flex items-center gap-1.5 text-[#525767] dark:text-[#949bb0] font-semibold">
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

export const FeaturedGitHubProjectCard: React.FC<FeaturedGitHubProjectCardProps> = ({
  repo,
  index,
  featuredLayout = false,
  horizontalCard = false,
  isPinned,
  onTogglePin,
  onInspect,
}) => {
  const [imageError, setImageError] = useState(false);
  const cardRef = useRef<HTMLElement>(null);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});

  const isLive = repo.category === "LIVE" && Boolean(repo.verifiedLiveUrl);
  const displayIndex = String(index + 1).padStart(2, "0");
  const descriptionText =
    repo.curatedSummary ||
    repo.description ||
    `Public software repository published under @${repo.owner.login} (${repo.full_name}).`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (
      !cardRef.current ||
      window.innerWidth < 1024 ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTiltStyle({
      transform: `perspective(1000px) rotateX(${(-y * 2).toFixed(2)}deg) rotateY(${(x * 2).toFixed(2)}deg)`,
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({});
  };

  const layoutClasses = horizontalCard
    ? "w-full lg:w-[500px] xl:w-[540px] shrink-0 h-full"
    : featuredLayout
      ? "lg:col-span-12 lg:grid lg:grid-cols-12"
      : "lg:col-span-6";

  return (
    <article
      ref={cardRef}
      data-gsap-reveal={!horizontalCard ? true : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={tiltStyle}
      className={`group relative rounded-xl surface-gradient-border bg-white dark:bg-[#12141c] overflow-hidden transition-colors duration-200 flex flex-col ${layoutClasses}`}
    >
      {/* Subtle Ambient Corner Lighting (Desktop only) */}
      <div
        aria-hidden="true"
        className={`hidden lg:block pointer-events-none absolute -top-24 -right-24 w-56 h-56 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
          isLive
            ? "bg-blue-500/15 dark:bg-blue-500/20"
            : "bg-violet-500/15 dark:bg-violet-500/20"
        }`}
      />

      {/* Preview Visual Slot */}
      <div
        onClick={() => onInspect(repo)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onInspect(repo);
          }
        }}
        aria-label={`Inspect ${repo.displayTitle} details`}
        className={`relative overflow-hidden bg-[#0a0b10] cursor-pointer border-b lg:border-b-0 ${
          featuredLayout && !horizontalCard
            ? "lg:col-span-7 lg:border-r border-slate-200/80 dark:border-slate-800/80 aspect-16/10 lg:aspect-auto lg:h-full min-h-[260px]"
            : "aspect-16/10 border-b border-slate-200/80 dark:border-slate-800/80 min-h-[210px]"
        }`}
      >
        {!imageError && repo.previewImage ? (
          <img
            src={resolveAssetUrl(repo.previewImage)}
            alt={`${repo.displayTitle} architectural preview`}
            width={800}
            height={500}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          /* Authentic Architectural Blueprint Canvas */
          <div className="w-full h-full p-6 sm:p-7 flex flex-col justify-between bg-linear-to-br from-[#0a0c16] via-[#0e1424] to-[#11192e] text-slate-200 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-architectural-grid opacity-40"
            />

            {/* Top Browser / Terminal Frame Header */}
            <div className="relative flex items-center justify-between gap-3 pb-3.5 border-b border-slate-800/80 text-xs font-mono">
              <div className="flex items-center gap-2 text-slate-300 truncate">
                {isLive ? (
                  <Globe className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                ) : (
                  <Terminal className="w-3.5 h-3.5 text-blue-400 shrink-0" aria-hidden="true" />
                )}
                <span className="truncate">
                  {isLive ? getHostname(repo.verifiedLiveUrl) : repo.full_name}
                </span>
              </div>
              <span className="text-[11px] text-blue-400 shrink-0 tabular-nums">
                @{repo.owner.login}
              </span>
            </div>

            {/* Center Architectural Title & Live Endpoint Preview */}
            <div className="relative my-auto py-4 space-y-2">
              <div className="mono-kicker text-blue-400">
                {repo.full_name}
              </div>
              <div className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug">
                {repo.displayTitle}
              </div>
              {isLive && repo.verifiedLiveUrl && (
                <div className="text-xs font-mono text-emerald-400/90 truncate">
                  Verified Endpoint · {repo.verifiedLiveUrl}
                </div>
              )}
            </div>

            {/* Bottom Blueprint Stack Summary */}
            <div className="relative pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span className="truncate">
                {repo.technologies.slice(0, 4).join(" · ") || "Software Repository"}
              </span>
              <span className="inline-flex items-center gap-1 text-slate-200 shrink-0 group-hover:translate-x-0.5 transition-transform">
                <span>Inspect</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>
          </div>
        )}

        {/* Scrim overlay when image is used */}
        {!imageError && repo.previewImage && (
          <>
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/25 to-transparent opacity-75 group-hover:opacity-55 transition-opacity duration-200" />
            <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs font-mono text-slate-200">
              <span>{repo.full_name}</span>
              <span className="inline-flex items-center gap-1 text-white">
                Inspect Build <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>
          </>
        )}
      </div>

      {/* Content Column */}
      <div
        className={`p-6 sm:p-7 flex flex-col justify-between relative ${
          featuredLayout && !horizontalCard ? "lg:col-span-5" : "flex-1"
        }`}
      >
        <div>
          {/* Unboxed Status, Index & Source Profile Attribution */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#525767] dark:text-[#949bb0] pb-3 mb-4 border-b border-slate-200/80 dark:border-slate-800/80">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mono-kicker text-blue-600 dark:text-blue-400 tabular-nums">
                {displayIndex}
              </span>
              <span aria-hidden="true">/</span>
              {renderStatusText(repo.category)}
              <span aria-hidden="true">·</span>
              <a
                href={repo.sourceProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#111318] dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium"
              >
                @{repo.owner.login}
              </a>
            </div>

            <button
              type="button"
              onClick={() => onTogglePin(repo.full_name)}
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
              className="w-11 h-11 -my-2 -mr-2 inline-flex items-center justify-center rounded-lg text-[#525767] dark:text-[#949bb0] hover:text-blue-500 transition-colors cursor-pointer"
            >
              {isPinned ? (
                <BookmarkCheck className="w-4 h-4 text-blue-500" aria-hidden="true" />
              ) : (
                <Bookmark className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Project Title */}
          <h3 className="text-xl sm:text-2xl font-bold font-display tracking-tight text-slate-950 dark:text-white mb-2.5 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            <button
              type="button"
              onClick={() => onInspect(repo)}
              className="text-left cursor-pointer"
            >
              {repo.displayTitle}
            </button>
          </h3>

          {/* Project Description */}
          <p className="text-sm text-[#525767] dark:text-[#949bb0] leading-relaxed mb-6 line-clamp-3">
            {descriptionText}
          </p>
        </div>

        {/* Footer: Technologies & Prominent Action Links */}
        <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 space-y-4">
          {/* Clean Unboxed Technology List */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-[#525767] dark:text-[#949bb0]">
            {repo.technologies.length > 0 ? (
              repo.technologies.map((tech, idx) => (
                <React.Fragment key={tech}>
                  <span className="text-[#111318] dark:text-slate-300">{tech}</span>
                  {idx < repo.technologies.length - 1 && (
                    <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))
            ) : (
              <span>Public Repository</span>
            )}
          </div>

          {/* Action Buttons (>= 44px touch targets) */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2.5">
              {isLive && repo.verifiedLiveUrl && (
                <a
                  href={repo.verifiedLiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0 shadow-xs"
                >
                  <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Live Demo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}

              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 bg-[#f6f5f1] dark:bg-[#0a0b10] text-[#111318] dark:text-[#f3f4f8] hover:border-blue-500 transition-colors whitespace-nowrap shrink-0"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>GitHub Repo</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <span className="text-[11px] font-mono text-[#525767] dark:text-[#949bb0] tabular-nums">
              Updated {formatShortDate(repo.updated_at)}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};
