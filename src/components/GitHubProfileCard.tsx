import React from "react";
import { Github, ArrowUpRight, Users, BookMarked, Filter } from "lucide-react";
import { GitHubProfile } from "../types/github";

interface GitHubProfileCardProps {
  profile: GitHubProfile;
  isSelectedSource: boolean;
  onFilterByProfile: (username: string) => void;
}

export const GitHubProfileCard: React.FC<GitHubProfileCardProps> = ({
  profile,
  isSelectedSource,
  onFilterByProfile,
}) => {
  const isPrimary = profile.login.toLowerCase() === "aarushroy2007";

  return (
    <article
      className={`card-interactive p-6 sm:p-7 flex flex-col justify-between ${
        isSelectedSource ? "border-ink bg-raised" : ""
      }`}
    >
      <div>
        {/* Top Kicker & Filter Trigger */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-hairline">
          <div className="flex items-center gap-2 text-xs font-mono">
            <Github
              className="w-3.5 h-3.5 text-accent-text"
              aria-hidden="true"
            />
            <span className="mono-kicker text-accent-text font-semibold">
              {isPrimary ? "Primary GitHub Account" : "Secondary GitHub Account"}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onFilterByProfile(profile.login)}
            className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono uppercase tracking-[0.08em] rounded-xs border transition-colors cursor-pointer ${
              isSelectedSource
                ? "bg-accent text-on-accent border-transparent font-semibold"
                : "border-hairline bg-canvas text-muted hover:text-ink hover:border-ink"
            }`}
          >
            <Filter className="w-3 h-3" aria-hidden="true" />
            <span>
              {isSelectedSource ? "Showing Only This Account" : "Filter Repos"}
            </span>
          </button>
        </div>

        {/* Profile Identity Row */}
        <div className="flex items-start gap-4 mb-5">
          {profile.avatar_url ? (
            <img
              src={profile.avatar_url}
              alt={`${profile.login} GitHub avatar`}
              width={56}
              height={56}
              loading="lazy"
              decoding="async"
              className="w-14 h-14 rounded-xs object-cover border border-hairline shrink-0"
            />
          ) : (
            <div className="w-14 h-14 rounded-xs border border-hairline bg-raised flex items-center justify-center shrink-0">
              <Github className="w-6 h-6 text-muted" aria-hidden="true" />
            </div>
          )}

          <div className="min-w-0 flex-1">
            <h3 className="text-2xl font-display text-ink truncate leading-tight">
              {profile.name || profile.login}
            </h3>
            <a
              href={profile.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono text-accent-text hover:underline"
            >
              <span>@{profile.login}</span>
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>

            <p className="text-sm text-muted leading-relaxed mt-2">
              {profile.bio ||
                (isPrimary
                  ? "Primary engineering GitHub account hosting web applications, systems tools, and coursework projects."
                  : "Secondary GitHub account hosting experimental prototypes, interactive web builds, and creative tools.")}
            </p>
          </div>
        </div>
      </div>

      {/* Footer Metrics & Direct Profile Link */}
      <div className="pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-4 font-mono text-muted">
          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <BookMarked
              className="w-3.5 h-3.5 text-accent-text"
              aria-hidden="true"
            />
            <strong className="text-ink">{profile.public_repos}</strong>
            <span>public repos</span>
          </span>

          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <Users className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
            <strong className="text-ink">{profile.followers}</strong>
            <span>followers</span>
            <span aria-hidden="true">·</span>
            <strong className="text-ink">{profile.following}</strong>
            <span>following</span>
          </span>
        </div>

        <a
          href={profile.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] inline-flex items-center gap-1 font-mono uppercase tracking-[0.08em] font-semibold text-ink hover:text-accent-text transition-colors"
        >
          <span>GitHub Profile</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
};
