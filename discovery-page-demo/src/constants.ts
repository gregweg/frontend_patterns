export const CATEGORIES = [
  "All",
  "Popular",
  "Adventure",
  "Tycoon",
  "Obby",
  "Simulator",
  "Roleplay",
] as const;

export const SORTS = [
  { id: "trending", label: "Trending" },
  { id: "players", label: "Most Players" },
  { id: "rating", label: "Top Rated" },
  { id: "new", label: "New" },
] as const;