import React from "react";
import type { Game } from "@/types";
import { numberFmt, shortFmt } from "@/utils/format";
import Badge from "@/components/Badge";

export default function GameCard({ g }: { g: Game }) {
  const likePct = Math.round(g.likes * 100);
  return (
    <article
      className="group rounded-2xl border border-neutral-200 bg-white shadow-sm transition hover:shadow-md focus-within:shadow-md"
      tabIndex={0}
      aria-label={`${g.title}, ${numberFmt.format(g.players)} playing, ${likePct}% liked`}
    >
      <div className="relative aspect-video overflow-hidden rounded-t-2xl">
        <img
          src={g.thumbnail}
          alt=""
          className="h-full w-full object-cover transition group-hover:scale-[1.03]"
          loading="lazy"
        />
        <div className="pointer-events-none absolute left-2 top-2 flex flex-wrap gap-1">
          {g.badges?.map((b) => (
            <Badge key={b} kind={b} />
          ))}
        </div>
        <div className="absolute bottom-2 left-2 rounded bg-black/70 px-1.5 py-0.5 text-xs text-white">
          {shortFmt.format(g.players)} online
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 p-3">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-neutral-900" title={g.title}>
            {g.title}
          </h3>
          <p className="mt-0.5 text-xs text-neutral-500">{g.category}</p>
        </div>
        <div className="shrink-0 text-right text-xs text-neutral-600" title={`${likePct}% liked`}>
          <div className="font-semibold">{likePct}%</div>
          <div className="text-[10px]">liked</div>
        </div>
      </div>
    </article>
  );
}
