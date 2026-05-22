export type Platform =
  | "instagram"
  | "facebook"
  | "tiktok"
  | "youtube"
  | "telegram"
  | "x"
  | "linkedin";

export const ALL_PLATFORMS: { id: Platform; label: string }[] = [
  { id: "instagram", label: "Instagram" },
  { id: "facebook", label: "Facebook" },
  { id: "tiktok", label: "TikTok" },
  { id: "youtube", label: "YouTube" },
  { id: "telegram", label: "Telegram" },
  { id: "x", label: "X" },
  { id: "linkedin", label: "LinkedIn" },
];

export type PostType = "reels" | "carousel" | "linkedin" | "educational" | "podcast";

export interface PostTypeDef {
  id: PostType;
  label: string;
  stages: string[];
}

export const POST_TYPES: PostTypeDef[] = [
  {
    id: "reels",
    label: "Reels",
    stages: ["idea", "scenario", "recording", "editing", "cover design", "published"],
  },
  {
    id: "carousel",
    label: "Carousel",
    stages: ["idea", "copywriting", "design", "published"],
  },
  {
    id: "linkedin",
    label: "LinkedIn Post",
    stages: ["idea", "writing", "design", "published"],
  },
  {
    id: "educational",
    label: "Educational Content",
    stages: ["idea", "writing", "design", "published"],
  },
  {
    id: "podcast",
    label: "Podcast",
    stages: ["idea", "script writing", "text-to-speech", "editing", "cover", "published"],
  },
];

export interface PlatformPublish {
  isPublished: boolean;
  postUrl: string;
}

export interface Post {
  id: string;
  title: string;
  type: PostType;
  publishDate: string; // YYYY-MM-DD
  currentStage: string;
  googleDriveLink: string;
  notes: string;
  platforms: Partial<Record<Platform, PlatformPublish>>;
  createdAt: number;
}

export interface DailyTask {
  id: string;
  title: string;
  createdAt: number;
}

export interface TaskCompletion {
  // key: `${taskId}_${YYYY-MM-DD}` -> true
  [key: string]: boolean;
}

export function getPostTypeDef(type: PostType): PostTypeDef {
  return POST_TYPES.find((t) => t.id === type) ?? POST_TYPES[0];
}

export function getStageProgress(type: PostType, stage: string): number {
  const def = getPostTypeDef(type);
  const idx = def.stages.indexOf(stage);
  if (idx < 0) return 0;
  return Math.round(((idx + 1) / def.stages.length) * 100);
}

export function todayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
