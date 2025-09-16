import React, { useEffect, useMemo, useState } from "react";
import { CATEGORIES, SORTS } from "@/constants";
import { classNames, numberFmt } from "@/utils/format";
import { fetchGames } from "@/api/games";
import type { SortId, Game } from "@/types";
import GameCard from "@/components/GameCard";
import SkeletonCard from "@/components/SkeletonCard";
import EmptyState from "@/components/EmptyState";
import { useInfiniteScroll } from "@/hooks/InfiniteScroll";

function useDebouncedValue<T>(value: T, ms: number) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return v;
}

export default function DiscoveryPage() {
  const [search, setSearch] = useState("");
  const debounced = useDebouncedValue(search, 300);
  const [category, setCategory] = useState<string>("Popular");
  const [sort, setSort] = useState<SortId>("trending");

  const PAGE_SIZE = 24;
  const [page, setPage] = useState(0);
  const [items, setItems] = useState<Game[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const res = await fetchGames({
        q: debounced,
        category,
        sort,
        page,
        pageSize: PAGE_SIZE,
      });
      if (cancelled) return;
      setTotal(res.total);
      setItems((prev) => (page === 0 ? res.items : [...prev, ...res.items]));
      setHasMore((page + 1) * PAGE_SIZE < res.total);
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [debounced, category, sort, page]);

  useEffect(() => {
    setPage(0);
    setItems([]);
    setHasMore(true);
  }, [debounced, category, sort]);

  const sentinelRef = useInfiniteScroll(() => {
    if (!loading && hasMore) setPage((p) => p + 1);
  });

  const headerLabel = useMemo(() => {
    const base = category === "All" ? "All experiences" : `${category}`;
    return debounced ? `${base} — “${debounced}”` : base;
  }, [category, debounced]);

  return (
    <div className="min-h-screen bg-neutral-50 p-4 sm:p-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <h1 className="text-xl font-bold tracking-tight text-neutral-900">Discover</h1>
          <div className="flex w-full max-w-xl items-center gap-2 rounded-2xl border border-neutral-300 bg-white p-2 shadow-sm">
            <span className="pl-1" aria-hidden>🔍</span>
            <input
              aria-label="Search experiences"
              placeholder="Search experiences…"
              className="w-full bg-transparent text-sm outline-none placeholder:text-neutral-400"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button
                className="rounded-full px-2 py-1 text-xs text-neutral-600 hover:bg-neutral-100"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        <nav className="mt-4 flex flex-wrap gap-2" aria-label="Categories">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={classNames(
                "rounded-full px-3 py-1.5 text-sm transition",
                category === c
                  ? "bg-neutral-900 text-white shadow"
                  : "bg-white text-neutral-700 ring-1 ring-neutral-300 hover:bg-neutral-100"
              )}
              aria-pressed={category === c}
            >
              {c}
            </button>
          ))}
        </nav>

        <div className="mt-4 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <div className="text-sm text-neutral-600">
            {numberFmt.format(total)} results · {headerLabel}
          </div>
          <label className="inline-flex items-center gap-2 text-sm text-neutral-700">
            <span>Sort:</span>
            <select
              className="rounded-lg border border-neutral-300 bg-white px-2 py-1 text-sm shadow-sm"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortId)}
            >
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <section className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {items.map((g) => (
            <GameCard key={g.id} g={g} />
          ))}

          {loading && items.length === 0 &&
            Array.from({ length: 10 }).map((_, i) => <SkeletonCard key={`sk_${i}`} />)}

          {!loading && items.length === 0 && (
            <EmptyState message="No experiences match your filters. Try a different search or category." />)
          }
        </section>

        <div ref={sentinelRef} className="h-10" aria-hidden />

        <p className="mt-6 text-center text-xs text-neutral-500">
          Demo UI · TypeScript + components + tests
        </p>
      </div>
    </div>
  );
}