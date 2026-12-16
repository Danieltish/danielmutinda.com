"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Download, Search } from "lucide-react";
import type { AcademyResource } from "@/data/academy-resources";

export default function ResourceCenter({ resources }: { resources: AcademyResource[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [technology, setTechnology] = useState("all");

  const categories = useMemo(() => ["all", ...Array.from(new Set(resources.map((r) => r.category)))], [resources]);
  const technologies = useMemo(
    () => ["all", ...Array.from(new Set(resources.flatMap((r) => r.technologies)))].sort((a, b) => a.localeCompare(b)),
    [resources]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return resources.filter((resource) => {
      if (category !== "all" && resource.category !== category) return false;
      if (difficulty !== "all" && resource.difficulty !== difficulty) return false;
      if (technology !== "all" && !resource.technologies.includes(technology)) return false;
      if (!q) return true;
      return (
        resource.title.toLowerCase().includes(q) ||
        resource.description.toLowerCase().includes(q) ||
        resource.category.toLowerCase().includes(q) ||
        resource.technologies.some((tech) => tech.toLowerCase().includes(q))
      );
    });
  }, [resources, query, category, difficulty, technology]);

  return (
    <div>
      <div className="rounded-2xl border border-[#262626] bg-[#111111] p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#FFB800]" aria-hidden="true" />
          <label htmlFor="resource-search" className="sr-only">
            Search free learning resources
          </label>
          <input
            id="resource-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tutorials, cheat sheets, AI prompts, project ideas..."
            className="h-11 w-full rounded-lg border border-[#262626] bg-[#0D0D0D] pl-10 pr-4 text-sm text-[#FAFAFA] placeholder:text-[#7a7a7a] focus:outline-none focus:ring-2 focus:ring-[#FFB800]"
          />
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          <select
            aria-label="Filter resources by category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="h-10 rounded-lg border border-[#262626] bg-[#0D0D0D] px-3 text-xs font-semibold text-[#FAFAFA] focus:outline-none focus:ring-2 focus:ring-[#FFB800]"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item === "all" ? "All categories" : item}
              </option>
            ))}
          </select>
          <select
            aria-label="Filter resources by difficulty"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="h-10 rounded-lg border border-[#262626] bg-[#0D0D0D] px-3 text-xs font-semibold text-[#FAFAFA] focus:outline-none focus:ring-2 focus:ring-[#FFB800]"
          >
            <option value="all">All difficulties</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
          <select
            aria-label="Filter resources by technology"
            value={technology}
            onChange={(e) => setTechnology(e.target.value)}
            className="h-10 rounded-lg border border-[#262626] bg-[#0D0D0D] px-3 text-xs font-semibold text-[#FAFAFA] focus:outline-none focus:ring-2 focus:ring-[#FFB800]"
          >
            {technologies.map((item) => (
              <option key={item} value={item}>
                {item === "all" ? "All technologies" : item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mt-4 text-xs text-[#A3A3A3]" role="status" aria-live="polite">
        Showing {filtered.length} of {resources.length} free resources
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((resource) => (
          <article
            key={resource.slug}
            className="group flex h-full flex-col rounded-2xl border border-[#262626] bg-[#111111] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FFB800]/40 hover:shadow-[0_0_20px_-12px_rgba(255,184,0,0.45)]"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[#FFB800]/35 bg-[#FFB800]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FFD54A]">
                {resource.category}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#7a7a7a]">
                {resource.difficulty}
              </span>
            </div>
            <h3 className="mt-3 text-base font-extrabold leading-snug tracking-tight text-[#FAFAFA] group-hover:text-[#FFD54A]">
              <Link href={`/academy/resources/${resource.slug}`}>{resource.title}</Link>
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-[#A3A3A3]">{resource.description}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {resource.technologies.slice(0, 3).map((tech) => (
                <span key={tech} className="rounded-md border border-[#262626] bg-[#0D0D0D] px-2 py-0.5 text-[10px] text-[#A3A3A3]">
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#262626] pt-3">
              <Link
                href={`/academy/resources/${resource.slug}`}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#FFD54A] hover:text-[#FFF0A3]"
              >
                Open resource
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              {resource.downloadUrl && (
                <a
                  href={resource.downloadUrl}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#A3A3A3] hover:text-[#FFD54A]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-6 rounded-2xl border border-[#262626] bg-[#111111] p-6 text-center text-sm text-[#A3A3A3]">
          No resources match those filters. Try clearing search or selecting all categories.
        </p>
      )}
    </div>
  );
}
