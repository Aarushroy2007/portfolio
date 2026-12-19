import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  SlidersHorizontal,
  ArrowUpRight,
  Award,
  X,
  Eye,
  FileCheck2,
} from "lucide-react";
import { usePortfolioData } from "../hooks/usePortfolioData";
import { AchievementItem } from "../data/achievements";
import { PageHeaderBand } from "../components/PageHeaderBand";
import { NextPageStrip } from "../components/NextPageStrip";
import { resolveAssetUrl } from "../components/FeaturedGitHubProjectCard";
import {
  gsap,
  ScrollTrigger,
  registerGsapPlugins,
  prefersReducedMotion,
} from "../animations/gsapConfig";

type AchievementFilterId =
  | "all"
  | "Certifications"
  | "Academic Accomplishments"
  | "Competitions"
  | "Hackathons"
  | "Technical Achievements"
  | "Personal Milestones";

const FILTER_TABS: { id: AchievementFilterId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "Certifications", label: "Certifications" },
  { id: "Academic Accomplishments", label: "Academic" },
  { id: "Competitions", label: "Competitions" },
  { id: "Hackathons", label: "Hackathons" },
  { id: "Technical Achievements", label: "Technical" },
  { id: "Personal Milestones", label: "Personal" },
];

function isRealExternalLink(url?: string): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  return /^https?:\/\//i.test(trimmed);
}

