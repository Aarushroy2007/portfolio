export interface LeetCodeLanguageStat {
  languageName: string;
  problemsSolved: number;
}

export interface LeetCodeTopicStat {
  tagName: string;
  problemsSolved: number;
  tier: "fundamental" | "intermediate" | "advanced";
}

export interface LeetCodeBadge {
  id: string;
  displayName: string;
  icon: string;
  creationDate: string;
}

export interface LeetCodeRecentSubmission {
  id: string;
  title: string;
  titleSlug: string;
  timestamp: number;
}

export interface LeetCodeProfileData {
  username: string;
  profileUrl: string;
  realName: string;
  avatarUrl: string;
  globalRanking: number | null;
  totalQuestions: number;
  totalEasy: number;
  totalMedium: number;
  totalHard: number;
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  totalAcSubmissions: number;
  totalSubmissions: number;
  acceptanceRate: number | null;
  activeDays: number | null;
  maxStreak: number | null;
  activeYears: number[];
  contestRating: number | null;
  contestGlobalRanking: number | null;
  attendedContestsCount: number | null;
  languages: LeetCodeLanguageStat[];
  topTopics: LeetCodeTopicStat[];
  badges: LeetCodeBadge[];
  submissionCalendar: Record<string, number>;
  recentSubmissions: LeetCodeRecentSubmission[];
  sourceMode: "live-api" | "verified-snapshot";
  snapshotDate: string;
  fetchedAt: string;
}

export const LEETCODE_USERNAME = "Aarush2025";
export const LEETCODE_PROFILE_URL = "https://leetcode.com/u/Aarush2025/";
export const LEETCODE_SNAPSHOT_DATE = "2026-11-30";

/**
 * Verified baseline snapshot retrieved directly from LeetCode's public GraphQL endpoint
 * for user `Aarush2025` (https://leetcode.com/u/Aarush2025/).
 * Used immediately and whenever third-party public CORS proxies are rate-limited,
 * while live fetches from public CORS-enabled LeetCode endpoints automatically overwrite
 * solved counts, ranking, acceptance rate, and submission calendar when available.
 */
