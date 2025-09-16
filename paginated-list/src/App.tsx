import React, { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "./store";
import { PaginatedList } from "./components/PaginatedList.tsx";
import { useAppDispatch } from "./store/hooks";
import { fetchItems } from "./store/itemsSlice";

function Boot() {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(fetchItems());
  }, [dispatch]);
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 p-6">
      <h1 className="text-2xl font-semibold mb-2">Paginated List</h1>
      <p className="mb-4 text-sm text-gray-600">Shows X items per page with first/prev/next/last controls.</p>
      <PaginatedList pageSize={8} />
    </div>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <Boot />
    </Provider>
  );
}