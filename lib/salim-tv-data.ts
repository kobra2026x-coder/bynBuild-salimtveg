import type MaterialIcons from "@expo/vector-icons/MaterialIcons";
import type { ComponentProps } from "react";

export type MediaKind = "app" | "channel" | "portal";
export type MediaIcon = ComponentProps<typeof MaterialIcons>["name"];

export type MediaItem = {
  id: string;
  title: string;
  subtitle: string;
  kind: MediaKind;
  color: string;
  icon: MediaIcon;
  live?: boolean;
};

export type UserProfile = {
  id: string;
  name: string;
  avatar: string;
  pinEnabled: boolean;
};

export type SalimSettings = {
  darkMode: boolean;
  showLiveRow: boolean;
  accent: string;
  gridDensity: "comfortable" | "compact";
  deviceMode: "tv" | "mobile" | null;
  dockSide: "left" | "right";
};

export const previewApps: MediaItem[] = [
  { id: "youtube", title: "يوتيوب", subtitle: "فيديوهاتك المفضلة", kind: "app", color: "#FF5D6C", icon: "play-arrow" },
  { id: "browser", title: "المتصفح", subtitle: "تصفح على شاشة كبيرة", kind: "app", color: "#4A9EFF", icon: "language" },
  { id: "music", title: "الموسيقى", subtitle: "صوتك في كل لحظة", kind: "app", color: "#B678FF", icon: "music-note" },
  { id: "gallery", title: "الصور", subtitle: "ذكريات العائلة", kind: "app", color: "#FFB84D", icon: "photo-library" },
  { id: "settings", title: "الإعدادات", subtitle: "خصّص تجربتك", kind: "app", color: "#45D5C1", icon: "tune" },
];

export const previewChannels: MediaItem[] = [
  { id: "news", title: "سليم أخبار", subtitle: "نشرة اليوم", kind: "channel", color: "#48C7B8", icon: "campaign", live: true },
  { id: "culture", title: "ثقافة", subtitle: "معرفة وإلهام", kind: "channel", color: "#6C8CFF", icon: "auto-stories", live: true },
  { id: "family", title: "العائلة", subtitle: "محتوى للجميع", kind: "channel", color: "#F39B5A", icon: "family-restroom", live: true },
  { id: "sports", title: "رياضة", subtitle: "النتائج والملخصات", kind: "channel", color: "#D76AFF", icon: "sports-soccer", live: true },
];

export const previewPortals: MediaItem[] = [
  { id: "kids", title: "ركن الأطفال", subtitle: "مساحة آمنة للصغار", kind: "portal", color: "#F6C453", icon: "toys" },
  { id: "games", title: "الألعاب", subtitle: "تجارب خفيفة على التلفاز", kind: "portal", color: "#49A7FF", icon: "sports-esports" },
  { id: "store", title: "المتجر", subtitle: "تطبيقات مختارة", kind: "portal", color: "#EF7184", icon: "shopping-bag" },
];

export const defaultProfiles: UserProfile[] = [
  { id: "main", name: "سليم", avatar: "س", pinEnabled: false },
  { id: "family", name: "العائلة", avatar: "ع", pinEnabled: false },
];

export const defaultSettings: SalimSettings = {
  darkMode: true,
  showLiveRow: true,
  accent: "#43E6D0",
  gridDensity: "comfortable",
  deviceMode: null,
  dockSide: "left",
};

export function searchMedia(query: string): MediaItem[] {
  const normalized = query.trim().toLocaleLowerCase("ar");
  if (!normalized) return [];
  return [...previewApps, ...previewChannels, ...previewPortals].filter((item) =>
    `${item.title} ${item.subtitle}`.toLocaleLowerCase("ar").includes(normalized),
  );
}
