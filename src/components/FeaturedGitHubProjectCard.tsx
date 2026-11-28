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
  isPinned: boolean;
  onTogglePin: (fullName: string) => void;
  onInspect: (repo: GitHubRepository) => void;
}

function renderStatusText(category: ProjectCategoryType) {
  switch (category) {
    case "LIVE":
      return (
        <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>LIVE</span>
        </span>
      );
    case "WORKING":
      return (
        <span className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 font-semibold">
          <Cpu className="w-3.5 h-3.5" />
          <span>WORKING</span>
        </span>
      );
    case "IN DEVELOPMENT":
      return (
        <span className="inline-flex items-center gap-1.5 text-amber-600 dark:text-amber-400 font-semibold">
          <Clock className="w-3.5 h-3.5" />
          <span>IN DEVELOPMENT</span>
        </span>
      );
    case "ARCHIVED":
      return (
        <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400 font-semibold">
          <Archive className="w-3.5 h-3.5" />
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

export const FeaturedGitHubProjectCard: React.FC<FeaturedGitHubProjectCardProps> = ({
  repo,
  index,
  featuredLayout = false,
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
    if (!cardRef.current || window.innerWidth < 1024) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTiltStyle({
      transform: `perspective(1000px) rotateX(${(-y * 2.5).toFixed(2)}deg) rotateY(${(x * 2.5).toFixed(2)}deg)`,
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg)",
    });
  };

  return (
    <article
      ref={cardRef}
      data-gsap-reveal
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={tiltStyle}
      className={`group relative rounded-2xl border bg-white dark:bg-[#0B0F1A] overflow-hidden transition-all duration-200 flex flex-col ${
        isLive
          ? "border-slate-200/90 dark:border-slate-800/90 hover:border-blue-500/70 dark:hover:border-blue-500/70"
          : "border-slate-200/80 dark:border-slate-800/80 hover:border-violet-500/60 dark:hover:border-violet-500/60"
      } ${featuredLayout ? "lg:col-span-12 lg:grid lg:grid-cols-12" : "lg:col-span-6"}`}
    >
      {/* Subtle Ambient Corner Lighting */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-24 -right-24 w-56 h-56 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
          isLive
            ? "bg-blue-500/15 dark:bg-blue-500/20"
            : "bg-violet-500/15 dark:bg-violet-500/20"
        }`}
      />

      {/* Preview Visual Slot (Authentic Local Image or Architectural Live Preview Frame) */}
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
        className={`relative overflow-hidden bg-[#070A12] cursor-pointer border-b lg:border-b-0 ${
          featuredLayout
            ? "lg:col-span-7 lg:border-r border-slate-200/80 dark:border-slate-800/80 aspect-16/10 lg:aspect-auto lg:h-full min-h-[260px]"
            : "aspect-16/10 border-b border-slate-200/80 dark:border-slate-800/80 min-h-[220px]"
        }`}
      >
        {!imageError && repo.previewImage ? (
          <img
            src={repo.previewImage}
            alt={`${repo.displayTitle} preview`}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          /* Authentic Architectural Blueprint Canvas (No Fabricated Screenshots) */
          <div className="w-full h-full p-6 sm:p-7 flex flex-col justify-between bg-linear-to-br from-[#080D1A] via-[#0B1325] to-[#0E172E] text-slate-200 relative overflow-hidden">
            {/* Blueprint Grid Mesh */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-architectural-grid opacity-40"
            />
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -bottom-16 -right-16 w-52 h-52 rounded-full blur-3xl ${
                isLive ? "bg-blue-500/20" : "bg-violet-500/20"
              }`}
            />

            {/* Top Browser / Terminal Frame Header */}
            <div className="relative flex items-center justify-between gap-3 pb-3.5 border-b border-slate-800/80 text-xs font-mono">
              <div className="flex items-center gap-2 text-slate-300 truncate">
                {isLive ? (
                  <Globe className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                ) : (
                  <Terminal className="w-3.5 h-3.5 text-blue-400 shrink-0" />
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
            <div className="relative my-auto py-4 space-y-2.5">
              <div className="text-[11px] font-mono tracking-wider text-blue-400">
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
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        )}

        {/* Scrim overlay when image is used */}
        {!imageError && repo.previewImage && (
          <>
            <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/25 to-transparent opacity-70 group-hover:opacity-50 transition-opacity duration-200" />
            <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs font-mono text-slate-200">
              <span>{repo.full_name}</span>
              <span className="inline-flex items-center gap-1 text-white">
                Inspect Build <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </>
        )}
      </div>

      {/* Content Column */}
      <div
        className={`p-6 sm:p-8 flex flex-col justify-between relative ${
          featuredLayout ? "lg:col-span-5" : "flex-1"
        }`}
      >
        <div>
          {/* Unboxed Status, Index & Source Profile Attribution (Zero-Pill Discipline) */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 pb-3.5 mb-4 border-b border-slate-200/80 dark:border-slate-800/80">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-blue-600 dark:text-blue-400 font-semibold tabular-nums">
                {displayIndex}
              </span>
              <span aria-hidden="true">·</span>
              {renderStatusText(repo.category)}
              <span aria-hidden="true">·</span>
              <a
                href={repo.sourceProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium"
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
              className="text-slate-400 hover:text-blue-500 transition-colors cursor-pointer"
            >
              {isPinned ? (
                <BookmarkCheck className="w-4 h-4 text-blue-500" />
              ) : (
                <Bookmark className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Project Title */}
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-white mb-2.5 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            <button
              type="button"
              onClick={() => onInspect(repo)}
              className="text-left focus-visible:outline-2 focus-visible:outline-blue-500 cursor-pointer"
            >
              {repo.displayTitle}
            </button>
          </h3>

          {/* Project Description */}
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
            {descriptionText}
          </p>
        </div>

        {/* Footer: Technologies & Prominent Action Links */}
        <div className="pt-5 border-t border-slate-200/80 dark:border-slate-800/80 space-y-4">
          {/* Clean Unboxed Technology List */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-slate-500 dark:text-slate-400">
            {repo.technologies.length > 0 ? (
              repo.technologies.map((tech, idx) => (
                <React.Fragment key={tech}>
                  <span className="text-slate-700 dark:text-slate-300">{tech}</span>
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

          {/* Action Buttons: Live Demo (when verified) + GitHub Repository + Architecture Modal */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2.5">
              {isLive && repo.verifiedLiveUrl && (
                <a
                  href={repo.verifiedLiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl bg-blue-600 text-white hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0 shadow-xs"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Live Demo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}

              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-blue-500 transition-colors whitespace-nowrap shrink-0"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub Repo</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500 tabular-nums">
              Updated {formatShortDate(repo.updated_at)}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};
