import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Github,
  Globe,
  CheckCircle2,
  Cpu,
  Clock,
  Archive,
  BookmarkCheck,
  Bookmark,
  FolderGit2,
} from "lucide-react";
import { useGitHubData } from "../hooks/useGitHubData";
import {
  CURATED_FEATURED_PROJECTS,
  getProjectSlug,
} from "../data/featuredProjects";
import { GitHubRepository } from "../types/github";
import { formatShortDate } from "../components/GitHubRepoCard";
import { resolveAssetUrl } from "../components/FeaturedGitHubProjectCard";
import { PageHeaderBand } from "../components/PageHeaderBand";

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const {
    repositories,
    featuredFullNames,
    isRepoFeatured,
    toggleFeaturedRepo,
    ensureGitHubDataLoaded,
  } = useGitHubData();
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    ensureGitHubDataLoaded();
  }, [ensureGitHubDataLoaded]);

  useEffect(() => {
    setImageError(false);
  }, [slug]);

  const orderedProjects = useMemo(() => {
    const list: GitHubRepository[] = [];
    const seen = new Set<string>();

    const buildFallbackFromCurated = (
      curated: (typeof CURATED_FEATURED_PROJECTS)[number]
    ): GitHubRepository => {
      const [ownerLogin, repoName] = curated.fullName.split("/");
      return {
        id: 0,
        name: repoName,
        full_name: curated.fullName,
        description: curated.curatedSummary,
        html_url: `https://github.com/${curated.fullName}`,
        homepage: curated.verifiedLiveUrl,
        verifiedLiveUrl: curated.verifiedLiveUrl,
        deploymentVerification: curated.verifiedLiveUrl
          ? "verified-live"
          : "no-deployment",
        category: curated.category,
        language: curated.technologies[0] || null,
        topics: [],
        technologies: curated.technologies,
        stargazers_count: 0,
        forks_count: 0,
        size: 100,
        has_pages: Boolean(curated.verifiedLiveUrl?.includes("github.io")),
        updated_at: new Date().toISOString(),
        created_at: new Date().toISOString(),
        pushed_at: new Date().toISOString(),
        fork: false,
        archived: false,
        visibility: "public",
        owner: {
          login: ownerLogin,
          avatar_url: "",
          html_url: `https://github.com/${ownerLogin}`,
        },
        sourceProfile: ownerLogin,
        sourceProfileUrl: `https://github.com/${ownerLogin}`,
        displayTitle: curated.displayTitle,
        curatedSummary: curated.curatedSummary,
        architectureHighlights: curated.architectureHighlights,
        previewImage: curated.previewImage,
      };
    };

    for (const fullName of featuredFullNames) {
      const lower = fullName.toLowerCase();
      const live = repositories.find(
        (r) => r.full_name.toLowerCase() === lower
      );
      if (live && !seen.has(lower)) {
        list.push(live);
        seen.add(lower);
        continue;
      }
      const curated = CURATED_FEATURED_PROJECTS.find(
        (c) => c.fullName.toLowerCase() === lower
      );
      if (curated && !seen.has(lower)) {
        list.push(buildFallbackFromCurated(curated));
        seen.add(lower);
      }
    }

    for (const curated of CURATED_FEATURED_PROJECTS) {
      const lower = curated.fullName.toLowerCase();
      if (!seen.has(lower)) {
        list.push(buildFallbackFromCurated(curated));
        seen.add(lower);
      }
    }

    for (const repo of repositories) {
      const lower = repo.full_name.toLowerCase();
      if (!seen.has(lower)) {
        list.push(repo);
        seen.add(lower);
      }
    }

    return list;
  }, [repositories, featuredFullNames]);

  const currentIndex = useMemo(() => {
    if (!slug) return -1;
    const normalized = slug.toLowerCase();
    return orderedProjects.findIndex(
      (p) =>
        getProjectSlug(p).toLowerCase() === normalized ||
        p.name.toLowerCase() === normalized
    );
  }, [orderedProjects, slug]);

  const repo = currentIndex >= 0 ? orderedProjects[currentIndex] : null;
  const prevProject =
    currentIndex > 0 ? orderedProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < orderedProjects.length - 1
      ? orderedProjects[currentIndex + 1]
      : null;

  useEffect(() => {
    if (repo) {
      document.title = `${repo.displayTitle} — Projects | Aarush Roy`;
    }
  }, [repo]);

  if (!repo) {
    return (
      <div className="pt-28 pb-24">
        <PageHeaderBand
          index="02 / PROJECT NOT FOUND"
          titlePrefix="Project Record"
          titleItalic="Not"
          titleSuffix="Found"
          description={`No project matching /projects/${slug} was found in the curated showcase or public GitHub archive.`}
        />
        <div className="container-1200">
          <div className="card-surface p-10 text-center max-w-2xl mx-auto space-y-5">
            <FolderGit2
              className="w-12 h-12 text-accent-text mx-auto"
              aria-hidden="true"
            />
            <div className="pt-2">
              <Link to="/projects" className="btn-primary">
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to Projects</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const isLive = repo.category === "LIVE" && Boolean(repo.verifiedLiveUrl);
  const isPinned = isRepoFeatured(repo.full_name);
  const summaryText =
    repo.curatedSummary ||
    repo.description ||
    `Public software repository published under @${repo.owner.login} (${repo.full_name}).`;

  const titleWords = repo.displayTitle.trim().split(/\s+/);
  const titlePrefix =
    titleWords.length > 1 ? titleWords.slice(0, -1).join(" ") : "";
  const titleItalic = titleWords[titleWords.length - 1] || repo.displayTitle;

  return (
    <div className="pt-28 pb-20">
      <PageHeaderBand
        index={`02.${String(currentIndex + 1).padStart(2, "0")} / CASE STUDY · @${repo.owner.login}`}
        titlePrefix={titlePrefix}
        titleItalic={titleItalic}
        description={summaryText}
        metaRight={repo.full_name}
      />

      <div className="container-1200 space-y-10">
        {/* Back to Projects Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-hairline">
          <Link
            to="/projects"
            className="min-h-[44px] inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.08em] font-semibold text-accent-text hover:underline"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to All Featured Projects</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-muted">
            <span className="text-ink font-semibold">{repo.full_name}</span>
            <span aria-hidden="true">·</span>
            {repo.category === "LIVE" && (
              <span className="inline-flex items-center gap-1 text-accent-text font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>LIVE</span>
              </span>
            )}
            {repo.category === "WORKING" && (
              <span className="inline-flex items-center gap-1 text-ink font-semibold">
                <Cpu className="w-3.5 h-3.5 text-accent-text" />
                <span>WORKING</span>
              </span>
            )}
            {repo.category === "IN DEVELOPMENT" && (
              <span className="inline-flex items-center gap-1 text-ember font-semibold">
                <Clock className="w-3.5 h-3.5" />
                <span>IN DEVELOPMENT</span>
              </span>
            )}
            {repo.category === "EXPERIMENTAL" && (
              <span className="inline-flex items-center gap-1 text-muted font-semibold">
                <Cpu className="w-3.5 h-3.5" />
                <span>EXPERIMENTAL</span>
              </span>
            )}
            {repo.category === "ARCHIVED" && (
              <span className="inline-flex items-center gap-1 text-muted font-semibold">
                <Archive className="w-3.5 h-3.5" />
                <span>ARCHIVED</span>
              </span>
            )}
            <span aria-hidden="true">·</span>
            <span>@{repo.owner.login}</span>
          </div>
        </div>

        {/* Main Case Study Surface */}
        <article className="card-surface overflow-hidden">
          {!imageError && repo.previewImage && (
            <div className="relative aspect-16/9 max-h-[460px] w-full bg-raised overflow-hidden border-b border-hairline">
              <img
                src={resolveAssetUrl(repo.previewImage)}
                alt={`${repo.displayTitle} preview`}
                width={960}
                height={536}
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="p-6 sm:p-10 space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-hairline">
              <div className="space-y-1">
                <div className="mono-kicker text-xs text-accent-text font-semibold">
                  TECHNICAL STACK & IDENTIFIERS
                </div>
                <p className="text-xs sm:text-sm font-mono text-ink">
                  {repo.technologies.join(" · ") ||
                    repo.language ||
                    "Software Repository"}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                {isLive && repo.verifiedLiveUrl && (
                  <a
                    href={repo.verifiedLiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary group"
                  >
                    <Globe className="w-4 h-4" aria-hidden="true" />
                    <span>Open Live Demo</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                )}

                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>GitHub Repository</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-7 space-y-4">
                <h2 className="text-2xl font-display text-ink">
                  Repository Overview
                </h2>
                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  {summaryText}
                </p>

                {isLive && repo.verifiedLiveUrl && (
                  <div className="pt-2 text-xs font-mono text-accent-text">
                    Verified Accessible URL:{" "}
                    <a
                      href={repo.verifiedLiveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline break-all"
                    >
                      {repo.verifiedLiveUrl}
                    </a>
                  </div>
                )}
              </div>

              <div className="md:col-span-5 space-y-4 md:border-l border-hairline md:pl-8">
                <h2 className="text-2xl font-display text-ink">
                  Implementation & Metadata
                </h2>
                {repo.architectureHighlights &&
                repo.architectureHighlights.length > 0 ? (
                  <ul className="space-y-2.5 text-xs sm:text-sm text-muted">
                    {repo.architectureHighlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs text-accent-text mt-0.5">
                          0{idx + 1}.
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="space-y-2 text-xs font-mono text-muted">
                    <div>
                      Primary Language: {repo.language || "Multi-language"}
                    </div>
                    <div>Created: {formatShortDate(repo.created_at)}</div>
                    <div>Last Updated: {formatShortDate(repo.updated_at)}</div>
                    <div>Source Profile: @{repo.owner.login}</div>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-6 border-t border-hairline flex flex-wrap items-center justify-between gap-4 text-xs text-muted">
              <span className="font-mono">
                Source Account: @{repo.owner.login} · Updated{" "}
                {formatShortDate(repo.updated_at)}
              </span>

              <button
                type="button"
                onClick={() => toggleFeaturedRepo(repo.full_name)}
                className="min-h-[44px] inline-flex items-center gap-1.5 font-mono text-accent-text hover:underline cursor-pointer"
              >
                {isPinned ? (
                  <>
                    <BookmarkCheck className="w-4 h-4" />
                    <span>Pinned in Featured Projects (Click to Unpin)</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="w-4 h-4" />
                    <span>Pin to Featured Projects</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </article>

        {/* Previous / Next Project Navigation Links */}
        <nav
          aria-label="Adjacent projects navigation"
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2"
        >
          {prevProject ? (
            <Link
              to={`/projects/${getProjectSlug(prevProject)}`}
              className="card-interactive p-5 flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <ArrowLeft
                  className="w-4 h-4 text-accent-text shrink-0 group-hover:-translate-x-1 transition-transform"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <div className="text-[11px] font-mono text-muted">
                    PREVIOUS PROJECT
                  </div>
                  <div className="text-xl font-display text-ink truncate">
                    {prevProject.displayTitle}
                  </div>
                </div>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              to={`/projects/${getProjectSlug(nextProject)}`}
              className="card-interactive p-5 flex items-center justify-between gap-4 group sm:text-right"
            >
              <div className="flex items-center justify-end gap-3 min-w-0 w-full">
                <div className="min-w-0">
                  <div className="text-[11px] font-mono text-muted">
                    NEXT PROJECT
                  </div>
                  <div className="text-xl font-display text-ink truncate">
                    {nextProject.displayTitle}
                  </div>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-accent-text shrink-0 group-hover:translate-x-1 transition-transform"
                  aria-hidden="true"
                />
              </div>
            </Link>
          )}
        </nav>
      </div>
    </div>
  );
};

export default ProjectDetailPage;
