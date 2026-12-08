export type ProjectCategoryType =
  | "LIVE"
  | "WORKING"
  | "IN DEVELOPMENT"
  | "EXPERIMENTAL"
  | "ARCHIVED";

export type ProjectDomainCategory =
  | "Web Development"
  | "AI & Automation"
  | "Data & Research"
  | "Experiments";

export type DeploymentVerificationState =
  | "verified-live"
  | "unverified"
  | "auth-gated"
  | "invalid-github-self-link"
  | "no-deployment";

export interface ProjectCaseStudyDetails {
  overview?: string;
  problem?: string;
  approach?: string;
  technicalArchitecture?: string[];
  keyFeatures?: string[];
  myContribution?: string;
}

export interface GitHubAccountConfig {
  username: string;
  label: string;
  roleLabel: string;
  profileUrl: string;
}

export interface GitHubProfile {
  login: string;
  id: number;
  avatar_url: string;
  html_url: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;
  blog: string | null;
  location: string | null;
  roleLabel: string;
}

export interface GitHubRepository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  verifiedLiveUrl: string | null;
  deploymentVerification: DeploymentVerificationState;
  category: ProjectCategoryType;
  domainCategory?: ProjectDomainCategory;
  language: string | null;
  topics: string[];
  technologies: string[];
  stargazers_count: number;
  forks_count: number;
  size: number;
  has_pages: boolean;
  updated_at: string;
  created_at: string;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
  visibility: string;
  owner: {
    login: string;
    avatar_url: string;
    html_url: string;
  };
  sourceProfile: string;
  sourceProfileUrl: string;
  displayTitle: string;
  curatedSummary?: string;
  architectureHighlights?: string[];
  previewImage?: string;
  fallbackPreviewImage?: string;
  documentedContribution?: string;
  caseStudy?: ProjectCaseStudyDetails;
}

export interface GitHubRepositoryCollection {
  profiles: GitHubProfile[];
  repositories: GitHubRepository[];
  fetchedAt: string;
  rateLimitRemaining: number | null;
  rateLimitReset: string | null;
  partialErrors: { username: string; message: string }[];
}

export interface FeaturedProjectMetadata {
  /**
   * Exact GitHub repository `full_name` (e.g., "Rikverse/SIH" or "Aarushroy2007/DIGITAL-LIBRARY")
   */
  fullName: string;
  /**
   * Authentic project title derived from the repository's README, metadata.json, or deployed <title>
   */
  displayTitle: string;
  /**
   * Verified description derived from the repository's actual README, metadata.json, or GitHub description
   */
  curatedSummary: string;
  /**
   * Verified technologies used in the repository (inspected from package.json / language)
   */
  technologies: string[];
  /**
   * Verified live deployment URL (only provided when verified HTTP 200 and accessible without login gate)
   */
  verifiedLiveUrl: string | null;
  /**
   * Classification status based on deployment verification and repository completeness
   */
  category: ProjectCategoryType;
  /**
   * Primary engineering domain category for separated category vs. status filtering
   */
  domainCategory: ProjectDomainCategory;
  /**
   * Architectural highlights inspected from the repository implementation
   */
  architectureHighlights: string[];
  /**
   * Optional primary local preview asset path (e.g. "/screenshots/<slug>.webp")
   */
  previewImage?: string;
  /**
   * Optional bundled fallback preview asset path in /src/assets/images/
   */
  fallbackPreviewImage?: string;
  /**
   * Documented personal contribution (only where explicitly documented)
   */
  documentedContribution?: string;
  /**
   * Structured case-study sections derived strictly from repository documentation
   */
  caseStudy?: ProjectCaseStudyDetails;
}
