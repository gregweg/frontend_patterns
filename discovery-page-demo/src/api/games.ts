import type { Game, SortId } from "@/types";
import { CATEGORIES } from "@/constants";

// --- mock data
function rng(seed: number) {
  let s = seed % 2147483647;
  return () => (s = (s * 48271) % 2147483647) / 2147483647;
}

function makeMockGames(count = 96, seed = 42): Game[] {
  const r = rng(seed);
  const titles = [
    "Galaxy Raiders",
    "Pet Farm Tycoon",
    "Crystal Obby",
    "Mech Arena",
    "Island Roleplay",
    "City Simulator",
    "Ninja Adventures",
    "Build & Trade",
    "Dragon Riders",
    "Mystic Tower",
  ];
  const cats = CATEGORIES.slice(1) as unknown as string[]; // exclude All
  const arr: Game[] = [];
  for (let i = 0; i < count; i++) {
    const title = `${titles[i % titles.length]} ${i + 1}`;
    const category = cats[Math.floor(r() * cats.length)];
    const players = Math.floor(r() * 25000);
    const likes = Math.max(0.35, Math.min(0.99, r()));
    const daysAgo = Math.floor(r() * 30);
    const updatedAt = new Date(Date.now() - daysAgo * 86400000).toISOString();
    const badges: Game["badges"] = [];
    if (daysAgo <= 3) badges.push("NEW");
    if (daysAgo <= 7 && r() > 0.5) badges.push("UPDATED");
    if (players > 14000 && likes > 0.8) badges.push("HOT");

    arr.push({
      id: `g_${i}`,
      title,
      category,
      players,
      likes,
      updatedAt,
      thumbnail: `https://picsum.photos/seed/roblox_${i}/480/270`,
      badges,
    });
  }
  return arr;
}

const MOCK_DB: Game[] = makeMockGames();

export async function fetchGames({
  q,
  category,
  sort,
  page,
  pageSize,
}: {
  q: string;
  category: string;
  sort: SortId;
  page: number;
  pageSize: number;
}): Promise<{ items: Game[]; total: number }> {
  await new Promise((res) => setTimeout(res, 150));

  let data = [...MOCK_DB];

  if (category && category !== "All") {
    data =
      category === "Popular"
        ? data.filter((g) => g.players > 8000)
        : data.filter((g) => g.category === category);
  }

  if (q) {
    const ql = q.toLowerCase();
    data = data.filter((g) => g.title.toLowerCase().includes(ql));
  }

  const now = Date.now();
  const trendingScore = (g: Game) => {
    const recency = 1 / (1 + (now - new Date(g.updatedAt).getTime()) / 86400000);
    return g.players * 0.7 + g.likes * 10000 * 0.3 + recency * 4000;
  };
  const sorter: Record<SortId, (a: Game, b: Game) => number> = {
    trending: (a, b) => trendingScore(b) - trendingScore(a),
    players: (a, b) => b.players - a.players,
    rating: (a, b) => b.likes - a.likes,
    new: (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
  };
  data.sort(sorter[sort]);

  const total = data.length;
  const start = page * pageSize;
  const end = start + pageSize;
  return { items: data.slice(start, end), total };
}