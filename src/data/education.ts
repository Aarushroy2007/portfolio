import { formatAcademicSentence, formatSchoolSentence } from "./academics";

export interface EducationEntry {
  id: string;
  index: string;
  institution: string;
  location: string;
  duration: string;
  stageLabel: string;
  levelCategory: "foundation" | "secondary" | "university";
  degree?: string;
  department?: string;
  status?: string;
  isCurrent?: boolean;
  hidden?: boolean;
  summary: string;
  focusAreas: string[];
  iconType: "school" | "secondary" | "higher-secondary" | "university";
}

export const defaultEducationHistory: EducationEntry[] = [
  {
    id: "edu-anandamarg",
    index: "01",
    institution: "Anandamarg, Tarakeswar",
    location: "Tarakeswar, West Bengal",
    duration: "2010–2013",
    stageLabel: "Early Foundation",
    levelCategory: "foundation",
    hidden: true,
    summary:
      "Formative early schooling in Tarakeswar establishing foundational reading, mathematics, and classroom learning habits.",
    focusAreas: ["Foundational Mathematics", "General Science", "Language & Reading"],
    iconType: "school",
  },
  {
    id: "edu-kv-tarakeswar",
    index: "02",
    institution: "Kendriya Vidyalaya, Tarakeswar",
    location: "Tarakeswar, West Bengal",
    duration: "2013–2016",
    stageLabel: "Primary Education",
    levelCategory: "foundation",
    hidden: true,
    summary:
      "Primary schooling at Kendriya Vidyalaya, Tarakeswar building analytical thinking, structured study habits, and early familiarity with computers.",
    focusAreas: ["Mathematics", "Environmental Studies", "Introductory Computing"],
    iconType: "school",
  },
  {
    id: "edu-gospel-home",
    index: "03",
    institution: "Gospel Home School, Rishra",
    location: "Rishra, West Bengal",
    duration: "2016–2023",
    stageLabel: "Middle & Secondary Education",
    levelCategory: "secondary",
    summary:
      `Seven years of middle and secondary education at Gospel Home School, Rishra, developing core foundations in science, mathematics, and computer applications. ${formatSchoolSentence("Class 10")}`,
    focusAreas: ["Mathematics", "Physics & Chemistry", "Computer Applications", "Problem Solving"],
    iconType: "secondary",
  },
  {
    id: "edu-vivekananda-academy",
    index: "04",
    institution: "Vivekananda Academy, Serampore",
    location: "Serampore, West Bengal",
    duration: "2023–2025",
    stageLabel: "Higher Secondary Education",
    levelCategory: "secondary",
    summary:
      `Higher secondary education in the science and mathematics stream at Vivekananda Academy, Serampore, preparing for undergraduate engineering studies. ${formatSchoolSentence("Class 12")}`,
    focusAreas: ["Mathematics", "Physics", "Computer Science Fundamentals"],
    iconType: "higher-secondary",
  },
  {
    id: "edu-kiit",
    index: "05",
    institution: "KIIT — Kalinga Institute of Industrial Technology",
    location: "Bhubaneswar, Odisha",
    duration: "Currently pursuing",
    stageLabel: "Undergraduate University Education",
    levelCategory: "university",
    degree: "B.Tech Computer Science and Engineering (Core)",
    department: "School of Computer Engineering",
    status: "Currently pursuing",
    isCurrent: true,
    summary:
      `Currently pursuing B.Tech in Computer Science and Engineering (Core) at KIIT, focusing on data structures, algorithms, object-oriented programming, and web application development. ${formatAcademicSentence()}`,
    focusAreas: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Core Computer Science",
      "Web Development",
    ],
    iconType: "university",
  },
];