export const VERIFIED_LEETCODE_SNAPSHOT: LeetCodeProfileData = {
  username: LEETCODE_USERNAME,
  profileUrl: LEETCODE_PROFILE_URL,
  realName: "Aarush Roy",
  avatarUrl: "https://assets.leetcode.com/users/default_avatar.jpg",
  globalRanking: 1808806,
  totalQuestions: 4128,
  totalEasy: 979,
  totalMedium: 2154,
  totalHard: 995,
  totalSolved: 95,
  easySolved: 32,
  mediumSolved: 52,
  hardSolved: 11,
  totalAcSubmissions: 121,
  totalSubmissions: 215,
  acceptanceRate: 56.3, // 121 accepted submissions / 215 total submissions
  activeDays: 54,
  maxStreak: 12,
  activeYears: [2025, 2026],
  contestRating: null, // User has not yet participated in rated LeetCode contests
  contestGlobalRanking: null,
  attendedContestsCount: 0,
  languages: [
    { languageName: "Java", problemsSolved: 75 },
    { languageName: "C", problemsSolved: 18 },
    { languageName: "Python3", problemsSolved: 3 },
  ],
  topTopics: [
    { tagName: "Array", problemsSolved: 55, tier: "fundamental" },
    { tagName: "String", problemsSolved: 24, tier: "fundamental" },
    { tagName: "Math", problemsSolved: 23, tier: "intermediate" },
    { tagName: "Hash Table", problemsSolved: 20, tier: "intermediate" },
    { tagName: "Sorting", problemsSolved: 20, tier: "fundamental" },
    { tagName: "Dynamic Programming", problemsSolved: 13, tier: "advanced" },
    { tagName: "Two Pointers", problemsSolved: 12, tier: "fundamental" },
    { tagName: "Greedy", problemsSolved: 10, tier: "intermediate" },
    { tagName: "Binary Search", problemsSolved: 8, tier: "intermediate" },
    { tagName: "Linked List", problemsSolved: 6, tier: "fundamental" },
    { tagName: "Simulation", problemsSolved: 6, tier: "fundamental" },
    { tagName: "Recursion", problemsSolved: 4, tier: "intermediate" },
    { tagName: "Bit Manipulation", problemsSolved: 4, tier: "intermediate" },
    { tagName: "Divide and Conquer", problemsSolved: 3, tier: "advanced" },
    { tagName: "Breadth-First Search", problemsSolved: 3, tier: "intermediate" },
    { tagName: "Sliding Window", problemsSolved: 3, tier: "intermediate" },
    { tagName: "Tree", problemsSolved: 2, tier: "intermediate" },
    { tagName: "Depth-First Search", problemsSolved: 2, tier: "intermediate" },
    { tagName: "Trie", problemsSolved: 2, tier: "advanced" },
    { tagName: "Backtracking", problemsSolved: 1, tier: "advanced" },
    { tagName: "Graph Theory", problemsSolved: 1, tier: "intermediate" },
    { tagName: "Segment Tree", problemsSolved: 1, tier: "advanced" },
    { tagName: "Shortest Path", problemsSolved: 1, tier: "advanced" },
  ],
  badges: [
    {
      id: "10573863",
      displayName: "50 Days Badge 2026",
      icon: "https://assets.leetcode.com/static_assets/others/50_1080_1080.png",
      creationDate: "2026-07-27",
    },
  ],
  submissionCalendar: {
    "1768089600": 14,
    "1769558400": 2,
    "1771718400": 6,
    "1771804800": 10,
    "1771891200": 1,
    "1771977600": 1,
    "1772236800": 9,
    "1772409600": 2,
    "1772496000": 4,
    "1772582400": 2,
    "1773100800": 7,
    "1778457600": 4,
    "1778544000": 6,
    "1778630400": 1,
    "1779235200": 3,
    "1779321600": 13,
    "1779408000": 5,
    "1779494400": 2,
    "1779580800": 11,
    "1780185600": 9,
    "1780272000": 2,
    "1780358400": 6,
    "1780444800": 1,
    "1780531200": 2,
    "1780704000": 1,
    "1780790400": 1,
    "1780876800": 2,
    "1780963200": 7,
    "1781049600": 4,
    "1781136000": 2,
    "1781308800": 3,
    "1781395200": 3,
    "1781481600": 2,
    "1781568000": 2,
    "1781654400": 4,
    "1781740800": 2,
    "1781827200": 1,
    "1781913600": 3,
    "1782000000": 1,
    "1782086400": 1,
    "1782172800": 2,
    "1782259200": 2,
    "1782518400": 2,
    "1782604800": 6,
    "1782691200": 3,
    "1782950400": 1,
    "1783036800": 2,
    "1783296000": 3,
    "1783382400": 4,
    "1785110400": 3,
    "1785283200": 4,
    "1785369600": 2,
    "1785628800": 2,
    "1785801600": 1,
  },
  recentSubmissions: [
    {
      id: "2094457884",
      title: "Find Missing Elements",
      titleSlug: "find-missing-elements",
      timestamp: 1785867454,
    },
    {
      id: "2091764070",
      title: "Stone Game",
      titleSlug: "stone-game",
      timestamp: 1785694827,
    },
    {
      id: "2088016099",
      title: "Shift 2D Grid",
      titleSlug: "shift-2d-grid",
      timestamp: 1785441081,
    },
    {
      id: "2087916358",
      title: "Minimum Number of Pushes to Type Word I",
      titleSlug: "minimum-number-of-pushes-to-type-word-i",
      timestamp: 1785434852,
    },
    {
      id: "2086448451",
      title: "Number of Unique XOR Triplets I",
      titleSlug: "number-of-unique-xor-triplets-i",
      timestamp: 1785344318,
    },
    {
      id: "2085551698",
      title: "Smallest Palindromic Rearrangement I",
      titleSlug: "smallest-palindromic-rearrangement-i",
      timestamp: 1785299554,
    },
  ],
  sourceMode: "verified-snapshot",
  snapshotDate: LEETCODE_SNAPSHOT_DATE,
  fetchedAt: "2026-11-30T00:00:00.000Z",
};