export const AchievementsPage: React.FC = () => {
  const { achievements, setIsStudioOpen, canUseStudio } = usePortfolioData();
  const [selectedCategory, setSelectedCategory] =
    useState<AchievementFilterId>("all");
  const [lightboxItem, setLightboxItem] = useState<AchievementItem | null>(
    null
  );

  const pageRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const filteredAchievements = useMemo(() => {
    if (selectedCategory === "all") return achievements;
    return achievements.filter((item) => item.category === selectedCategory);
  }, [achievements, selectedCategory]);

  // Accessible Escape & Focus handling for certificate image lightbox
  useEffect(() => {
    if (!lightboxItem) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxItem(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxItem]);

  useEffect(() => {
    const container = pageRef.current;
    if (!container) return;
    registerGsapPlugins();
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.refresh();
    }, container);

    return () => ctx.revert();
  }, [selectedCategory, filteredAchievements.length]);

  return (
    <div ref={pageRef} className="pt-28">
      <PageHeaderBand
        index="ACHIEVEMENTS"
        headingId="achievements-page-heading"
        titlePrefix="Achievements &"
        titleItalic="Certifications"
        titleSuffix="Ledger"
        description={
          <>
            Structured ledger for certifications, academic accomplishments,
            competitions, hackathons, and technical builds. Unclaimed slots
            remain honestly marked as <code>[ADD: ...]</code> without
            fabricated credentials.
          </>
        }
        metaRight={`${achievements.length} LEDGER RECORDS`}
      />

      <section
        id="achievements"
        aria-labelledby="achievements-page-heading"
        className="pb-20 border-b border-hairline"
      >
        <div className="container-1200">
          {/* Category Filter Tabs & Optional Studio Button */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div
              role="tablist"
              aria-label="Filter achievements by category"
              className="flex flex-wrap items-center gap-1.5 p-1 rounded-xs bg-surface border border-hairline"
            >
              {FILTER_TABS.map((tab) => {
                const count =
                  tab.id === "all"
                    ? achievements.length
                    : achievements.filter((a) => a.category === tab.id).length;
                const isSelected = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`min-h-[38px] px-3 py-1.5 text-xs font-mono uppercase tracking-[0.08em] rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? "bg-accent text-on-accent font-semibold"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    {tab.label} ({count})
                  </button>
                );
              })}
            </div>

            {canUseStudio && (
              <button
                type="button"
                onClick={() => setIsStudioOpen(true)}
                className="min-h-[44px] px-3 inline-flex items-center gap-1.5 text-xs font-mono text-accent-text hover:underline cursor-pointer"
              >
                <SlidersHorizontal
                  className="w-3.5 h-3.5"
                  aria-hidden="true"
                />
                <span>Customize Ledger Entries</span>
              </button>
            )}
          </div>

          {/* Achievements Page Signature: Ledger-Style Rows with Dotted Leader Between Title and Year */}
          {filteredAchievements.length === 0 ? (
            <div className="card-surface p-12 text-center max-w-xl mx-auto my-6">
              <Award
                className="w-10 h-10 text-accent-text mx-auto mb-3"
                aria-hidden="true"
              />
              <h2 className="text-2xl font-display text-ink mb-1">
                No Entries in This Category Yet
              </h2>
              <p className="text-sm text-muted mb-5">
                No achievements or certificates are currently listed under{" "}
                <strong>{selectedCategory}</strong>.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className="btn-primary cursor-pointer"
              >
                View All Categories
              </button>
            </div>
          ) : (
            <div className="card-surface overflow-hidden">
              {/* Desktop Ledger Column Headers */}
              <div className="hidden lg:grid lg:grid-cols-12 gap-4 px-6 py-3.5 border-b border-hairline bg-raised text-xs font-mono uppercase tracking-[0.08em] text-muted">
                <div className="lg:col-span-2">IDX / CATEGORY</div>
                <div className="lg:col-span-6">
                  MILESTONE · · · · · · YEAR
                </div>
                <div className="lg:col-span-4 text-right">
                  SUMMARY & VERIFICATION
                </div>
              </div>

              {/* Ledger Rows */}
              <div className="divide-y divide-hairline">
                {filteredAchievements.map((item) => {
                  const hasValidCredentialUrl = isRealExternalLink(
                    item.credentialLink
                  );
                  const hasCertificateImage = Boolean(
                    item.certificateImage && item.certificateImage.trim()
                  );

                  return (
                    <article
                      key={item.id}
                      className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start hover:bg-raised/60 transition-colors"
                    >
                      {/* Col 1: Index & Category */}
                      <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-start justify-between gap-2">
                        <span className="inline-flex items-center px-1.5 py-0.5 text-xs font-mono font-semibold bg-accent text-on-accent rounded-xs tabular-nums">
                          {item.index}
                        </span>
                        <span className="mono-kicker text-xs text-accent-text font-semibold">
                          {item.category}
                        </span>
                      </div>

                      {/* Col 2: Title + Dotted Leader + Year, Organization & Optional Certificate Thumbnail */}
                      <div className="lg:col-span-6 space-y-2 min-w-0">
                        <div className="flex items-baseline gap-3 min-w-0">
                          <h2
                            className={`min-w-0 ${
                              item.isPlaceholder
                                ? "text-ember font-mono text-sm"
                                : "text-2xl font-display text-ink leading-tight"
                            }`}
                          >
                            {item.title}
                          </h2>
                          {/* Dotted Leader Between Title and Year */}
                          {item.date && (
                            <>
                              <span
                                aria-hidden="true"
                                className="flex-1 min-w-[24px] border-b-2 border-dotted border-hairline translate-y-[-4px]"
                              />
                              <span className="text-xs font-mono font-semibold text-ink tabular-nums shrink-0">
                                {item.date}
                              </span>
                            </>
                          )}
                        </div>

                        <div className="text-xs font-mono text-muted">
                          {item.organization}
                        </div>

                        {hasCertificateImage && (
                          <button
                            type="button"
                            onClick={() => setLightboxItem(item)}
                            aria-label={`Open certificate image preview for ${item.title}`}
                            className="group relative w-40 aspect-16/10 mt-2 rounded-xs overflow-hidden border border-hairline bg-canvas cursor-pointer block"
                          >
                            <img
                              src={resolveAssetUrl(item.certificateImage)}
                              alt={`${item.title} certificate`}
                              width={320}
                              height={200}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover"
                            />
                            <span className="absolute inset-0 bg-canvas/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-xs font-mono text-ink gap-1">
                              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>PREVIEW</span>
                            </span>
                          </button>
                        )}
                      </div>

                      {/* Col 3: Description & Verification Actions */}
                      <div className="lg:col-span-4 space-y-3">
                        <p className="text-sm text-muted leading-relaxed">
                          {item.description}
                        </p>

                        <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 pt-1 text-xs font-mono">
                          {item.isPlaceholder ? (
                            <span className="text-ember text-xs">
                              [ADD: Pending Slot]
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-accent-text text-xs">
                              <FileCheck2
                                className="w-3.5 h-3.5"
                                aria-hidden="true"
                              />
                              <span>Record On File</span>
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={() => setLightboxItem(item)}
                            className="min-h-[36px] inline-flex items-center gap-1 text-ink hover:text-accent-text underline underline-offset-4 cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Certificate Preview</span>
                          </button>

                          {hasValidCredentialUrl && (
                            <a
                              href={item.credentialLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="min-h-[36px] inline-flex items-center gap-1 text-accent-text hover:underline"
                            >
                              <span>Verify</span>
                              <ArrowUpRight
                                className="w-3.5 h-3.5"
                                aria-hidden="true"
                              />
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Accessible Certificate Preview Lightbox Dialog */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-canvas/85"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded-xs border border-hairline bg-surface text-ink overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-hairline">
              <div>
                <div className="text-xs font-mono text-accent-text">
                  {lightboxItem.index} / {lightboxItem.category}
                  {lightboxItem.date ? ` · ${lightboxItem.date}` : ""}
                </div>
                <h2
                  id="certificate-lightbox-title"
                  className="text-2xl font-display text-ink"
                >
                  {lightboxItem.title}
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close certificate lightbox"
                className="w-10 h-10 rounded-xs border border-hairline inline-flex items-center justify-center text-muted hover:text-ink cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 bg-canvas flex items-center justify-center max-h-[70vh] overflow-auto">
              {lightboxItem.certificateImage ? (
                <img
                  src={resolveAssetUrl(lightboxItem.certificateImage)}
                  alt={`${lightboxItem.title} certificate full view`}
                  width={960}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="max-w-full max-h-[62vh] object-contain rounded-xs border border-hairline"
                />
              ) : (
                <div className="py-14 px-6 text-center space-y-2 border border-hairline bg-surface rounded-xs max-w-lg">
                  <div className="text-xs font-mono text-ember">
                    [ADD: Certificate image not uploaded yet]
                  </div>
                  <p className="text-sm text-muted leading-relaxed">
                    {lightboxItem.description}
                  </p>
                </div>
              )}
            </div>

            <div className="px-6 py-4 border-t border-hairline flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
              <span className="text-muted">{lightboxItem.organization}</span>
              {isRealExternalLink(lightboxItem.credentialLink) && (
                <a
                  href={lightboxItem.credentialLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-accent-text hover:underline"
                >
                  <span>Verify credential</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      <NextPageStrip
        kicker="FINAL CHAPTER"
        title="Contact & Engineering Collaboration"
        description="Reach out for software development internships, project collaborations, or technical discussions."
        to="/contact"
        ctaLabel="Continue to Contact"
      />
    </div>
  );
};

export default AchievementsPage;
