export interface SchoolResult {
  level: string;
  board: string;
  percentage: number;
  year: string | null;
}

export interface SemesterResult {
  semester: number;
  sgpa: number | null;
  label: string;
}

export interface CompletedSemesterResult extends SemesterResult {
  sgpa: number;
}

export interface AcademicData {
  institution: string;
  program: string;
  scale: number;
  cgpa: number;
  cgpaLabel: string;
  semesters: SemesterResult[];
  school: SchoolResult[];
  gradeCardUrl: string;
}

export const academics: AcademicData = {
  institution: "KIIT",
  program: "B.Tech in Computer Science and Engineering (Core)",
  scale: 10,
  // Entered manually: cumulative CGPA cannot be computed accurately without credit weights.
  cgpa: 9.1,
  cgpaLabel: "CGPA after 1st year",
  semesters: [
    { semester: 1, sgpa: 8.8, label: "Semester 1" },
    { semester: 2, sgpa: 9.38, label: "Semester 2" },
  ],
  school: [
    { level: "Class 10", board: "ICSE", percentage: 96.8, year: null },
    { level: "Class 12", board: "CBSE", percentage: 87, year: null },
  ],
  gradeCardUrl: "",
};

/**
 * Formats a percentage without unnecessary trailing zeros (96.8 -> "96.8%", 87 -> "87%").
 */
export function formatPercent(n: number): string {
  if (!Number.isFinite(n)) return "";
  return Number.isInteger(n) ? `${n}%` : `${Number(n.toFixed(2))}%`;
}

/**
 * Returns semesters with a numeric SGPA (future semesters with `sgpa: null` are excluded),
 * ordered ascending by semester number.
 */
export function getCompletedSemesters(
  semesters: SemesterResult[]
): CompletedSemesterResult[] {
  return semesters
    .filter(
      (entry): entry is CompletedSemesterResult =>
        entry.sgpa !== null && Number.isFinite(entry.sgpa)
    )
    .sort((a, b) => a.semester - b.semester);
}

/**
 * Returns the most recent semester with a numeric SGPA, or null if none exist.
 */
export function getLatestCompleted(
  semesters: SemesterResult[]
): CompletedSemesterResult | null {
  const completed = getCompletedSemesters(semesters);
  return completed.length > 0 ? completed[completed.length - 1] : null;
}

/**
 * Returns the SGPA difference between the last two completed semesters,
 * rounded to 2 decimal places (e.g. 9.38 - 8.8 = 0.58), or null if fewer than two exist.
 */
export function getTrend(semesters: SemesterResult[]): number | null {
  const completed = getCompletedSemesters(semesters);
  if (completed.length < 2) return null;
  const previous = completed[completed.length - 2];
  const latest = completed[completed.length - 1];
  return Math.round((latest.sgpa - previous.sgpa) * 100) / 100;
}

/**
 * Formats a concise school board result sentence (e.g. "ICSE Class 10: 96.8%.").
 */
export function formatSchoolSentence(
  level: string,
  data: AcademicData = academics
): string {
  const entry = data.school.find((item) => item.level === level);
  if (!entry) return "";
  return `${entry.board} ${entry.level}: ${formatPercent(entry.percentage)}.`;
}

/**
 * Formats a human-readable list of completed semester SGPAs for prose summaries.
 */
export function formatSemesterSummary(
  semesters: SemesterResult[] = academics.semesters
): string {
  const completed = getCompletedSemesters(semesters);
  if (completed.length === 0) return "";
  const parts = completed.map((s) => `${s.label} SGPA ${s.sgpa}`);
  if (parts.length === 1) return parts[0];
  if (parts.length === 2) return `${parts[0]} and ${parts[1]}`;
  return `${parts.slice(0, -1).join(", ")}, and ${parts[parts.length - 1]}`;
}

/**
 * Builds the concise sentence appended to the KIIT B.Tech education and timeline entries.
 */
export function formatAcademicSentence(data: AcademicData = academics): string {
  const completed = getCompletedSemesters(data.semesters);
  if (completed.length === 0) return "";
  const scores = completed.map((s) => `${s.sgpa}`);
  const formattedScores =
    scores.length === 1
      ? scores[0]
      : scores.length === 2
        ? `${scores[0]} and ${scores[1]}`
        : `${scores.slice(0, -1).join(", ")}, and ${scores[scores.length - 1]}`;
  return `CGPA ${data.cgpa} after the first year (SGPA ${formattedScores}).`;
}
