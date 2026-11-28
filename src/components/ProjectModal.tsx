import React, { useEffect, useState } from "react";
import { X, Github, ArrowUpRight, Layers, SlidersHorizontal } from "lucide-react";
import { ProjectEntry } from "../data/projects";

interface ProjectModalProps {
  project: ProjectEntry | null;
  onClose: () => void;
  onEditInStudio: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onEditInStudio,
}) => {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0F1A] text-slate-900 dark:text-slate-100 shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-mono tabular-nums text-blue-600 dark:text-blue-400 font-semibold">
              {project.index}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.status}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project detail view"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* High-res Image Viewer */}
        <div className="relative aspect-16/9 w-full bg-slate-950 overflow-hidden border-b border-slate-200 dark:border-slate-800">
          {!imageError && project.image ? (
            <img
              src={project.image}
              alt={`${project.title} full preview`}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-10 bg-linear-to-br from-slate-900 to-blue-950 text-white">
              <Layers className="w-12 h-12 text-blue-400 mb-3" />
              <span className="font-display text-xl font-bold">{project.title}</span>
            </div>
          )}
        </div>

        {/* Detailed Project Breakdown */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3
                id="modal-project-title"
                className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white"
              >
                {project.title}
              </h3>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">
                {project.technologies.join(" · ")}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-blue-500 transition-colors whitespace-nowrap shrink-0"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>View Source</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target={project.liveUrl.startsWith("#") ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  onClick={() => {
                    if (project.liveUrl.startsWith("#")) onClose();
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Live Demonstration</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4 border-t border-slate-200 dark:border-slate-800">
            <div className="md:col-span-7 space-y-3">
              <h4 className="text-sm font-semibold text-slate-950 dark:text-white">
                Architectural Overview
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {project.detailedOverview}
              </p>
            </div>

            <div className="md:col-span-5 space-y-3">
              <h4 className="text-sm font-semibold text-slate-950 dark:text-white">
                Key Implementation Notes
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {project.architectureHighlights.map((item, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs text-blue-600 dark:text-blue-400 mt-0.5">
                      0{index + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>All project descriptions, URLs, and statuses are customizable.</span>
            <button
              type="button"
              onClick={() => {
                onClose();
                onEditInStudio();
              }}
              className="inline-flex items-center gap-1.5 font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Edit Project Details</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
