import type { RootState } from "../store";

export function selectTotalPages(state: RootState, pageSize: number) {
  return Math.max(1, Math.ceil(state.items.all.length / pageSize));
}

export function selectPageItems(state: RootState, pageSize: number) {
  const page = Math.max(1, Math.min(state.items.page, selectTotalPages(state, pageSize)));
  const start = (page - 1) * pageSize;
  return state.items.all.slice(start, start + pageSize);
}