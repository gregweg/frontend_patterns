import { fetchGames } from "@/api/games";

test("fetchGames returns paged results and respects sort", async () => {
  const page1 = await fetchGames({ q: "", category: "All", sort: "players", page: 0, pageSize: 12 });
  const page2 = await fetchGames({ q: "", category: "All", sort: "players", page: 1, pageSize: 12 });
  expect(page1.items.length).toBe(12);
  expect(page2.items.length).toBe(12);
  // players sort should be non-increasing
  const players = [...page1.items, ...page2.items].map((g) => g.players);
  const sorted = [...players].sort((a, b) => b - a);
  expect(players).toEqual(sorted);
});