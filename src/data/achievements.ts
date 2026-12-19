import {
  academics,
  formatAcademicSentence,
  formatPercent,
  formatSemesterSummary,
} from "./academics";

export interface TimelineItem {
  id: string;
  phase: string;
  title: string;
  subtitle: string;
  category: "Academic" | "Foundations" | "Project" | "Exploration" | "Future Goal";
  description: string;
  technologies: string[];
  isPlaceholder?: boolean;
}

export interface AchievementItem {
  id: string;
  index: string;
  category:
    | "Certifications"
    | "Academic Accomplishments"
    | "Competitions"
    | "Hackathons"
    | "Technical Achievements"
    | "Personal Milestones";
  title: string;
  organization: string;
  date: string;
  description: string;
  credentialLink?: string;
  certificateImage?: string;
  isPlaceholder: boolean;
}

export const defaultTimeline: TimelineItem[] = [
  {
    id: "tl-1",
    phase: "Phase 01 · Academic Foundation",
    title: "B.Tech in Computer Science & Engineering (Core)",
    subtitle: "Kalinga Institute of Industrial Technology (KIIT)",
    category: "Academic",
    description:
      `Embarked on formal undergraduate studies in Computer Science and Engineering, establishing a rigorous base in programming fundamentals, discrete mathematics, and computer organization. ${formatAcademicSentence()}`,
    technologies: ["C", "Programming Logic", "Computer Architecture"],
  },
  {
    id: "tl-2",
    phase: "Phase 02 · Algorithmic Discipline",
    title: "Data Structures, Algorithms & OOP Mastery",
    subtitle: "Core Computer Science Progression",
    category: "Foundations",
    description:
      "Deepened problem-solving capabilities across C, Java, and Python—focusing on memory pointers, object-oriented abstractions, trees, graphs, and complexity optimization.",
    technologies: ["Java", "Python", "Data Structures", "Algorithms", "Git"],
  },
  {
    id: "tl-3",
    phase: "Phase 03 · Interactive Web Engineering",
    title: "Modern Frontend Architecture & UI Craft",
    subtitle: "Building Roy Family Tree & Interactive Web Systems",
    category: "Project",
    description:
      "Transitioned from static web pages to dynamic component-driven applications using React, TypeScript, and modern CSS—translating complex hierarchical data into intuitive interfaces.",
    technologies: ["HTML5", "CSS3", "JavaScript", "React", "VS Code"],
  },
  {
    id: "tl-4",
    phase: "Phase 04 · AI & Workflow Systems",
    title: "Architecting FlowPilot & Intelligent Applications",
    subtitle: "AI Agents & Creative Digital Products",
    category: "Exploration",
    description:
      "Exploring the intersection of software engineering and Artificial Intelligence by developing FlowPilot—an application for workflow automation and AI-agent orchestration.",
    technologies: ["React", "TypeScript", "Python", "AI Workflows"],
  },
  {
    id: "tl-5",
    phase: "Phase 05 · Forward Horizon",
    title: "Full-Stack Scalability & Systems Engineering",
    subtitle: "Next Milestones & Industry Contributions",
    category: "Future Goal",
    description:
      "Expanding into distributed backend architectures, relational and vector databases, open-source contributions, and software engineering internships.",
    technologies: ["Full-Stack Systems", "Cloud Architecture", "Scalable AI"],
  },
];

export const defaultAchievements: AchievementItem[] = [
  {
    id: "ach-cert",
    index: "01",
    category: "Certifications",
    title: "[ADD: Certification Title]",
    organization: "[ADD: Issuing Organization — e.g. Coursera / NPTEL / AWS]",
    date: "[ADD: Year / Month]",
    description:
      "Placeholder entry for verified technical certifications in Computer Science, Web Development, or Artificial Intelligence. Click 'Customize Content' to update with real credentials.",
    credentialLink: "",
    certificateImage: "",
    isPlaceholder: true,
  },
  {
    id: "ach-acad",
    index: "02",
    category: "Academic Accomplishments",
    title: "B.Tech CSE (Core) Undergraduate Scholar",
    organization: "Kalinga Institute of Industrial Technology (KIIT)",
    date: "Present",
    description:
      "Pursuing core Computer Science and Engineering curriculum with focus on software development, data structures, and algorithmic problem solving. [ADD: Dean's List / CGPA / Academic Honors].",
    credentialLink: "",
    certificateImage: "",
    isPlaceholder: true,
  },
  ...academics.school.map((entry, idx) => ({
    id: `ach-acad-school-${entry.level.toLowerCase().replace(/\s+/g, "-")}`,
    index: String(idx + 3).padStart(2, "0"),
    category: "Academic Accomplishments" as const,
    title: `${entry.board} ${entry.level}: ${formatPercent(entry.percentage)}`,
    organization: entry.board,
    date: entry.year ?? "",
    description: `${entry.board} ${entry.level} board examination result: ${formatPercent(entry.percentage)}.`,
    credentialLink: "",
    certificateImage: "",
    isPlaceholder: false,
  })),
  {
    id: "ach-acad-year1",
    index: "05",
    category: "Academic Accomplishments",
    title: `First-Year CGPA: ${academics.cgpa} / ${academics.scale}`,
    organization: "Kalinga Institute of Industrial Technology (KIIT)",
    date: "1st year",
    description: `${formatSemesterSummary()} in B.Tech CSE (Core) at ${academics.institution}.`,
    credentialLink: academics.gradeCardUrl,
    certificateImage: "",
    isPlaceholder: false,
  },
  {
    id: "ach-comp",
    index: "06",
    category: "Competitions",
    title: "[ADD: Coding Contest / Olympiad Milestone]",
    organization: "[ADD: Platform or Host — e.g. LeetCode / CodeChef / University Contest]",
    date: "[ADD: Year]",
    description:
      "Reserved for competitive programming contest participations, rankings, or algorithmic challenge milestones. No fabricated scores are displayed.",
    credentialLink: "",
    certificateImage: "",
    isPlaceholder: true,
  },
  {
    id: "ach-hack",
    index: "07",
    category: "Hackathons",
    title: "[ADD: Hackathon Project or Finalist Entry]",
    organization: "[ADD: Hackathon Name & Organizer]",
    date: "[ADD: Year]",
    description:
      "Reserved for 24/48-hour hackathon builds, collaborative team sprints, and rapid prototype recognitions.",
    credentialLink: "",
    certificateImage: "",
    isPlaceholder: true,
  },
  {
    id: "ach-tech",
    index: "08",
    category: "Technical Achievements",
    title: "End-to-End Architecture of FlowPilot & Interactive Web Suite",
    organization: "Independent Software Engineering",
    date: "2026",
    description:
      "Designed and engineered multi-project software suite spanning AI workflow automation (FlowPilot), hierarchical lineage visualization (Roy Family Tree), and motion-engineered web architecture.",
    credentialLink: "",
    certificateImage: "",
    isPlaceholder: false,
  },
  {
    id: "ach-personal",
    index: "09",
    category: "Personal Milestones",
    title: "Multi-Language Algorithmic & Web Foundation",
    organization: "Self-Directed Engineering Track",
    date: "Ongoing",
    description:
      "Established cross-paradigm fluency across procedural (C), object-oriented (Java), scripting/AI (Python), and modern reactive frontend (JavaScript/React) development.",
    credentialLink: "",
    certificateImage: "",
    isPlaceholder: false,
  },
];
