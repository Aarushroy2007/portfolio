import React, { useState } from "react";
import { ArrowUpRight, Github, Users, BookMarked } from "lucide-react";
import { GitHubProfile } from "../services/github";

interface GitHubProfileCardProps {
  profile: GitHubProfile;
  isSelectedSource?: boolean;
  onFilterByProfile?: (username: string) => void;
}

export const GitHubProfileCard: React.FC<GitHubProfileCardProps> = ({
  profile,
  isSelectedSource = false,
  onFilterByProfile,
}) => {
  const [avatarError, setAvatarError] = useState(false);

  return (
    <article
      className={`rounded-xl transition-all duration-200 bg-white dark:bg-[#12141c] p-6 sm:p-7 flex flex-col justify-between ${
        isSelectedSource
          ? "border border-blue-500/80 dark:border-blue-500/80"
          : "surface-gradient-border"
      }`}
    >
      <div>
        {/* Top Metadata Row */}
        <div className="flex items-center justify-between text-xs font-mono text-[#525767] dark:text-[#949bb0] pb-4 mb-5 border-b border-slate-200/80 dark:border-slate-800/80">
          <span className="mono-kicker text-blue-600 dark:text-blue-400">
            {profile.roleLabel}
          </span>
          <span>@{profile.login}</span>
        </div>

        {/* Avatar & Identity Header */}
        <div className="flex items-start gap-4 mb-5">
          <div className="w-14 h-14 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900 shrink-0 flex items-center justify-center">
            {!avatarError && profile.avatar_url ? (
              <img
                src={profile.avatar_url}
                alt={`@${profile.login} GitHub avatar`}
                width={56}
                height={56}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                onError={() => setAvatarError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <Github className="w-6 h-6 text-blue-400" aria-hidden="true" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-lg sm:text-xl font-bold font-display tracking-tight text-slate-950 dark:text-white truncate">
              {profile.name || profile.login}
            </h3>
            <a
              href={profile.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono text-blue-600 dark:text-blue-400 hover:underline mt-0.5"
            >
              <span>github.com/{profile.login}</span>
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Public Bio */}
        <p className="text-sm text-[#525767] dark:text-[#949bb0] leading-relaxed mb-6">
          {profile.bio
            ? profile.bio
            : `Public software repositories and open-source code published under @${profile.login}.`}
        </p>
      </div>

      {/* Authentic Public Profile Metrics & Actions */}
      <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-xs font-mono text-[#525767] dark:text-[#949bb0]">
          <span className="inline-flex items-center gap-1.5">
            <BookMarked className="w-3.5 h-3.5 text-blue-500" aria-hidden="true" />
            <strong className="text-slate-950 dark:text-white tabular-nums">
              {profile.public_repos}
            </strong>
            <span>Public Repos</span>
          </span>
          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
            ·
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-violet-500" aria-hidden="true" />
            <strong className="text-slate-950 dark:text-white tabular-nums">
              {profile.followers}
            </strong>
            <span>Followers</span>
          </span>
        </div>

        <div className="flex items-center gap-3">
          {onFilterByProfile && (
            <button
              type="button"
              onClick={() => onFilterByProfile(profile.login)}
              className={`min-h-[44px] px-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isSelectedSource
                  ? "text-blue-600 dark:text-blue-400 underline underline-offset-4"
                  : "text-[#525767] dark:text-[#949bb0] hover:text-slate-950 dark:hover:text-white"
              }`}
            >
              {isSelectedSource ? "Showing Repos" : "Filter Repos"}
            </button>
          )}
          <a
            href={profile.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-2 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-500 whitespace-nowrap shrink-0"
          >
            <span>Open Profile</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
};
