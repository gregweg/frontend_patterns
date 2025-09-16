import React from "react";

export default function EmptyState({ message }: { message: string }) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-300 p-10 text-center">
      <div className="text-3xl">🔎</div>
      <p className="mt-2 text-sm text-neutral-600">{message}</p>
    </div>
  );
}