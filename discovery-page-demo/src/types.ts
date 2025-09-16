export type BadgeKind = "NEW" | "UPDATED" | "HOT";

export type Game = {
  id: string;
  title: string;
  category: string;
  thumbnail: string; // url
  players: number;
  likes: number; // 0..1
  updatedAt: string; // ISO
  badges?: BadgeKind[];
};

export type SortId = "trending" | "players" | "rating" | "new";