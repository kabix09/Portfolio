import type { Profile, ProfileTab } from "@/types";

export const DEFAULT_PROFILE: Profile = "backend";

export const profileTabs: readonly ProfileTab[] = [
  { id: "backend", label: "Fullstack Developer" },
  { id: "data_engineer", label: "Data Engineer" },
];
