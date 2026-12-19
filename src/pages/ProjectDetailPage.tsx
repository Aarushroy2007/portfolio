import React, { useEffect, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Github,
  Globe,
  BookmarkCheck,
  Bookmark,
  FolderGit2,
} from "lucide-react";
import { useGitHubData } from "../hooks/useGitHubData";
import {
  ALL_CURATED_FEATURED_PROJECTS,
  getProjectSlug,
  inferProjectDomainCategory,
} from "../data/featuredProjects";
import { GitHubRepository } from "../types/github";
import { formatShortDate } from "../components/GitHubRepoCard";
import { renderProjectStatusBadge } from "../components/FeaturedGitHubProjectCard";
import { ProjectArchitecturalPreview } from "../components/ProjectArchitecturalPreview";
import { PageHeaderBand } from "../components/PageHeaderBand";
import {
  buildProjectJsonLd,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  setDocumentMeta,
  setRouteJsonLd,
  SITE_URL,
} from "../config/seo";

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const {
    allRepositories,
    featuredFullNames,
    isRepoFeatured,
    toggleFeaturedRepo,
    ensureGitHubDataLoaded,
  } = useGitHubData();

  useEffect(() => {
    ensureGitHubDataLoaded();
  }, [ensureGitHubDataLoaded]);

  const orderedProjects = useMemo(() => {
    const list: GitHubRepository[] = [];
    const seen = new Set<string>();

    const buildFallbackFromCurated = (
      curated: (typeof ALL_CURATED_FEATURED_PROJECTS)[number]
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
        domainCategory: curated.domainCategory,
        language: curated.technologies[0] || null,
        topics: [],
        technologies: curated.technologies,
        stargazers_count: 0,
        forks_count: 0,
        size: 100,
        has_pages: Boolean(curated.verifiedLiveUrl?.includes("github.io")),
        updated_at: "2026-11-28T12:00:00Z",
        created_at: "2026-02-15T12:00:00Z",
        pushed_at: "2026-11-28T12:00:00Z",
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
        fallbackPreviewImage: curated.fallbackPreviewImage,
        documentedContribution: curated.documentedContribution,
        caseStudy: curated.caseStudy,
      };
    };

    const mergeCuratedAndLive = (
      curated: (typeof ALL_CURATED_FEATURED_PROJECTS)[number] | undefined,
      live: GitHubRepository | undefined
    ): GitHubRepository | null => {
      if (live && curated) {
        return {
          ...live,
          displayTitle: curated.displayTitle,
          curatedSummary: curated.curatedSummary,
          architectureHighlights: curated.architectureHighlights,
          domainCategory: curated.domainCategory,
          previewImage: curated.previewImage || live.previewImage,
          fallbackPreviewImage: curated.fallbackPreviewImage,
          documentedContribution: curated.documentedContribution,
          caseStudy: curated.caseStudy,
        };
      }
      if (live) {
        return {
          ...live,
          domainCategory: inferProjectDomainCategory(live),
        };
      }
      if (curated) {
        return buildFallbackFromCurated(curated);
      }
      return null;
    };

    for (const fullName of featuredFullNames) {
      const lower = fullName.toLowerCase();
      if (seen.has(lower)) continue;
      const live = allRepositories.find(
        (r) => r.full_name.toLowerCase() === lower
      );
      const curated = ALL_CURATED_FEATURED_PROJECTS.find(
        (c) => c.fullName.toLowerCase() === lower
      );
      const merged = mergeCuratedAndLive(curated, live);
      if (merged) {
        list.push(merged);
        seen.add(lower);
      }
    }

    for (const curated of ALL_CURATED_FEATURED_PROJECTS) {
      const lower = curated.fullName.toLowerCase();
      if (seen.has(lower)) continue;
      const live = allRepositories.find(
        (r) => r.full_name.toLowerCase() === lower
      );
      const merged = mergeCuratedAndLive(curated, live);
      if (merged) {
        list.push(merged);
        seen.add(lower);
      }
    }

    for (const repo of allRepositories) {
      const lower = repo.full_name.toLowerCase();
      if (!seen.has(lower)) {
        list.push({
          ...repo,
          domainCategory: inferProjectDomainCategory(repo),
        });
        seen.add(lower);
      }
    }

    return list;
  }, [allRepositories, featuredFullNames]);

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

  const relatedProjects = useMemo(() => {
    if (!repo) return [];
    const targetDomain = inferProjectDomainCategory(repo);
    return orderedProjects
      .filter(
        (candidate) =>
          candidate.full_name.toLowerCase() !== repo.full_name.toLowerCase() &&
          inferProjectDomainCategory(candidate) === targetDomain
      )
      .slice(0, 2);
  }, [orderedProjects, repo]);

  useEffect(() => {
    if (!repo) {
      const canonicalUrl = `${SITE_URL}/projects/${slug || ""}`.replace(
        /\/+$/,
        ""
      );
      setDocumentMeta({
        title: "Project Not Found | Aarush Roy",
        description:
          "The requested project case study could not be found in Aarush Roy's portfolio.",
        canonicalUrl,
        ogImage: DEFAULT_OG_IMAGE,
        ogImageAlt: DEFAULT_OG_IMAGE_ALT,
        ogType: "website",
        robots: "noindex, follow",
        sectionMood: "projects",
      });
      setRouteJsonLd(null);
      return;
    }

    const projectSlug = getProjectSlug(repo);
    const pageTitle = `${repo.displayTitle} — Project Case Study | Aarush Roy`;
    const pageDescription =
      repo.curatedSummary ||
      repo.description ||
      `Detailed software architecture, live deployment verification, and repository metadata for ${repo.displayTitle} by Aarush Roy.`;
    const canonicalUrl = `${SITE_URL}/projects/${projectSlug}`;

    setDocumentMeta({
      title: pageTitle,
      description: pageDescription,
      canonicalUrl,
      ogImage: DEFAULT_OG_IMAGE,
      ogImageAlt: `${repo.displayTitle} — Project Case Study by Aarush Roy`,
      ogType: "article",
      robots: "index, follow",
      sectionMood: "projects",
    });
    setRouteJsonLd(buildProjectJsonLd(repo));
  }, [repo, slug]);

  if (!repo) {
    return (
      <div className="pt-28 pb-24">
        <PageHeaderBand
          index="PROJECT NOT FOUND"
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
  const displayIndex = String(currentIndex + 1).padStart(2, "0");
  const domainCategory = inferProjectDomainCategory(repo);

  const overviewText =
    repo.caseStudy?.overview ||
    repo.curatedSummary ||
    repo.description ||
    `Public software repository published under @${repo.owner.login} (${repo.full_name}).`;
  const problemText = repo.caseStudy?.problem;
  const approachText = repo.caseStudy?.approach;
  const architectureItems =
    repo.caseStudy?.technicalArchitecture || repo.architectureHighlights || [];
  const keyFeatureItems = repo.caseStudy?.keyFeatures || [];
  const contributionText =
    repo.documentedContribution || repo.caseStudy?.myContribution;

  const titleWords = repo.displayTitle.trim().split(/\s+/);
  const titlePrefix =
    titleWords.length > 1 ? titleWords.slice(0, -1).join(" ") : "";
  const titleItalic = titleWords[titleWords.length - 1] || repo.displayTitle;

  return (
    <div className="pt-28 pb-20">
      <PageHeaderBand
        index={`CASE STUDY ${displayIndex} · ${domainCategory.toUpperCase()}`}
        titlePrefix={titlePrefix}
        titleItalic={titleItalic}
        description={
          repo.curatedSummary ||
          repo.description ||
          `Engineering case study for ${repo.full_name}.`
        }
        metaRight={repo.full_name}
      />

      <div className="container-1200 space-y-10">
        {/* Visible Accessible Breadcrumbs (matching BreadcrumbList JSON-LD) */}
        <nav
          aria-label="Breadcrumb"
          className="text-xs font-mono text-muted flex flex-wrap items-center gap-2"
        >
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link to="/" className="hover:text-ink transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to="/projects" className="hover:text-ink transition-colors">
                Projects
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink font-semibold truncate max-w-[260px] sm:max-w-md">
              {repo.displayTitle}
            </li>
          </ol>
        </nav>

        {/* Top Navigation & Metadata Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-hairline">
          <Link
            to="/projects"
            className="min-h-[44px] inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.08em] font-semibold text-accent-text hover:underline"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to All Projects</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-muted">
            <span className="text-ink font-semibold">{repo.full_name}</span>
            <span aria-hidden="true">·</span>
            {renderProjectStatusBadge(
              repo.category,
              repo.deploymentVerification
            )}
            <span aria-hidden="true">·</span>
            <span className="text-ink">{domainCategory}</span>
            <span aria-hidden="true">·</span>
            <span>@{repo.owner.login}</span>
          </div>
        </div>

        {/* Hero Preview Stage + Case Study Ledger */}
        <article className="card-surface overflow-hidden">
          <div className="relative aspect-16/9 w-full bg-raised overflow-hidden border-b border-hairline">
            <ProjectArchitecturalPreview
              repo={repo}
              displayIndex={displayIndex}
              loading="eager"
            />
          </div>

          {/* Quick-Facts Specification Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-hairline border-b border-hairline bg-canvas text-xs font-mono">
            <div className="p-4 sm:p-5 space-y-1">
              <div className="mono-kicker text-[10px] text-muted">Status</div>
              <div className="text-ink">
                {renderProjectStatusBadge(
                  repo.category,
                  repo.deploymentVerification
                )}
              </div>
            </div>

            <div className="p-4 sm:p-5 space-y-1">
              <div className="mono-kicker text-[10px] text-muted">Category</div>
              <div className="text-ink font-semibold">{domainCategory}</div>
            </div>

            <div className="p-4 sm:p-5 space-y-1">
              <div className="mono-kicker text-[10px] text-muted">
                Source Repository
              </div>
              <div className="text-ink truncate">{repo.full_name}</div>
            </div>

            <div className="p-4 sm:p-5 space-y-1">
              <div className="mono-kicker text-[10px] text-muted">
                Last Updated
              </div>
              <div className="text-ink tabular-nums">
                {formatShortDate(repo.updated_at)}
              </div>
            </div>
          </div>

          {/* Structured Case Study Content */}
          <div className="p-6 sm:p-10 space-y-10">
            {/* Primary Stack & Action Links Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-hairline">
              <div className="space-y-1.5">
                <div className="mono-kicker text-xs text-accent-text font-semibold">
                  TECHNOLOGIES USED
                </div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm font-mono text-ink">
                  {repo.technologies.length > 0 ? (
                    repo.technologies.map((tech, idx) => (
                      <React.Fragment key={tech}>
                        <span>{tech}</span>
                        {idx < repo.technologies.length - 1 && (
                          <span aria-hidden="true" className="text-muted">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))
                  ) : (
                    <span>{repo.language || "Software Repository"}</span>
                  )}
                </div>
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
                  <span>GitHub Source</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Section 1: Overview & My Contribution */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-8 border-b border-hairline">
              <div
                className={
                  contributionText
                    ? "lg:col-span-7 space-y-3"
                    : "lg:col-span-12 space-y-3"
                }
              >
                <div className="mono-kicker text-xs text-accent-text font-semibold">
                  01. OVERVIEW
                </div>
                <h2 className="text-2xl sm:text-3xl font-display text-ink">
                  Project Summary
                </h2>
                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  {overviewText}
                </p>
              </div>

              {contributionText && (
                <div className="lg:col-span-5 lg:border-l border-hairline lg:pl-8 space-y-3">
                  <div className="mono-kicker text-xs text-accent-text font-semibold">
                    MY CONTRIBUTION
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-display text-ink">
                    Role & Engineering Scope
                  </h2>
                  <p className="text-sm sm:text-base text-ink/90 leading-relaxed">
                    {contributionText}
                  </p>
                </div>
              )}
            </div>

            {/* Section 2: Problem & Approach (rendered only when documented) */}
            {(problemText || approachText) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-8 border-b border-hairline">
                {problemText && (
                  <div className="space-y-3">
                    <div className="mono-kicker text-xs text-accent-text font-semibold">
                      02. PROBLEM
                    </div>
                    <h2 className="text-2xl font-display text-ink">
                      Problem & Context
                    </h2>
                    <p className="text-sm sm:text-base text-muted leading-relaxed">
                      {problemText}
                    </p>
                  </div>
                )}

                {approachText && (
                  <div
                    className={`space-y-3 ${
                      problemText ? "md:border-l border-hairline md:pl-8" : ""
                    }`}
                  >
                    <div className="mono-kicker text-xs text-accent-text font-semibold">
                      03. APPROACH
                    </div>
                    <h2 className="text-2xl font-display text-ink">
                      Engineering Approach
                    </h2>
                    <p className="text-sm sm:text-base text-muted leading-relaxed">
                      {approachText}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Section 3: Technical Architecture & Key Features (rendered only when documented) */}
            {(architectureItems.length > 0 || keyFeatureItems.length > 0) && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-hairline">
                {architectureItems.length > 0 && (
                  <div
                    className={`space-y-4 ${
                      keyFeatureItems.length > 0
                        ? "md:col-span-6"
                        : "md:col-span-12"
                    }`}
                  >
                    <div className="mono-kicker text-xs text-accent-text font-semibold">
                      TECHNICAL ARCHITECTURE
                    </div>
                    <h2 className="text-2xl font-display text-ink">
                      System & Implementation Details
                    </h2>
                    <ul className="space-y-3 text-sm text-muted">
                      {architectureItems.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="font-mono text-xs text-accent-text font-semibold tabular-nums mt-0.5">
                            0{idx + 1}.
                          </span>
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {keyFeatureItems.length > 0 && (
                  <div
                    className={`space-y-4 ${
                      architectureItems.length > 0
                        ? "md:col-span-6 md:border-l border-hairline md:pl-8"
                        : "md:col-span-12"
                    }`}
                  >
                    <div className="mono-kicker text-xs text-accent-text font-semibold">
                      KEY FEATURES
                    </div>
                    <h2 className="text-2xl font-display text-ink">
                      Core Capabilities
                    </h2>
                    <ul className="space-y-3 text-sm text-muted">
                      {keyFeatureItems.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="font-mono text-xs text-accent-text font-semibold tabular-nums mt-0.5">
                            0{idx + 1}.
                          </span>
                          <span className="leading-relaxed">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Section 4: Links & Verification Ledger */}
            <div className="space-y-4">
              <div className="mono-kicker text-xs text-accent-text font-semibold">
                LINKS & VERIFICATION
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
                {isLive && repo.verifiedLiveUrl && (
                  <a
                    href={repo.verifiedLiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xs border border-hairline bg-canvas hover:border-ink transition-colors flex items-center justify-between gap-3 group"
                  >
                    <div className="min-w-0">
                      <div className="text-[10px] text-accent-text font-semibold">
                        VERIFIED LIVE DEMO
                      </div>
                      <div className="text-ink truncate mt-1">
                        {repo.verifiedLiveUrl}
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-accent-text shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </a>
                )}

                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xs border border-hairline bg-canvas hover:border-ink transition-colors flex items-center justify-between gap-3 group"
                >
                  <div className="min-w-0">
                    <div className="text-[10px] text-muted">
                      GITHUB SOURCE REPOSITORY
                    </div>
                    <div className="text-ink truncate mt-1">
                      github.com/{repo.full_name}
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-muted group-hover:text-ink shrink-0"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={repo.sourceProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xs border border-hairline bg-canvas hover:border-ink transition-colors flex items-center justify-between gap-3 group"
                >
                  <div className="min-w-0">
                    <div className="text-[10px] text-muted">
                      SOURCE DEVELOPER ACCOUNT
                    </div>
                    <div className="text-ink truncate mt-1">
                      @{repo.owner.login}
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-muted group-hover:text-ink shrink-0"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* Footer Pin / Unpin Control */}
            <div className="pt-6 border-t border-hairline flex flex-wrap items-center justify-between gap-4 text-xs text-muted">
              <span className="font-mono">
                Repository: {repo.full_name} · Primary Language:{" "}
                {repo.language || "TypeScript"}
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
                    PREVIOUS CASE STUDY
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
                    NEXT CASE STUDY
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
        {/* Related Projects in the Same Category */}
        {relatedProjects.length > 0 && (
          <section
            aria-labelledby="related-projects-heading"
            className="pt-6 border-t border-hairline space-y-4"
          >
            <div className="flex items-center justify-between gap-3">
              <h2
                id="related-projects-heading"
                className="mono-kicker text-xs text-accent-text font-semibold"
              >
                RELATED IN {domainCategory.toUpperCase()}
              </h2>
              <Link
                to="/projects"
                className="text-xs font-mono text-muted hover:text-ink transition-colors"
              >
                View all projects
              </Link>
            </div>
            <div
              className={`grid gap-4 ${
                relatedProjects.length > 1
                  ? "grid-cols-1 sm:grid-cols-2"
                  : "grid-cols-1"
              }`}
            >
              {relatedProjects.map((related) => (
                <Link
                  key={related.full_name}
                  to={`/projects/${getProjectSlug(related)}`}
                  className="card-interactive p-5 space-y-1.5 group"
                >
                  <div className="text-[11px] font-mono text-muted">
                    {related.full_name}
                  </div>
                  <div className="text-xl font-display text-ink group-hover:text-accent-text transition-colors leading-snug">
                    {related.displayTitle}
                  </div>
                  <p className="text-xs text-muted line-clamp-2 leading-relaxed">
                    {related.curatedSummary || related.description}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProjectDetailPage;
