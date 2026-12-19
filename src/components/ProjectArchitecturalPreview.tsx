import React, { useEffect, useState } from "react";
import { GitHubRepository } from "../types/github";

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

export function getProjectHostname(repo: Pick<GitHubRepository, "verifiedLiveUrl" | "homepage" | "html_url">): string {
  const candidate = repo.verifiedLiveUrl || repo.homepage || repo.html_url;
  if (!candidate) return "github.com";
  try {
    return new URL(candidate).hostname.replace(/^www\./i, "");
  } catch {
    return "github.com";
  }
}

interface ProjectArchitecturalPreviewProps {
  repo: GitHubRepository;
  displayIndex?: string;
  loading?: "lazy" | "eager";
}

export const ProjectArchitecturalPreview: React.FC<
  ProjectArchitecturalPreviewProps
> = ({ repo, loading = "lazy" }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    setImageFailed(false);
    setImageLoaded(false);
  }, [repo.full_name, repo.previewImage]);

  const activeImageSrc = !imageFailed
    ? resolveAssetUrl(repo.previewImage)
    : undefined;

  const hostname = getProjectHostname(repo);

  return (
    <div className="relative w-full aspect-16/9 overflow-hidden bg-canvas text-ink">
      {activeImageSrc ? (
        <img
          src={activeImageSrc}
          alt={`${repo.displayTitle} preview`}
          width={1280}
          height={720}
          referrerPolicy="no-referrer"
          loading={loading}
          decoding="async"
          data-loaded={imageLoaded ? "true" : "false"}
          onLoad={() => setImageLoaded(true)}
          onError={() => {
            setImageFailed(true);
            setImageLoaded(false);
          }}
          className="photo-reveal-img absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="w-full h-full p-6 flex flex-col items-center justify-center text-center bg-warm-surface-gradient relative overflow-hidden select-none">
          <span className="font-mono text-xs sm:text-sm text-ink font-medium tracking-tight truncate max-w-full">
            {hostname}
          </span>
          <span className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            Preview coming soon
          </span>
        </div>
      )}
    </div>
  );
};
