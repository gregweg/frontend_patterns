import React from "react";
import type { BadgeKind } from "@/types";

const MAP: Record<BadgeKind, { label: string; title: string; emoji: string }> = {
  NEW: { label: "New", title: "New release", emoji: "✨" },
  UPDATED: { label: "Updated", title: "Recently updated", emoji: "🛠️" },
  HOT: { label: "Hot", title: "Trending now", emoji: "🔥" },
};

export default function Badge({ kind }: { kind: BadgeKind }) {
  const k = MAP[kind];
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full bg-black/70 px-2 py-0.5 text-[11px] font-medium text-white shadow"
      title={k.title}
    >
      <span aria-hidden>{k.emoji}</span>
      {k.label}
    </span>
  );
}