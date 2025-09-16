import React from "react";

export default function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-2xl border border-neutral-200 bg-white shadow-sm">
      <div className="aspect-video rounded-t-2xl bg-neutral-200" />
      <div className="p-3">
        <div className="h-3 w-3/5 rounded bg-neutral-200" />
        <div className="mt-2 h-2 w-1/3 rounded bg-neutral-200" />
      </div>
    </div>
  );
}