import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export default function ProjectsSection() {
  return (
    <section id="projects" className="container mx-auto max-w-6xl scroll-mt-24 px-6 py-14 md:py-20">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Selected Work"
          title="Products built, shipped and maintained."
          description="Real platforms across telecom, AI, agritech, professional services and community marketplaces — with live links and case studies."
        />
        <Link
          href="/projects"
          className="inline-flex shrink-0 items-center text-sm font-bold text-blue-400 transition-colors hover:text-blue-300"
        >
          Explore all projects →
        </Link>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
