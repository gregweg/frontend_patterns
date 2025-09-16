import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../store";

export interface Item { id: number; title: string }

export interface ItemsState {
  all: Item[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error?: string;
  page: number; // 1-indexed
}

const initialState: ItemsState = { all: [], status: "idle", page: 1 };

function mockFetch(): Promise<Item[]> {
  const items = Array.from({ length: 137 }, (_, i) => ({ id: i + 1, title: `Item #${i + 1}` }));
  return new Promise((res) => setTimeout(() => res(items), 400));
}

export const fetchItems = createAsyncThunk("items/fetch", async () => {
  const data = await mockFetch();
  return data as Item[];
});

const itemsSlice = createSlice({
  name: "items",
  initialState,
  reducers: {
    goToPage(state, action: PayloadAction<number>) {
      const next = Math.max(1, Math.floor(action.payload || 1));
      state.page = next;
    },
    nextPage(state, action: PayloadAction<{ pageSize: number }>) {
      const totalPages = Math.max(1, Math.ceil(state.all.length / action.payload.pageSize));
      state.page = Math.min(totalPages, state.page + 1);
    },
    prevPage(state) {
      state.page = Math.max(1, state.page - 1);
    },
    firstPage(state) {
      state.page = 1;
    },
    lastPage(state, action: PayloadAction<{ pageSize: number }>) {
      const totalPages = Math.max(1, Math.ceil(state.all.length / action.payload.pageSize));
      state.page = totalPages;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchItems.pending, (state) => { state.status = "loading"; })
      .addCase(fetchItems.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.all = action.payload;
        state.page = 1; // reset to first page when list changes
      })
      .addCase(fetchItems.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const { goToPage, nextPage, prevPage, firstPage, lastPage } = itemsSlice.actions;
export default itemsSlice.reducer;