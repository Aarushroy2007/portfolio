import React, { useState, useRef } from "react";
import { ArrowUpRight, Github, Layers } from "lucide-react";
import { ProjectEntry } from "../data/projects";
import { useCursorTarget } from "./CursorFloatingTarget";

interface ProjectCardProps {
  project: ProjectEntry;
  index?: number;
  onSelect: (project: ProjectEntry) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index = 0,
  onSelect,
}) => {
  const [imageError, setImageError] = useState(false);
  const cardRef = useRef<HTMLElement>(null);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});

  const isAlternatingReverse = index % 2 === 1;
  const shortTitle = project.title.split(/[—(]/)[0].trim().split(/\s+/).slice(0, 2).join(" ");
  const cursorTargetProps = useCursorTarget(shortTitle ? `Open ${shortTitle}` : "View project");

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
      transform: `perspective(1200px) rotateX(${(-y * 1.4).toFixed(2)}deg) rotateY(${(x * 1.4).toFixed(2)}deg)`,
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({});
  };

  const handleCardSurfaceClick = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement | null;
    if (target && target.closest('[data-cursor="none"], a, button')) {
      return;
    }
    onSelect(project);
  };

  return (
    <article
      ref={cardRef}
      data-gsap-reveal
      {...cursorTargetProps}
      onClick={handleCardSurfaceClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={tiltStyle}
      className="group relative w-full min-w-0 rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white dark:bg-[#0B0F1A] overflow-hidden transition-all duration-200 hover:border-blue-500/60 dark:hover:border-blue-500/60 flex flex-col lg:grid lg:grid-cols-12 lg:items-stretch focus-within:ring-2 focus-within:ring-[#2557d6] dark:focus-within:ring-[#4f7cff]"
    >
      {/* Image Preview Slot with Zero-Broken-Image Fallback */}
      <div
        onClick={() => onSelect(project)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(project);
          }
        }}
        aria-label={`Inspect ${project.title} architecture and case study`}
        className={`relative overflow-hidden bg-slate-900 border-b lg:border-b-0 border-slate-200/80 dark:border-slate-800/80 aspect-16/10 lg:aspect-auto lg:h-full min-h-[240px] lg:col-span-7 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#4f7cff] ${
          isAlternatingReverse ? "lg:order-2 lg:border-l" : "lg:order-1 lg:border-r"
        }`}
      >
        {!imageError && project.image ? (
          <img
            src={project.image}
            alt={`${project.title} — ${project.category} preview`}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full min-h-[240px] flex flex-col items-center justify-center p-8 bg-linear-to-br from-slate-900 via-[#0d1424] to-blue-950 text-slate-300">
            <Layers className="w-10 h-10 text-blue-400 mb-3 opacity-80" />
            <span className="font-display text-lg font-semibold text-white">
              {project.title}
            </span>
            <span className="text-xs text-slate-400 mt-1">{project.category}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-200" />
        <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-slate-200 font-medium">
          <span className="font-mono tabular-nums">
            {project.index} · {project.category}
          </span>
          <span className="inline-flex items-center gap-1 text-white group-hover:translate-x-0.5 transition-transform">
            Inspect Case Study <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>

      {/* Content Column */}
      <div
        className={`p-6 sm:p-8 flex flex-col justify-between lg:col-span-5 min-w-0 ${
          isAlternatingReverse ? "lg:order-1" : "lg:order-2"
        }`}
      >
        <div>
          {/* Unboxed clean metadata with typographic separators (Zero-Pill Discipline) */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-3">
            <span className="font-mono tabular-nums text-blue-600 dark:text-blue-400 font-medium">
              {project.index}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.status}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
          </div>

          <h3 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="text-left focus-visible:outline-2 focus-visible:outline-blue-500"
            >
              {project.title}
            </button>
          </h3>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
            {project.shortDescription}
          </p>
        </div>

        <div className="pt-5 border-t border-slate-200/80 dark:border-slate-800/80">
          {/* Clean unboxed technology stack separated by middle dots */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-slate-500 dark:text-slate-400 mb-5">
            {project.technologies.map((tech, idx) => (
              <React.Fragment key={tech}>
                <span>{tech}</span>
                {idx < project.technologies.length - 1 && (
                  <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              data-cursor="none"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(project);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Architecture Details</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <div className="flex items-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-400">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="none"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Repository</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target={project.liveUrl.startsWith("#") ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  data-cursor="none"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};
