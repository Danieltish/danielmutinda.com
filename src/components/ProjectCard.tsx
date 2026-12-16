import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#262626] bg-[#111111] transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/40 hover:shadow-2xl hover:shadow-gold-500/10">
      {/* Visual */}
      <div className="relative h-44 overflow-hidden border-b border-[#262626] bg-[radial-gradient(circle_at_30%_20%,rgba(232,166,0,0.16),transparent_60%)] sm:h-52">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.imageAlt || `${project.name} product screenshot`}
            fill
            sizes="(max-width: 640px) 100vw, 50vw"
            className="object-cover object-top opacity-90 transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-[#262626] bg-black/50 p-4 shadow-2xl transition-transform duration-500 group-hover:scale-105 sm:h-28 sm:w-28">
              <Image
                src={project.logo}
                alt={`${project.name} logo`}
                width={88}
                height={88}
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        )}
        <span className="absolute left-4 top-4 rounded-full border border-[#262626] bg-black/70 px-3 py-1 text-[11px] font-semibold text-zinc-200 backdrop-blur-md">
          {project.category}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-2xl font-extrabold tracking-tight text-white transition-colors duration-300 group-hover:text-gold-400">
          {project.name}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#A3A3A3]">{project.tagline}</p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[#262626] bg-[#0D0D0D] px-2 py-1 text-[11px] font-medium text-zinc-300"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="rounded-md border border-[#262626] bg-[#0D0D0D] px-2 py-1 text-[11px] font-medium text-[#A3A3A3]">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex h-10 items-center justify-center rounded-lg bg-white px-4 text-xs font-bold text-black transition-colors hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            View Case Study
          </Link>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold-secondary inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-[#262626] px-4 text-xs font-bold text-white transition-colors hover:border-gold-500/50 hover:bg-gold-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            {project.linkLabel}
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
