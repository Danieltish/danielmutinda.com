"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CheckCircle2, ChevronDown, Download, ArrowRight } from "lucide-react";
import TrackedLink from "@/components/TrackedLink";
import { academyRegistrationUrl } from "@/data/site";
import { trackEvent } from "@/lib/analytics";
import type { Roadmap } from "@/data/academy";

const STORAGE_KEY = "tish-academy-roadmap-progress-v1";

type ProgressMap = Record<string, string[]>;

export default function RoadmapExplorer({ roadmaps }: { roadmaps: Roadmap[] }) {
  const [activeSlug, setActiveSlug] = useState(roadmaps[0]?.slug ?? "");
  const [openModule, setOpenModule] = useState<string | null>(roadmaps[0]?.modules[0]?.id ?? null);
  const [completed, setCompleted] = useState<ProgressMap>({});

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) setCompleted(JSON.parse(saved) as ProgressMap);
      } catch {
        // ignore invalid storage
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const roadmap = useMemo(
    () => roadmaps.find((item) => item.slug === activeSlug) ?? roadmaps[0],
    [roadmaps, activeSlug]
  );

  const doneIds = completed[roadmap.slug] ?? [];
  const percent = roadmap.modules.length
    ? Math.round((doneIds.filter((id) => roadmap.modules.some((m) => m.id === id)).length / roadmap.modules.length) * 100)
    : 0;

  function selectRoadmap(slug: string) {
    setActiveSlug(slug);
    const next = roadmaps.find((item) => item.slug === slug);
    setOpenModule(next?.modules[0]?.id ?? null);
    trackEvent("academy_roadmap_view", { roadmap: slug });
  }

  function toggleModule(id: string, done: boolean) {
    setCompleted((prev) => {
      const current = new Set(prev[roadmap.slug] ?? []);
      if (done) current.add(id);
      else current.delete(id);
      const next = { ...prev, [roadmap.slug]: Array.from(current) };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // storage may be unavailable
      }
      return next;
    });
    trackEvent("academy_roadmap_progress", { roadmap: roadmap.slug, module: id, completed: done });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
      <div>
        <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
          {roadmaps.map((item) => {
            const active = item.slug === roadmap.slug;
            const itemDone = (completed[item.slug] ?? []).filter((id) =>
              item.modules.some((m) => m.id === id)
            ).length;
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => selectRoadmap(item.slug)}
                aria-pressed={active}
                className={`shrink-0 rounded-xl border px-4 py-3 text-left text-xs font-bold transition-colors lg:w-full ${
                  active
                    ? "border-[#FFB800] bg-[#FFB800]/10 text-[#FFD54A]"
                    : "border-[#262626] bg-[#111111] text-[#A3A3A3] hover:border-[#FFB800]/40 hover:text-[#FAFAFA]"
                }`}
              >
                <span className="block">{item.role}</span>
                <span className="mt-1 block text-[10px] font-medium text-[#7a7a7a]">
                  {itemDone}/{item.modules.length} modules done
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-[#262626] bg-[#111111] p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFB800]">
              {roadmap.level} · Self-paced
            </p>
            <h3 className="mt-2 text-xl font-extrabold tracking-tight text-[#FAFAFA]">
              {roadmap.title}
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A3A3A3]">{roadmap.description}</p>
          </div>
          <a
            href={`/api/academy/roadmap/${roadmap.slug}`}
            onClick={() => trackEvent("academy_resource_download", { resource: `${roadmap.slug}-roadmap` })}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-[#262626] bg-[#0D0D0D] px-4 text-xs font-bold text-[#FAFAFA] transition-colors hover:border-[#FFB800]/60 hover:text-[#FFD54A]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download roadmap
          </a>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between text-xs font-semibold text-[#A3A3A3]">
            <span>Your progress</span>
            <span className="text-[#FFD54A]">{percent}%</span>
          </div>
          <div
            className="mt-2 h-2 overflow-hidden rounded-full bg-[#0D0D0D]"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
            aria-label={`${roadmap.title} progress`}
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#B87500] to-[#FFB800] transition-all duration-500"
              style={{ width: `${percent}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] text-[#7a7a7a]">
            Progress is saved in this browser only. Check a module off as you complete its exercise and milestone.
          </p>
        </div>

        <div className="mt-6 space-y-3">
          {roadmap.modules.map((module, index) => {
            const isOpen = openModule === module.id;
            const isDone = doneIds.includes(module.id);
            return (
              <div key={module.id} className="overflow-hidden rounded-xl border border-[#262626] bg-[#0D0D0D]">
                <div className="flex items-center gap-3 px-4 py-3">
                  <button
                    type="button"
                    onClick={() => toggleModule(module.id, !isDone)}
                    aria-label={isDone ? `Mark ${module.title} incomplete` : `Mark ${module.title} complete`}
                    aria-pressed={isDone}
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors ${
                      isDone
                        ? "border-[#FFB800] bg-[#FFB800] text-[#0A0A0A]"
                        : "border-[#3a3a3a] bg-[#111111] text-transparent hover:border-[#FFB800]/60"
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpenModule(isOpen ? null : module.id)}
                    aria-expanded={isOpen}
                    aria-controls={`roadmap-module-${module.id}`}
                    className="flex flex-1 items-center justify-between gap-3 text-left"
                  >
                    <span className={`text-sm font-bold ${isDone ? "text-[#A3A3A3] line-through" : "text-[#FAFAFA]"}`}>
                      {index + 1}. {module.title}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#FFB800] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
                {isOpen && (
                  <div id={`roadmap-module-${module.id}`} className="border-t border-[#262626] px-4 py-4">
                    <p className="text-sm leading-relaxed text-[#A3A3A3]">{module.description}</p>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#FFB800]">Topics</p>
                        <ul className="mt-2 space-y-1.5">
                          {module.topics.map((topic) => (
                            <li key={topic} className="flex items-start gap-2 text-xs leading-relaxed text-[#A3A3A3]">
                              <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#FFB800]" />
                              {topic}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#FFB800]">Practice exercise</p>
                          <p className="mt-1 text-xs leading-relaxed text-[#A3A3A3]">{module.exercise}</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#FFB800]">Milestone</p>
                          <p className="mt-1 text-xs leading-relaxed text-[#A3A3A3]">{module.milestone}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href={`/academy/courses/${roadmap.pathwaySlug}`}
            className="btn-gold-secondary inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold"
          >
            View full pathway
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <TrackedLink
            href={academyRegistrationUrl}
            event="academy_apply_click"
            eventParams={{ location: "roadmap_explorer", roadmap: roadmap.slug }}
            className="bg-gold-metallic inline-flex h-11 items-center justify-center rounded-xl px-5 text-sm font-bold"
          >
            Apply for Next Cohort
          </TrackedLink>
        </div>
      </div>
    </div>
  );
}
