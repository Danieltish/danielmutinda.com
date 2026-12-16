"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import TrackedLink from "@/components/TrackedLink";
import { academyRegistrationUrl } from "@/data/site";
import type { Pathway } from "@/data/academy";

export default function PathwayDirectory({ pathways }: { pathways: Pathway[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"all" | "available" | "planned">("all");
  const [level, setLevel] = useState("all");

  const levels = useMemo(() => ["all", ...Array.from(new Set(pathways.map((p) => p.level)))], [pathways]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return pathways.filter((pathway) => {
      if (status !== "all" && pathway.status !== status) return false;
      if (level !== "all" && pathway.level !== level) return false;
      if (!q) return true;
      return (
        pathway.title.toLowerCase().includes(q) ||
        pathway.tagline.toLowerCase().includes(q) ||
        pathway.tools.some((tool) => tool.toLowerCase().includes(q)) ||
        pathway.keywords.some((keyword) => keyword.toLowerCase().includes(q))
      );
    });
  }, [pathways, query, status, level]);

  return (
    <div>
      <div className="flex flex-col gap-3 rounded-2xl border border-[#262626] bg-[#111111] p-4 sm:flex-row sm:items-center">
        <label htmlFor="pathway-search" className="sr-only">
          Search learning pathways
        </label>
        <input
          id="pathway-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search pathways, tools or topics..."
          className="h-11 flex-1 rounded-lg border border-[#262626] bg-[#0D0D0D] px-4 text-sm text-[#FAFAFA] placeholder:text-[#7a7a7a] focus:outline-none focus:ring-2 focus:ring-[#FFB800]"
        />
        <div className="flex gap-2">
          <select
            aria-label="Filter by availability"
            value={status}
            onChange={(e) => setStatus(e.target.value as "all" | "available" | "planned")}
            className="h-11 rounded-lg border border-[#262626] bg-[#0D0D0D] px-3 text-xs font-semibold text-[#FAFAFA] focus:outline-none focus:ring-2 focus:ring-[#FFB800]"
          >
            <option value="all">All programs</option>
            <option value="available">Available now</option>
            <option value="planned">Planned</option>
          </select>
          <select
            aria-label="Filter by level"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="h-11 rounded-lg border border-[#262626] bg-[#0D0D0D] px-3 text-xs font-semibold text-[#FAFAFA] focus:outline-none focus:ring-2 focus:ring-[#FFB800]"
          >
            {levels.map((item) => (
              <option key={item} value={item}>
                {item === "all" ? "All levels" : item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mt-4 text-xs text-[#A3A3A3]" role="status" aria-live="polite">
        Showing {filtered.length} of {pathways.length} learning pathways
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((pathway) => (
          <article
            key={pathway.slug}
            className="group flex h-full flex-col rounded-2xl border border-[#262626] bg-[#111111] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FFB800]/45 hover:shadow-[0_0_22px_-10px_rgba(255,184,0,0.45)]"
          >
            <div className="flex items-start justify-between gap-3">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                  pathway.status === "available"
                    ? "border border-[#FFB800]/40 bg-[#FFB800]/10 text-[#FFD54A]"
                    : "border border-[#262626] bg-[#0D0D0D] text-[#A3A3A3]"
                }`}
              >
                {pathway.status === "available" ? (
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <Clock className="h-3 w-3" aria-hidden="true" />
                )}
                {pathway.status === "available" ? "Available" : "Planned"}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#7a7a7a]">
                {pathway.level}
              </span>
            </div>

            <h3 className="mt-4 text-lg font-extrabold leading-snug tracking-tight text-[#FAFAFA]">
              {pathway.shortTitle}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-[#A3A3A3]">{pathway.tagline}</p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {pathway.tools.slice(0, 3).map((tool) => (
                <span
                  key={tool}
                  className="rounded-md border border-[#262626] bg-[#0D0D0D] px-2 py-0.5 text-[10px] font-medium text-[#A3A3A3]"
                >
                  {tool}
                </span>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#262626] pt-4">
              <Link
                href={`/academy/courses/${pathway.slug}`}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#FFD54A] transition-colors hover:text-[#FFF0A3]"
              >
                View pathway
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              {pathway.status === "available" && (
                <TrackedLink
                  href={academyRegistrationUrl}
                  event="academy_apply_click"
                  eventParams={{ location: "pathway_card", pathway: pathway.slug }}
                  className="ml-auto inline-flex h-8 items-center rounded-lg border border-[#FFB800]/60 bg-[#0D0D0D] px-3 text-[11px] font-bold text-[#FFD54A] transition-colors hover:border-[#FFB800] hover:bg-[#111111]"
                >
                  Apply
                </TrackedLink>
              )}
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-6 rounded-2xl border border-[#262626] bg-[#111111] p-6 text-center text-sm text-[#A3A3A3]">
          No pathways match your filters. Try a broader search or select All programs.
        </div>
      )}
    </div>
  );
}
