import {
  LeetCodeProfileData,
  VERIFIED_LEETCODE_SNAPSHOT,
} from "./leetcode";

export type CodingStatIconType =
  | "problem-solving"
  | "programming"
  | "dsa-knowledge"
  | "coding-milestones";

export type LeetCodeSummaryCardId =
  | "problems-solved"
  | "core-languages"
  | "topics-explored"
  | "coding-milestones";

export interface CodingStatCardData {
  id: string;
  index: string;
  label: string;
  title: string;
  /**
   * Value and description for the four LeetCode summary cards always come from
   * `deriveLeetCodeSummary(data)` so live API updates and verified snapshot data
   * never diverge from Content Studio localStorage copies. Content Studio can
   * still customize presentation fields such as `label` and `title`.
   */
  value: string;
  description: string;
  icon: CodingStatIconType;
  accent: "blue" | "violet";
}

export type CodingStatCardTemplate = Omit<
  CodingStatCardData,
  "value" | "description"
> &
  Partial<Pick<CodingStatCardData, "value" | "description">>;

const templates: CodingStatCardTemplate[] = [
  {
    id: "problems-solved",
    index: "01",
    label: "Problem Solving",
    title: "Problems Solved",
    icon: "problem-solving",
    accent: "blue",
  },
  {
    id: "core-languages",
    index: "02",
    label: "Programming",
    title: "Core Languages",
    icon: "programming",
    accent: "violet",
  },
  {
    id: "topics-explored",
    index: "03",
    label: "DSA Knowledge",
    title: "Topics Explored",
    icon: "dsa-knowledge",
    accent: "blue",
  },
  {
    id: "coding-milestones",
    index: "04",
    label: "Coding Milestones",
    title: "Achievements",
    icon: "coding-milestones",
    accent: "violet",
  },
];

export function leetCodeSolvedIn(
  data: LeetCodeProfileData,
  languageName: string
): number {
  const normalized = languageName.trim().toLowerCase();
  const found = data.languages.find(
    (lang) => lang.languageName.trim().toLowerCase() === normalized
  );
  return found ? found.problemsSolved : 0;
}

export function deriveLeetCodeSummary(
  data: LeetCodeProfileData
): Record<LeetCodeSummaryCardId, { value: string; description: string }> {
  const sortedLanguages = [...data.languages].sort(
    (a, b) => b.problemsSolved - a.problemsSolved
  );
  const languagesDescription =
    sortedLanguages.length > 0
      ? `${sortedLanguages
          .map((lang) => `${lang.languageName} (${lang.problemsSolved} AC)`)
          .join(" · ")}.`
      : "No accepted solutions yet.";

  const sortedTopics = [...data.topTopics].sort(
    (a, b) => b.problemsSolved - a.problemsSolved
  );
  const topSixTopics = sortedTopics
    .slice(0, 6)
    .map((topic) => `${topic.tagName} (${topic.problemsSolved})`)
    .join(", ");
  const topicsDescription =
    sortedTopics.length === 0
      ? "No topics explored yet."
      : sortedTopics.length > 6
        ? `${topSixTopics} and more.`
        : `${topSixTopics}.`;

  const firstBadge = data.badges[0]?.displayName;
  const activeDaysCount = data.activeDays ?? 0;
  const milestoneValue = firstBadge || `${activeDaysCount} Active Days`;

  const milestoneParts: string[] = [];
  if (firstBadge) {
    milestoneParts.push(`Earned LeetCode ${firstBadge}`);
  }
  if (data.activeDays !== null) {
    milestoneParts.push(`${data.activeDays} active coding days`);
  }
  if (data.maxStreak !== null) {
    milestoneParts.push(`${data.maxStreak}-day max streak`);
  }
  if (data.acceptanceRate !== null) {
    milestoneParts.push(`${data.acceptanceRate.toFixed(1)}% acceptance rate`);
  }
  const milestoneDescription =
    milestoneParts.length > 0 ? `${milestoneParts.join(" · ")}.` : "";

  return {
    "problems-solved": {
      value: String(data.totalSolved),
      description: `${data.easySolved} Easy · ${data.mediumSolved} Medium · ${data.hardSolved} Hard solved on LeetCode (@${data.username}) across ${data.totalSubmissions} total submissions.`,
    },
    "core-languages": {
      value: String(data.languages.length).padStart(2, "0"),
      description: languagesDescription,
    },
    "topics-explored": {
      value: String(data.topTopics.length),
      description: topicsDescription,
    },
    "coding-milestones": {
      value: milestoneValue,
      description: milestoneDescription,
    },
  };
}

/**
 * Content Studio can still edit labels and titles, but the values and descriptions
 * of the four LeetCode cards always come from `deriveLeetCodeSummary(data)`.
 */
export function buildCodingStatCards(
  data: LeetCodeProfileData,
  base: CodingStatCardTemplate[] = templates
): CodingStatCardData[] {
  const summary = deriveLeetCodeSummary(data);
  const sourceCards = base.length > 0 ? base : templates;

  return sourceCards.map((card) => {
    if (card.id in summary) {
      const derived = summary[card.id as LeetCodeSummaryCardId];
      return {
        ...card,
        value: derived.value,
        description: derived.description,
      };
    }

    return {
      ...card,
      value: card.value ?? "",
      description: card.description ?? "",
    };
  });
}

export const defaultCodingStats: CodingStatCardData[] = buildCodingStatCards(
  VERIFIED_LEETCODE_SNAPSHOT,
  templates
);
