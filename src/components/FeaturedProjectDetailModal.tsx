import React, { useEffect, useState } from "react";
import {
  X,
  Github,
  ArrowUpRight,
  Globe,
  CheckCircle2,
  Cpu,
  Clock,
  Archive,
  BookmarkCheck,
  Bookmark,
} from "lucide-react";
import { GitHubRepository } from "../types/github";
import { formatShortDate } from "./GitHubRepoCard";
import { resolveAssetUrl } from "./FeaturedGitHubProjectCard";

interface FeaturedProjectDetailModalProps {
  repo: GitHubRepository | null;
  onClose: () => void;
  isPinned: boolean;
  onTogglePin: (fullName: string) => void;
}

export const FeaturedProjectDetailModal: React.FC<FeaturedProjectDetailModalProps> = ({
  repo,
  onClose,
  isPinned,
  onTogglePin,
}) => {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [repo]);

  useEffect(() => {
    if (!repo) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [repo, onClose]);

  if (!repo) return null;

  const isLive = repo.category === "LIVE" && Boolean(repo.verifiedLiveUrl);
  const summaryText =
    repo.curatedSummary ||
    repo.description ||
    `Public software repository published under @${repo.owner.login} (${repo.full_name}).`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="featured-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0F1A] text-slate-900 dark:text-slate-100 shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <span className="text-blue-600 dark:text-blue-400 font-semibold">
              {repo.full_name}
            </span>
            <span aria-hidden="true">·</span>
            {repo.category === "LIVE" && (
              <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>LIVE</span>
              </span>
            )}
            {repo.category === "WORKING" && (
              <span className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 font-semibold">
                <Cpu className="w-3.5 h-3.5" />
                <span>WORKING</span>
              </span>
            )}
            {repo.category === "IN DEVELOPMENT" && (
              <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 font-semibold">
                <Clock className="w-3.5 h-3.5" />
                <span>IN DEVELOPMENT</span>
              </span>
            )}
            {repo.category === "EXPERIMENTAL" && (
              <span className="inline-flex items-center gap-1 text-violet-600 dark:text-violet-400 font-semibold">
                <Cpu className="w-3.5 h-3.5" />
                <span>EXPERIMENTAL</span>
              </span>
            )}
            {repo.category === "ARCHIVED" && (
              <span className="inline-flex items-center gap-1 text-slate-500 font-semibold">
                <Archive className="w-3.5 h-3.5" />
                <span>ARCHIVED</span>
              </span>
            )}
            <span aria-hidden="true">·</span>
            <span>@{repo.owner.login}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project detail modal"
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Visual Preview Banner if available */}
        {!imageError && repo.previewImage && (
          <div className="relative aspect-16/9 w-full bg-slate-950 overflow-hidden border-b border-slate-200 dark:border-slate-800">
            <img
              src={resolveAssetUrl(repo.previewImage)}
              alt={`${repo.displayTitle} preview`}
              width={800}
              height={450}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Body Content */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <h3
                id="featured-modal-title"
                className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white"
              >
                {repo.displayTitle}
              </h3>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">
                {repo.technologies.join(" · ") || repo.language || "Software Repository"}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {isLive && repo.verifiedLiveUrl && (
                <a
                  href={repo.verifiedLiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl bg-blue-600 text-white hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Open Live Demo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}

              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-blue-500 transition-colors whitespace-nowrap shrink-0"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub Repository</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-5 border-t border-slate-200 dark:border-slate-800">
            <div className="md:col-span-7 space-y-3">
              <h4 className="text-sm font-semibold text-slate-950 dark:text-white">
                Repository Overview
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {summaryText}
              </p>

              {isLive && repo.verifiedLiveUrl && (
                <div className="pt-2 text-xs font-mono text-emerald-600 dark:text-emerald-400">
                  Verified Accessible URL:{" "}
                  <a
                    href={repo.verifiedLiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-emerald-500 break-all"
                  >
                    {repo.verifiedLiveUrl}
                  </a>
                </div>
              )}
            </div>

            <div className="md:col-span-5 space-y-3">
              <h4 className="text-sm font-semibold text-slate-950 dark:text-white">
                Implementation & Metadata
              </h4>
              {repo.architectureHighlights && repo.architectureHighlights.length > 0 ? (
                <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  {repo.architectureHighlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-blue-600 dark:text-blue-400 mt-0.5">
                        0{idx + 1}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="space-y-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                  <div>Primary Language: {repo.language || "Multi-language"}</div>
                  <div>Created: {formatShortDate(repo.created_at)}</div>
                  <div>Last Updated: {formatShortDate(repo.updated_at)}</div>
                  <div>Source Profile: @{repo.owner.login}</div>
                </div>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-mono">
              Source Account: @{repo.owner.login} · Updated {formatShortDate(repo.updated_at)}
            </span>

            <button
              type="button"
              onClick={() => onTogglePin(repo.full_name)}
              className="inline-flex items-center gap-1.5 font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
            >
              {isPinned ? (
                <>
                  <BookmarkCheck className="w-3.5 h-3.5" />
                  <span>Pinned in Featured Projects (Click to Unpin)</span>
                </>
              ) : (
                <>
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>Pin to Featured Projects</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
