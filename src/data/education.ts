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
  summary: string;
  focusAreas: string[];
  iconType: "school" | "secondary" | "higher-secondary" | "university";
}

export const defaultEducationHistory: EducationEntry[] = [
  {
    id: "edu-anandamarg",
    index: "01",
    institution: "Anandamarg",
    location: "Tarakeswar, West Bengal",
    duration: "2010–2013",
    stageLabel: "Early Foundation",
    levelCategory: "foundation",
    summary:
      "Formative primary schooling establishing core literacy, numerical reasoning, and foundational classroom discipline.",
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
    summary:
      "National-curriculum primary education fostering analytical thinking, structured study habits, and early computer familiarity.",
    focusAreas: ["Mathematics", "Environmental Studies", "Introductory Computing"],
    iconType: "school",
  },
  {
    id: "edu-gospel-home",
    index: "03",
    institution: "Gospel Home School",
    location: "Rishra, West Bengal",
    duration: "2016–2023",
    stageLabel: "Middle & Secondary Education",
    levelCategory: "secondary",
    summary:
      "Seven-year academic tenure spanning middle and secondary school, building a strong analytical foundation in science, mathematics, and programming logic.",
    focusAreas: ["Mathematics", "Physics & Chemistry", "Computer Applications", "Analytical Problem Solving"],
    iconType: "secondary",
  },
  {
    id: "edu-vivekananda-academy",
    index: "04",
    institution: "Vivekananda Academy",
    location: "Serampore, West Bengal",
    duration: "2023–2025",
    stageLabel: "Higher Secondary Education",
    levelCategory: "secondary",
    summary:
      "Senior secondary specialization in the Science and Mathematics stream, preparing for engineering entrance and undergraduate computer science studies.",
    focusAreas: ["Advanced Calculus & Algebra", "Physics", "Computer Science Fundamentals"],
    iconType: "higher-secondary",
  },
  {
    id: "edu-kiit",
    index: "05",
    institution: "KIIT – Kalinga Institute of Industrial Technology",
    location: "Bhubaneswar, Odisha",
    duration: "2025–Present",
    stageLabel: "Undergraduate University Education",
    levelCategory: "university",
    degree: "Bachelor of Technology (B.Tech)",
    department: "Computer Science and Engineering (Core)",
    status: "Currently pursuing",
    isCurrent: true,
    summary:
      "Pursuing core Computer Science and Engineering curriculum with an emphasis on algorithmic problem solving, software architecture, systems programming, and full-stack web engineering.",
    focusAreas: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Operating Systems & Architecture",
      "Database Management Systems",
      "Software Engineering",
    ],
    iconType: "university",
  },
];
