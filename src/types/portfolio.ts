export type ThemeMode = "dark" | "light";

export interface SocialLink {
  id: "github" | "linkedin" | "email";
  label: string;
  displayName: string;
  url: string;
  verified: boolean;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export type SkillLearningStatus =
  | "Core Focus"
  | "Building Foundation"
  | "Practicing"
  | "Exploring";

export interface SkillItem {
  name: string;
  status?: SkillLearningStatus;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName:
    | "code"
    | "layout"
    | "server"
    | "cpu"
    | "wrench"
    | "sparkles";
  items: SkillItem[];
}

export type JourneyPhase = "completed" | "current" | "upcoming";

export interface JourneyMilestone {
  id: string;
  title: string;
  timeframe: string;
  phase: JourneyPhase;
  category: string;
  description: string;
  highlights: string[];
}

export type ProjectStatus = "Completed" | "In Progress" | "Archived";

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  description?: string;
  techStack: string[];
  status: ProjectStatus;
  featured?: boolean;
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
  year?: string;
}

export type CertificateFileType = "pdf" | "image";

export interface CertificateItem {
  id: string;
  title: string;
  certificateType: string;
  issuer: string;
  date: string | null;
  subject: string;
  details: string;
  fileType: CertificateFileType;
  fileUrl: string;
  fileName: string;
}

export type AchievementCategory = "awards" | "moments";

export interface AchievementSupportingPhoto {
  imageUrl: string;
  imageAlt: string;
  caption: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  category: AchievementCategory;
  event: string;
  organization: string;
  date: string | null;
  caption: string;
  imageUrl: string;
  imageAlt: string;
  tags?: string[];
  supportingPhotos?: AchievementSupportingPhoto[];
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  department: string;
  status: string;
  expectedGraduation: string;
  location: string;
  focusAreas: string[];
  verifiedActivities: string[];
}

export interface CompetitivePlatformProfile {
  id:
    | "codeforces"
    | "beecrowd"
    | "codechef"
    | "vjudge"
    | "hackerrank"
    | "leetcode";
  name: string;
  handleLabel: string;
  handleValue: string;
  url: string;
  accentClass: string;
}
