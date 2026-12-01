import React, { createContext, useContext, useState, useEffect } from "react";
import { PersonalData, defaultPersonalData } from "../data/personal";
import { SkillCategory, defaultSkillCategories } from "../data/skills";
import { ProjectEntry, defaultProjects } from "../data/projects";
import { TimelineItem, AchievementItem, defaultTimeline, defaultAchievements } from "../data/achievements";
import { CodingStatCardData, defaultCodingStats } from "../data/codingStats";
import { EducationEntry, defaultEducationHistory } from "../data/education";

interface PortfolioDataContextType {
  personal: PersonalData;
  skillCategories: SkillCategory[];
  projects: ProjectEntry[];
  timeline: TimelineItem[];
  achievements: AchievementItem[];
  codingStats: CodingStatCardData[];
  educationHistory: EducationEntry[];
  updatePersonal: (next: PersonalData) => void;
  updateSkillCategories: (next: SkillCategory[]) => void;
  updateProjects: (next: ProjectEntry[]) => void;
  updateTimeline: (next: TimelineItem[]) => void;
  updateAchievements: (next: AchievementItem[]) => void;
  updateCodingStats: (next: CodingStatCardData[]) => void;
  updateEducationHistory: (next: EducationEntry[]) => void;
  resetAllData: () => void;
  isStudioOpen: boolean;
  setIsStudioOpen: (open: boolean) => void;
  /**
   * Content Studio edits are stored locally in the visitor's browser (localStorage).
   * Studio buttons and modal are hidden from public visitors unless running in
   * local development (`import.meta.env.DEV`) or when `?studio=1` is in the URL.
   */
  canUseStudio: boolean;
}

const STORAGE_KEY = "aarush_roy_portfolio_data_v12";

export function isContentStudioEnabled(): boolean {
  if (import.meta.env.DEV) return true;
  if (typeof window !== "undefined") {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get("studio") === "1";
    } catch {
      return false;
    }
  }
  return false;
}

const PortfolioDataContext = createContext<PortfolioDataContextType | undefined>(undefined);

export const PortfolioDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [personal, setPersonal] = useState<PersonalData>(defaultPersonalData);
  const [skillCategories, setSkillCategories] = useState<SkillCategory[]>(defaultSkillCategories);
  const [projects, setProjects] = useState<ProjectEntry[]>(defaultProjects);
  const [timeline, setTimeline] = useState<TimelineItem[]>(defaultTimeline);
  const [achievements, setAchievements] = useState<AchievementItem[]>(defaultAchievements);
  const [codingStats, setCodingStats] = useState<CodingStatCardData[]>(defaultCodingStats);
  const [educationHistory, setEducationHistory] = useState<EducationEntry[]>(defaultEducationHistory);
  const [isStudioOpen, setIsStudioOpen] = useState(false);
  const [canUseStudio] = useState<boolean>(() => isContentStudioEnabled());

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.personal) setPersonal(parsed.personal);
        if (parsed.skillCategories) setSkillCategories(parsed.skillCategories);
        if (parsed.projects) setProjects(parsed.projects);
        if (parsed.timeline) setTimeline(parsed.timeline);
        if (parsed.achievements) setAchievements(parsed.achievements);
        if (parsed.codingStats) setCodingStats(parsed.codingStats);
        if (parsed.educationHistory) setEducationHistory(parsed.educationHistory);
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const persist = (nextState: {
    personal: PersonalData;
    skillCategories: SkillCategory[];
    projects: ProjectEntry[];
    timeline: TimelineItem[];
    achievements: AchievementItem[];
    codingStats: CodingStatCardData[];
    educationHistory: EducationEntry[];
  }) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    } catch {
      // Ignore storage write errors
    }
  };

  const updatePersonal = (next: PersonalData) => {
    setPersonal(next);
    persist({
      personal: next,
      skillCategories,
      projects,
      timeline,
      achievements,
      codingStats,
      educationHistory,
    });
  };

  const updateSkillCategories = (next: SkillCategory[]) => {
    setSkillCategories(next);
    persist({
      personal,
      skillCategories: next,
      projects,
      timeline,
      achievements,
      codingStats,
      educationHistory,
    });
  };

  const updateProjects = (next: ProjectEntry[]) => {
    setProjects(next);
    persist({
      personal,
      skillCategories,
      projects: next,
      timeline,
      achievements,
      codingStats,
      educationHistory,
    });
  };

  const updateTimeline = (next: TimelineItem[]) => {
    setTimeline(next);
    persist({
      personal,
      skillCategories,
      projects,
      timeline: next,
      achievements,
      codingStats,
      educationHistory,
    });
  };

  const updateAchievements = (next: AchievementItem[]) => {
    setAchievements(next);
    persist({
      personal,
      skillCategories,
      projects,
      timeline,
      achievements: next,
      codingStats,
      educationHistory,
    });
  };

  const updateCodingStats = (next: CodingStatCardData[]) => {
    setCodingStats(next);
    persist({
      personal,
      skillCategories,
      projects,
      timeline,
      achievements,
      codingStats: next,
      educationHistory,
    });
  };

  const updateEducationHistory = (next: EducationEntry[]) => {
    setEducationHistory(next);
    persist({
      personal,
      skillCategories,
      projects,
      timeline,
      achievements,
      codingStats,
      educationHistory: next,
    });
  };

  const resetAllData = () => {
    setPersonal(defaultPersonalData);
    setSkillCategories(defaultSkillCategories);
    setProjects(defaultProjects);
    setTimeline(defaultTimeline);
    setAchievements(defaultAchievements);
    setCodingStats(defaultCodingStats);
    setEducationHistory(defaultEducationHistory);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <PortfolioDataContext.Provider
      value={{
        personal,
        skillCategories,
        projects,
        timeline,
        achievements,
        codingStats,
        educationHistory,
        updatePersonal,
        updateSkillCategories,
        updateProjects,
        updateTimeline,
        updateAchievements,
        updateCodingStats,
        updateEducationHistory,
        resetAllData,
        isStudioOpen: canUseStudio && isStudioOpen,
        setIsStudioOpen,
        canUseStudio,
      }}
    >
      {children}
    </PortfolioDataContext.Provider>
  );
};

export function usePortfolioData() {
  const ctx = useContext(PortfolioDataContext);
  if (!ctx) {
    throw new Error("usePortfolioData must be used within a PortfolioDataProvider");
  }
  return ctx;
}
