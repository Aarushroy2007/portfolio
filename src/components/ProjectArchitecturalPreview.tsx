import React, { useEffect, useState } from "react";
import { ArrowUpRight, Globe, Terminal } from "lucide-react";
import { GitHubRepository } from "../types/github";
import { inferProjectDomainCategory } from "../data/featuredProjects";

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

function getHostname(url: string | null): string {
  if (!url) return "";
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

interface ProjectArchitecturalPreviewProps {
  repo: GitHubRepository;
  displayIndex: string;
  loading?: "lazy" | "eager";
}

function renderBespokeDomainSchematic(repo: GitHubRepository) {
  const key = repo.full_name.toLowerCase();

  // 1. Mausam — Smart Weather Intelligence Platform (Rikverse/SIH)
  if (key === "rikverse/sih") {
    return (
      <div className="my-auto py-4 space-y-3">
        <div className="flex items-center justify-between text-[11px] font-mono text-muted">
          <span>MAUSAM · MULTI-PARAMETER TELEMETRY</span>
          <span className="text-accent-text">INDIA SVG MAP + RECHARTS</span>
        </div>

        <div className="grid grid-cols-3 gap-2 font-mono text-xs">
          {[
            { label: "WEATHER & AQI", detail: "Regional Air Quality" },
            { label: "UV & POLLEN", detail: "Solar & Bio-Index" },
            { label: "TIDES & SOIL", detail: "Marine & Moisture" },
          ].map((panel) => (
            <div
              key={panel.label}
              className="p-2.5 rounded-xs border border-hairline bg-surface/85 space-y-1"
            >
              <div className="text-[10px] text-accent-text font-semibold truncate">
                {panel.label}
              </div>
              <div className="text-[11px] text-ink truncate">{panel.detail}</div>
            </div>
          ))}
        </div>

        {/* Atmospheric Wave & Geospatial Contour SVG */}
        <div className="p-3 rounded-xs border border-hairline bg-surface/75">
          <svg
            viewBox="0 0 360 72"
            className="w-full h-14 overflow-visible"
            aria-hidden="true"
          >
            <line
              x1="0"
              y1="18"
              x2="360"
              y2="18"
              stroke="var(--border-hairline)"
              strokeDasharray="3 5"
            />
            <line
              x1="0"
              y1="36"
              x2="360"
              y2="36"
              stroke="var(--border-hairline)"
              strokeDasharray="3 5"
            />
            <line
              x1="0"
              y1="54"
              x2="360"
              y2="54"
              stroke="var(--border-hairline)"
              strokeDasharray="3 5"
            />
            <path
              d="M 0 52 C 45 48, 70 20, 120 26 C 170 32, 200 12, 250 18 C 295 24, 325 42, 360 22"
              fill="none"
              stroke="var(--text-accent)"
              strokeWidth="2"
            />
            <path
              d="M 0 60 C 55 44, 95 56, 150 40 C 205 24, 245 46, 300 34 C 330 28, 345 36, 360 30"
              fill="none"
              stroke="var(--text-ink)"
              strokeWidth="1.25"
              strokeDasharray="4 4"
              opacity="0.65"
            />
            <circle cx="120" cy="26" r="3.5" fill="var(--text-accent)" />
            <circle cx="250" cy="18" r="3.5" fill="var(--text-accent)" />
            <circle cx="360" cy="22" r="3.5" fill="var(--text-accent)" />
          </svg>
        </div>
      </div>
    );
  }

  // 2. Athenaeum Digital Library System (Aarushroy2007/DIGITAL-LIBRARY)
  if (key === "aarushroy2007/digital-library") {
    return (
      <div className="my-auto py-4 space-y-2.5 font-mono text-xs">
        <div className="flex items-center justify-between text-[11px] text-muted">
          <span>ATHENAEUM · CATALOG & CIRCULATION LEDGER</span>
          <span className="text-accent-text">READING ROOM + CONSOLE</span>
        </div>

        <div className="rounded-xs border border-hairline bg-surface/85 divide-y divide-hairline">
          {[
            {
              code: "ACC-01",
              module: "Catalog Search & Physical Accession Tracking",
              mode: "INDEXED",
            },
            {
              code: "CIR-02",
              module: "Patron Loans, Reservations & Holds Queue",
              mode: "ACTIVE",
            },
            {
              code: "RDR-03",
              module: "Distraction-Free Digital Reading Room",
              mode: "READER",
            },
          ].map((row) => (
            <div
              key={row.code}
              className="px-3 py-2 flex items-center justify-between gap-3 text-[11px]"
            >
              <span className="text-accent-text font-semibold shrink-0">
                {row.code}
              </span>
              <span className="text-ink truncate flex-1">{row.module}</span>
              <span className="text-muted shrink-0">{row.mode}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 3. Remix AI Concept Lab — Recurrent Latent Reasoning & BDH (Rikverse/Data-forge)
  if (key === "rikverse/data-forge") {
    return (
      <div className="my-auto py-4 space-y-3 font-mono text-xs">
        <div className="flex items-center justify-between text-[11px] text-muted">
          <span>CONCEPT LAB · RECURRENT LATENT REASONING</span>
          <span className="text-accent-text">BDH / BDH-CQ · KATEX</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="p-3 rounded-xs border border-hairline bg-surface/85 space-y-1.5">
            <div className="text-[10px] text-accent-text font-semibold">
              LATENT RECURRENCE CELL
            </div>
            <div className="font-display italic text-lg text-ink leading-tight">
              h(t) = Φ(W · h(t−1) + U · x(t))
            </div>
            <div className="text-[11px] text-muted">
              KaTeX state equation & step simulation
            </div>
          </div>

          <div className="p-3 rounded-xs border border-hairline bg-surface/85 space-y-1.5">
            <div className="text-[10px] text-accent-text font-semibold">
              DRAGON HATCHLING (BDH-CQ)
            </div>
            <div className="text-xs text-ink">
              Interactive notebook cells, state probes & concept quizzes
            </div>
            <div className="pt-1 flex items-center gap-1.5">
              <span className="h-1.5 flex-1 bg-accent rounded-xs" />
              <span className="h-1.5 flex-1 bg-ink/60 rounded-xs" />
              <span className="h-1.5 flex-1 bg-ember/70 rounded-xs" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 4. AI Agent Workflow Platform (Aarushroy2007/WCC-coders)
  if (key === "aarushroy2007/wcc-coders") {
    return (
      <div className="my-auto py-4 space-y-2.5 font-mono text-xs">
        <div className="flex items-center justify-between text-[11px] text-muted">
          <span>AUTONOMY WITH ACCOUNTABILITY</span>
          <span className="text-accent-text">HUMAN-IN-THE-LOOP</span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[
            { step: "01", title: "Task Reasoning", state: "Transparent Trace" },
            { step: "02", title: "Human Checkpoint", state: "Approval Gate" },
            { step: "03", title: "Verified Action", state: "Controlled Run" },
          ].map((node) => (
            <div
              key={node.step}
              className="p-2.5 rounded-xs border border-hairline bg-surface/85 space-y-1"
            >
              <div className="text-[10px] text-accent-text font-semibold">
                STEP {node.step}
              </div>
              <div className="text-xs text-ink font-semibold truncate">
                {node.title}
              </div>
              <div className="text-[10px] text-muted truncate">{node.state}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 5. Operon — Multi-Agent Autonomous Operations Platform (Rikverse/operon)
  if (key === "rikverse/operon") {
    return (
      <div className="my-auto py-4 space-y-2.5 font-mono text-xs">
        <div className="flex items-center justify-between text-[11px] text-muted">
          <span>OPERON · MULTI-AGENT GOVERNANCE</span>
          <span className="text-accent-text">RECHARTS + JSZIP</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            { dept: "SUPPORT", scope: "Triage & SLA" },
            { dept: "FINANCE", scope: "Audit & Ledger" },
            { dept: "HR", scope: "Onboarding" },
            { dept: "OPERATIONS", scope: "Dispatch" },
          ].map((lane) => (
            <div
              key={lane.dept}
              className="p-2.5 rounded-xs border border-hairline bg-surface/85 space-y-1"
            >
              <div className="text-[10px] text-accent-text font-semibold">
                {lane.dept}
              </div>
              <div className="text-[11px] text-ink truncate">{lane.scope}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 6. CodeLens — Developer Code Comprehension & Debugging App (Rikverse/tiral)
  if (key === "rikverse/tiral") {
    return (
      <div className="my-auto py-4 space-y-2.5 font-mono text-xs">
        <div className="flex items-center justify-between text-[11px] text-muted">
          <span>CODELENS · LINE-BY-LINE COMPREHENSION</span>
          <span className="text-accent-text">ROOT-CAUSE DIAGNOSTICS</span>
        </div>

        <div className="rounded-xs border border-hairline bg-surface/85 p-3 space-y-1.5 text-[11px]">
          <div className="flex items-center justify-between gap-2 text-muted">
            <span>01 · AST & Syntax Inspection</span>
            <span className="text-accent-text">Line-by-Line Walkthrough</span>
          </div>
          <div className="flex items-center justify-between gap-2 text-ink">
            <span>02 · Logic Error Root-Cause Analysis</span>
            <span className="text-muted">Guided Explanation</span>
          </div>
          <div className="flex items-center justify-between gap-2 text-muted">
            <span>03 · JSZip Workspace Archive Export</span>
            <span className="text-ink">Client-Side Bundle</span>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

export const ProjectArchitecturalPreview: React.FC<
  ProjectArchitecturalPreviewProps
> = ({ repo, displayIndex, loading = "lazy" }) => {
  const [primaryFailed, setPrimaryFailed] = useState(false);
  const [fallbackFailed, setFallbackFailed] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    setPrimaryFailed(false);
    setFallbackFailed(false);
    setImageLoaded(false);
  }, [repo.full_name, repo.previewImage, repo.fallbackPreviewImage]);

  const activeImageSrc = !primaryFailed
    ? resolveAssetUrl(repo.previewImage)
    : !fallbackFailed &&
        repo.fallbackPreviewImage &&
        repo.fallbackPreviewImage !== repo.previewImage
      ? resolveAssetUrl(repo.fallbackPreviewImage)
      : undefined;

  const isLive = repo.category === "LIVE" && Boolean(repo.verifiedLiveUrl);
  const domainCategory = inferProjectDomainCategory(repo);
  const customSchematic = renderBespokeDomainSchematic(repo);

  return (
    <div className="relative w-full h-full overflow-hidden bg-canvas text-ink">
      {activeImageSrc ? (
        <>
          <img
            src={activeImageSrc}
            alt={`${repo.displayTitle} preview`}
            width={960}
            height={536}
            referrerPolicy="no-referrer"
            loading={loading}
            decoding="async"
            data-loaded={imageLoaded ? "true" : "false"}
            onLoad={() => setImageLoaded(true)}
            onError={() => {
              if (!primaryFailed) {
                setPrimaryFailed(true);
                setImageLoaded(false);
              } else {
                setFallbackFailed(true);
              }
            }}
            className="photo-reveal-img absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 to-transparent"
          />
          <div className="absolute top-3 left-3 px-2.5 py-1 bg-canvas/92 border border-hairline text-xs font-mono text-ink flex items-center gap-2">
            <span className="text-accent-text font-semibold tabular-nums">
              {displayIndex}
            </span>
            <span aria-hidden="true">·</span>
            <span>{domainCategory}</span>
          </div>
        </>
      ) : (
        <div className="w-full h-full p-5 sm:p-7 flex flex-col justify-between bg-canvas text-ink relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-warm-surface-gradient pointer-events-none"
          />

          {/* Top Frame Bar */}
          <div className="relative flex items-center justify-between gap-3 pb-3 border-b border-hairline text-xs font-mono">
            <div className="flex items-center gap-2 text-ink min-w-0">
              {isLive ? (
                <Globe
                  className="w-3.5 h-3.5 text-accent-text shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <Terminal
                  className="w-3.5 h-3.5 text-accent-text shrink-0"
                  aria-hidden="true"
                />
              )}
              <span className="truncate">
                {isLive ? getHostname(repo.verifiedLiveUrl) : repo.full_name}
              </span>
            </div>
            <span className="text-[11px] text-accent-text shrink-0 tabular-nums font-semibold">
              {displayIndex} · {domainCategory}
            </span>
          </div>

          {/* Center Recognizable Project Presentation */}
          <div className="relative my-auto py-3 space-y-2">
            <div className="flex items-baseline justify-between gap-3">
              <div className="mono-kicker text-xs text-accent-text truncate">
                {repo.full_name}
              </div>
              <div className="font-mono text-3xl sm:text-4xl font-semibold text-muted/35 tabular-nums leading-none shrink-0">
                {displayIndex}
              </div>
            </div>

            <div className="font-display text-2xl sm:text-3xl text-ink tracking-tight leading-tight text-balance">
              {repo.displayTitle}
            </div>

            {customSchematic}
          </div>

          {/* Bottom Stack & Inspect Footer */}
          <div className="relative pt-3 border-t border-hairline flex items-center justify-between gap-3 text-[11px] font-mono text-muted">
            <span className="truncate">
              {repo.technologies.slice(0, 4).join(" · ") ||
                repo.language ||
                "Software Repository"}
            </span>
            <span className="inline-flex items-center gap-1 text-ink shrink-0 group-hover:text-accent-text group-hover:translate-x-0.5 transition-all">
              <span>VIEW PROJECT</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
