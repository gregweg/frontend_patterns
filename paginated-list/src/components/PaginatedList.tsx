import React, { useMemo } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { firstPage, lastPage, nextPage, prevPage, goToPage } from "../store/itemsSlice";
import { selectPageItems, selectTotalPages } from "../selectors/pagination";

export function PaginatedList({ pageSize = 10 }: { pageSize?: number }) {
  const dispatch = useAppDispatch();
  const status = useAppSelector((s) => s.items.status);
  const error = useAppSelector((s) => s.items.error);
  const page = useAppSelector((s) => s.items.page);
  const totalPages = useAppSelector((s) => selectTotalPages(s, pageSize));
  const pageItems = useAppSelector((s) => selectPageItems(s, pageSize));

  const disablePrev = page <= 1 || status !== "succeeded";
  const disableNext = page >= totalPages || status !== "succeeded";

  const pagesToShow = useMemo(() => {
    // compact numeric pagination: current ±1, first, last
    const set = new Set<number>([1, totalPages, page - 1, page, page + 1].filter((p) => p >= 1 && p <= totalPages));
    return Array.from(set).sort((a, b) => a - b);
  }, [page, totalPages]);

  return (
    <div className="rounded-2xl border bg-white shadow p-4 max-w-2xl">
      {/* List */}
      <div className="min-h-[192px]">
        {status === "loading" && <p className="text-sm text-gray-500">Loading…</p>}
        {status === "failed" && <p className="text-sm text-red-600">Error: {error}</p>}
        {status === "succeeded" && (
          <ul className="list-disc pl-6">
            {pageItems.map((it) => (
              <li key={it.id} className="py-1">{it.title}</li>
            ))}
          </ul>
        )}
      </div>

      {/* Controls */}
      <nav aria-label="Pagination" className="mt-4 flex items-center gap-2 flex-wrap">
        <button
          className="px-3 py-1 rounded border disabled:opacity-50"
          onClick={() => dispatch(firstPage())}
          disabled={disablePrev}
        >
          « First
        </button>
        <button
          className="px-3 py-1 rounded border disabled:opacity-50"
          onClick={() => dispatch(prevPage())}
          disabled={disablePrev}
        >
          ‹ Prev
        </button>

        {/* Numbered pages with ellipses */}
        <div className="flex items-center gap-1">
          {pagesToShow.map((p, idx) => {
            const prev = pagesToShow[idx - 1];
            const showDots = prev !== undefined && p - prev > 1;
            return (
              <React.Fragment key={p}>
                {showDots && <span className="px-1">…</span>}
                <button
                  className={`px-3 py-1 rounded border ${p === page ? "bg-gray-900 text-white" : ""}`}
                  aria-current={p === page ? "page" : undefined}
                  onClick={() => dispatch(goToPage(p))}
                  disabled={status !== "succeeded"}
                >
                  {p}
                </button>
              </React.Fragment>
            );
          })}
        </div>

        <button
          className="px-3 py-1 rounded border disabled:opacity-50"
          onClick={() => dispatch(nextPage({ pageSize }))}
          disabled={disableNext}
        >
          Next ›
        </button>
        <button
          className="px-3 py-1 rounded border disabled:opacity-50"
          onClick={() => dispatch(lastPage({ pageSize }))}
          disabled={disableNext}
        >
          Last »
        </button>

        {/* Status */}
        <span className="ml-auto text-sm text-gray-600">
          {status === "succeeded" ? `Page ${page} / ${totalPages}` : ""}
        </span>
      </nav>
    </div>
  );
}