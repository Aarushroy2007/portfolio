export type CodingStatIconType =
  | "problem-solving"
  | "programming"
  | "dsa-knowledge"
  | "coding-milestones";

export interface CodingStatCardData {
  id: string;
  index: string;
  label: string;
  title: string;
  /**
   * Editable value displayed prominently on the card.
   * Defaults to real verified metrics from @Aarush2025 on LeetCode.
   */
  value: string;
  description: string;
  icon: CodingStatIconType;
  accent: "blue" | "violet";
}

export const defaultCodingStats: CodingStatCardData[] = [
  {
    id: "problems-solved",
    index: "01",
    label: "Problem Solving",
    title: "Problems Solved",
    value: "95",
    description:
      "32 Easy · 52 Medium · 11 Hard solved on LeetCode (@Aarush2025) across 215 total submissions.",
    icon: "problem-solving",
    accent: "blue",
  },
  {
    id: "core-languages",
    index: "02",
    label: "Programming",
    title: "Core Languages",
    value: "04",
    description: "Java (75 AC) · C (18 AC) · Python3 (3 AC) · JavaScript.",
    icon: "programming",
    accent: "violet",
  },
  {
    id: "topics-explored",
    index: "03",
    label: "DSA Knowledge",
    title: "Topics Explored",
    value: "29",
    description:
      "Arrays (55), Strings (24), Math (23), Hash Tables (20), Sorting (20), Dynamic Programming (13) and more.",
    icon: "dsa-knowledge",
    accent: "blue",
  },
  {
    id: "coding-milestones",
    index: "04",
    label: "Coding Milestones",
    title: "Achievements",
    value: "50 Days Badge",
    description:
      "Earned LeetCode 50 Days Badge 2026 · 54 active coding days · 12-day max streak · 56.3% acceptance rate.",
    icon: "coding-milestones",
    accent: "violet",
  },
];
