import React, { useState } from "react";
import { X, RotateCcw, Download, Check, Plus, Trash2 } from "lucide-react";
import { usePortfolioData } from "../hooks/usePortfolioData";

export const ContentStudioModal: React.FC = () => {
  const {
    personal,
    skillCategories,
    projects,
    achievements,
    codingStats,
    educationHistory,
    updatePersonal,
    updateSkillCategories,
    updateProjects,
    updateAchievements,
    updateCodingStats,
    updateEducationHistory,
    resetAllData,
    isStudioOpen,
    setIsStudioOpen,
    canUseStudio,
  } = usePortfolioData();

  const [activeTab, setActiveTab] = useState<
    "identity" | "education" | "projects" | "skills" | "leetcode" | "coding" | "achievements"
  >("identity");
  const [copiedJson, setCopiedJson] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  if (!canUseStudio || !isStudioOpen) return null;

  const handleExportJson = () => {
    const payload = JSON.stringify(
      { personal, educationHistory, skillCategories, projects, codingStats, achievements },
      null,
      2
    );
    navigator.clipboard?.writeText(payload);
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2500);
  };

  const handleAddBackendSkill = () => {
    const next = skillCategories.map((cat) => {
      if (cat.id !== "backend-db") return cat;
      return {
        ...cat,
        skills: [
          ...cat.skills,
          {
            id: `be-${Date.now()}`,
            name: "New Backend / Database Technology",
            context: "Describe how you use or study this technology",
            isPlaceholder: false,
          },
        ],
      };
    });
    updateSkillCategories(next);
  };

  const inputClass =
    "w-full px-3 py-2 text-sm rounded-xs border border-hairline bg-canvas text-ink";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="studio-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-canvas/85 overflow-y-auto"
      onClick={() => setIsStudioOpen(false)}
    >
      <div
        className="w-full max-w-4xl rounded-xs border border-hairline bg-surface text-ink overflow-hidden my-8 flex flex-col max-h-[88vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-hairline flex items-center justify-between gap-4">
          <div>
            <h3
              id="studio-modal-title"
              className="text-2xl font-display text-ink"
            >
              Portfolio Content Customization Studio (Local Preview)
            </h3>
            <p className="text-xs text-muted">
              Edits are stored locally in your browser (localStorage). Use &ldquo;Copy JSON Config&rdquo; to export changes to <code>src/data/</code>.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsStudioOpen(false)}
            aria-label="Close Customization Studio"
            className="inline-flex items-center justify-center w-9 h-9 rounded-xs border border-hairline text-muted hover:text-ink cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 py-2.5 border-b border-hairline bg-canvas flex flex-wrap items-center gap-1.5">
          {[
            { id: "identity", label: "Identity & Links" },
            { id: "education", label: "Education Journey" },
            { id: "projects", label: "Projects" },
            { id: "skills", label: "Backend & Skills" },
            { id: "leetcode", label: "LeetCode (@Aarush2025)" },
            { id: "coding", label: "Coding Milestones" },
            { id: "achievements", label: "Achievements" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`px-3 py-1.5 text-xs font-mono uppercase tracking-[0.08em] rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? "bg-accent text-on-accent font-semibold"
                  : "text-muted hover:text-ink"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {activeTab === "identity" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-muted mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={personal.name}
                  onChange={(e) =>
                    updatePersonal({ ...personal, name: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-muted mb-1">
                  Professional Role Headline
                </label>
                <input
                  type="text"
                  value={personal.role}
                  onChange={(e) =>
                    updatePersonal({ ...personal, role: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-muted mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={personal.email}
                  onChange={(e) =>
                    updatePersonal({ ...personal, email: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-muted mb-1">
                  GitHub Profile URL
                </label>
                <input
                  type="url"
                  value={personal.githubUrl}
                  onChange={(e) =>
                    updatePersonal({ ...personal, githubUrl: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-muted mb-1">
                  LinkedIn Profile URL
                </label>
                <input
                  type="url"
                  value={personal.linkedinUrl}
                  onChange={(e) =>
                    updatePersonal({ ...personal, linkedinUrl: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-muted mb-1">
                  LeetCode Profile URL
                </label>
                <input
                  type="url"
                  value={personal.leetcodeUrl}
                  onChange={(e) =>
                    updatePersonal({ ...personal, leetcodeUrl: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-mono text-muted mb-1">
                  Hero Summary Introduction
                </label>
                <textarea
                  rows={2}
                  value={personal.heroSummary}
                  onChange={(e) =>
                    updatePersonal({ ...personal, heroSummary: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {activeTab === "education" && (
            <div className="space-y-4">
              <p className="text-xs text-muted">
                Edit institution names, locations, durations, and academic summaries (stored in <code>src/data/education.ts</code>):
              </p>
              {educationHistory.map((edu, idx) => (
                <div
                  key={edu.id}
                  className="p-4 rounded-xs border border-hairline space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-accent-text">
                    <span>
                      {edu.index}. {edu.stageLabel} ({edu.duration})
                    </span>
                    <label className="inline-flex items-center gap-1.5 text-muted cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(edu.hidden)}
                        onChange={(e) => {
                          const next = [...educationHistory];
                          next[idx] = { ...edu, hidden: e.target.checked };
                          updateEducationHistory(next);
                        }}
                        className="rounded-xs border-hairline accent-accent"
                      />
                      <span>Hidden by default</span>
                    </label>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-mono text-muted mb-0.5">
                        Institution Name
                      </label>
                      <input
                        type="text"
                        value={edu.institution}
                        onChange={(e) => {
                          const next = [...educationHistory];
                          next[idx] = { ...edu, institution: e.target.value };
                          updateEducationHistory(next);
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono text-muted mb-0.5">
                        Location
                      </label>
                      <input
                        type="text"
                        value={edu.location}
                        onChange={(e) => {
                          const next = [...educationHistory];
                          next[idx] = { ...edu, location: e.target.value };
                          updateEducationHistory(next);
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono text-muted mb-0.5">
                        Duration
                      </label>
                      <input
                        type="text"
                        value={edu.duration}
                        onChange={(e) => {
                          const next = [...educationHistory];
                          next[idx] = { ...edu, duration: e.target.value };
                          updateEducationHistory(next);
                        }}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-muted mb-0.5">
                      Academic Summary
                    </label>
                    <textarea
                      rows={2}
                      value={edu.summary}
                      onChange={(e) => {
                        const next = [...educationHistory];
                        next[idx] = { ...edu, summary: e.target.value };
                        updateEducationHistory(next);
                      }}
                      className={inputClass}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "projects" && (
            <div className="space-y-6">
              {projects.map((proj, idx) => (
                <div
                  key={proj.id}
                  className="p-4 rounded-xs border border-hairline space-y-3"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-mono text-muted mb-1">
                        Project Title
                      </label>
                      <input
                        type="text"
                        value={proj.title}
                        onChange={(e) => {
                          const next = [...projects];
                          next[idx] = { ...proj, title: e.target.value };
                          updateProjects(next);
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-muted mb-1">
                        Development Status
                      </label>
                      <select
                        value={proj.status}
                        onChange={(e) => {
                          const next = [...projects];
                          next[idx] = {
                            ...proj,
                            status: e.target.value as typeof proj.status,
                          };
                          updateProjects(next);
                        }}
                        className={inputClass}
                      >
                        <option value="In Development">In Development</option>
                        <option value="Active Prototype">Active Prototype</option>
                        <option value="Live Release">Live Release</option>
                        <option value="Editable Placeholder">Editable Placeholder</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-muted mb-1">
                        Category
                      </label>
                      <input
                        type="text"
                        value={proj.category}
                        onChange={(e) => {
                          const next = [...projects];
                          next[idx] = { ...proj, category: e.target.value };
                          updateProjects(next);
                        }}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-muted mb-1">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      value={proj.shortDescription}
                      onChange={(e) => {
                        const next = [...projects];
                        next[idx] = {
                          ...proj,
                          shortDescription: e.target.value,
                        };
                        updateProjects(next);
                      }}
                      className={inputClass}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "skills" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted">
                  Customize Backend & Database placeholders or add newly learned technologies.
                </p>
                <button
                  type="button"
                  onClick={handleAddBackendSkill}
                  className="btn-primary cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Backend Skill</span>
                </button>
              </div>

              {skillCategories
                .filter((cat) => cat.id === "backend-db")
                .map((cat) => (
                  <div key={cat.id} className="space-y-3">
                    {cat.skills.map((skill, sIdx) => (
                      <div
                        key={skill.id}
                        className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-3 rounded-xs border border-hairline items-center"
                      >
                        <div className="sm:col-span-5">
                          <label className="block text-[11px] font-mono text-muted mb-0.5">
                            Technology Name
                          </label>
                          <input
                            type="text"
                            value={skill.name}
                            onChange={(e) => {
                              const next = skillCategories.map((c) => {
                                if (c.id !== "backend-db") return c;
                                const updatedSkills = [...c.skills];
                                updatedSkills[sIdx] = {
                                  ...skill,
                                  name: e.target.value,
                                  isPlaceholder: false,
                                };
                                return { ...c, skills: updatedSkills };
                              });
                              updateSkillCategories(next);
                            }}
                            className={inputClass}
                          />
                        </div>
                        <div className="sm:col-span-6">
                          <label className="block text-[11px] font-mono text-muted mb-0.5">
                            Application / Context
                          </label>
                          <input
                            type="text"
                            value={skill.context}
                            onChange={(e) => {
                              const next = skillCategories.map((c) => {
                                if (c.id !== "backend-db") return c;
                                const updatedSkills = [...c.skills];
                                updatedSkills[sIdx] = {
                                  ...skill,
                                  context: e.target.value,
                                };
                                return { ...c, skills: updatedSkills };
                              });
                              updateSkillCategories(next);
                            }}
                            className={inputClass}
                          />
                        </div>
                        <div className="sm:col-span-1 flex justify-end pt-4">
                          <button
                            type="button"
                            onClick={() => {
                              const next = skillCategories.map((c) => {
                                if (c.id !== "backend-db") return c;
                                return {
                                  ...c,
                                  skills: c.skills.filter((_, i) => i !== sIdx),
                                };
                              });
                              updateSkillCategories(next);
                            }}
                            aria-label="Remove skill entry"
                            className="p-1.5 text-muted hover:text-ember transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
            </div>
          )}

          {activeTab === "leetcode" && (
            <div className="space-y-5">
              <div className="p-4 rounded-xs border border-hairline space-y-3">
                <div className="text-xs font-mono text-accent-text font-semibold">
                  LeetCode Account Configuration
                </div>
                <div>
                  <label className="block text-xs font-mono text-muted mb-1">
                    LeetCode Profile URL
                  </label>
                  <input
                    type="url"
                    value={personal.leetcodeUrl}
                    onChange={(e) =>
                      updatePersonal({
                        ...personal,
                        leetcodeUrl: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-xs text-muted">
                  Customize top-level LeetCode & DSA summary cards (stored in <code>src/data/codingStats.ts</code>):
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {codingStats.map((stat, idx) => (
                    <div
                      key={stat.id}
                      className="p-4 rounded-xs border border-hairline space-y-2"
                    >
                      <div className="flex items-center justify-between text-xs font-mono text-accent-text">
                        <span>
                          {stat.index} / {stat.label}
                        </span>
                        <span>{stat.title}</span>
                      </div>
                      <input
                        type="text"
                        value={stat.value}
                        onChange={(e) => {
                          const next = [...codingStats];
                          next[idx] = { ...stat, value: e.target.value };
                          updateCodingStats(next);
                        }}
                        className={inputClass}
                      />
                      <textarea
                        rows={2}
                        value={stat.description}
                        onChange={(e) => {
                          const next = [...codingStats];
                          next[idx] = { ...stat, description: e.target.value };
                          updateCodingStats(next);
                        }}
                        className={inputClass}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "coding" && (
            <div className="space-y-4">
              <p className="text-xs text-muted">
                Update your Coding Journey metrics below:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {personal.codingJourney.metrics.map((metric, idx) => (
                  <div
                    key={metric.id}
                    className="p-4 rounded-xs border border-hairline space-y-2"
                  >
                    <label className="block text-xs font-mono text-ink">
                      {metric.label}
                    </label>
                    <input
                      type="text"
                      value={metric.value}
                      onChange={(e) => {
                        const nextMetrics = [...personal.codingJourney.metrics];
                        nextMetrics[idx] = {
                          ...metric,
                          value: e.target.value,
                          isPlaceholder: false,
                        };
                        updatePersonal({
                          ...personal,
                          codingJourney: {
                            ...personal.codingJourney,
                            metrics: nextMetrics,
                          },
                        });
                      }}
                      className={inputClass}
                    />
                    <input
                      type="text"
                      value={metric.context}
                      onChange={(e) => {
                        const nextMetrics = [...personal.codingJourney.metrics];
                        nextMetrics[idx] = {
                          ...metric,
                          context: e.target.value,
                        };
                        updatePersonal({
                          ...personal,
                          codingJourney: {
                            ...personal.codingJourney,
                            metrics: nextMetrics,
                          },
                        });
                      }}
                      className={inputClass}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "achievements" && (
            <div className="space-y-4">
              {achievements.map((ach, idx) => (
                <div
                  key={ach.id}
                  className="p-4 rounded-xs border border-hairline space-y-3"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-accent-text">
                    <span>
                      {ach.index} · {ach.category}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-mono text-muted mb-0.5">
                        Title
                      </label>
                      <input
                        type="text"
                        value={ach.title}
                        onChange={(e) => {
                          const next = [...achievements];
                          next[idx] = {
                            ...ach,
                            title: e.target.value,
                            isPlaceholder: false,
                          };
                          updateAchievements(next);
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono text-muted mb-0.5">
                        Organization / Host
                      </label>
                      <input
                        type="text"
                        value={ach.organization}
                        onChange={(e) => {
                          const next = [...achievements];
                          next[idx] = { ...ach, organization: e.target.value };
                          updateAchievements(next);
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono text-muted mb-0.5">
                        Date / Year
                      </label>
                      <input
                        type="text"
                        value={ach.date}
                        onChange={(e) => {
                          const next = [...achievements];
                          next[idx] = { ...ach, date: e.target.value };
                          updateAchievements(next);
                        }}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-muted mb-0.5">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      value={ach.description}
                      onChange={(e) => {
                        const next = [...achievements];
                        next[idx] = { ...ach, description: e.target.value };
                        updateAchievements(next);
                      }}
                      className={inputClass}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Controls */}
        <div className="px-6 py-4 border-t border-hairline bg-canvas flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="btn-secondary cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset to Defaults</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetAllData();
                    setConfirmReset(false);
                  }}
                  className="px-3 py-1.5 text-xs font-mono uppercase rounded-xs bg-ember text-canvas font-semibold cursor-pointer"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2.5 py-1.5 text-xs font-mono text-muted hover:text-ink cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleExportJson}
              className="btn-secondary cursor-pointer"
            >
              {copiedJson ? (
                <>
                  <Check className="w-3.5 h-3.5 text-accent-text" />
                  <span>Copied Data JSON</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span>Copy JSON Config</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsStudioOpen(false)}
              className="btn-primary cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
