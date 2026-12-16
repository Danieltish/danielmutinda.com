import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import ProjectCard from "@/components/ProjectCard";
import TrackedLink from "@/components/TrackedLink";
import { getProject, projects } from "@/data/projects";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { jsonLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.name} — Case Study`,
    description: project.tagline,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.name} Case Study | TISH`,
      description: project.tagline,
      url: `${siteConfig.url}/projects/${project.slug}`,
      images: [project.image || project.logo],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const relatedServices = services
    .filter((service) => service.relatedProjects.includes(project.slug))
    .slice(0, 3);
  const moreProjects = projects.filter((item) => item.slug !== project.slug).slice(0, 2);

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.description,
    about: project.category,
    keywords: project.techStack.join(", "),
    url: `${siteConfig.url}/projects/${project.slug}`,
    sameAs: project.link,
    creator: {
      "@type": "Person",
      name: siteConfig.legalName,
      alternateName: siteConfig.name,
      url: siteConfig.url,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${siteConfig.url}/projects` },
      {
        "@type": "ListItem",
        position: 3,
        name: project.name,
        item: `${siteConfig.url}/projects/${project.slug}`,
      },
    ],
  };

  return (
    <div className="flex flex-col">
      <section className="border-b border-white/10 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.12),transparent_55%)]">
        <div className="container mx-auto max-w-6xl px-6 py-12 md:py-16">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
            <Link href="/" className="transition-colors hover:text-zinc-300">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/projects" className="transition-colors hover:text-zinc-300">
              Projects
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-zinc-300">{project.name}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <span className="inline-flex rounded-full border border-blue-500/25 bg-blue-500/10 px-3 py-1 text-[11px] font-semibold text-blue-300">
                {project.category}
              </span>
              <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-[-0.045em] text-white sm:text-5xl">
                {project.name}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                {project.tagline}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-bold text-white transition-colors hover:bg-blue-500"
                >
                  {project.linkLabel}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <TrackedLink
                  href={`/?intent=start-project&service=${
                    relatedServices[0]?.slug || "website-web-application-development"
                  }#contact`}
                  event="cta_click"
                  eventParams={{ cta: "start_a_project", location: "project_case_study", project: project.slug }}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/15 px-5 text-sm font-bold text-white transition-colors hover:border-blue-500/50 hover:bg-white/[0.04]"
                >
                  Build Something Similar
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </TrackedLink>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950">
              {project.image ? (
                <div className="relative aspect-[16/10]">
                  <Image
                    src={project.image}
                    alt={project.imageAlt || `${project.name} screenshot`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>
              ) : (
                <div className="flex aspect-[16/10] items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.18),transparent_60%)] p-10">
                  <div className="flex h-32 w-32 items-center justify-center rounded-3xl border border-white/10 bg-black/50 p-5 shadow-2xl">
                    <Image
                      src={project.logo}
                      alt={`${project.name} logo`}
                      width={112}
                      height={112}
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>
              )}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-3">
                <span className="text-xs text-zinc-500">Live link</span>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="truncate text-xs font-semibold text-blue-400 hover:text-blue-300"
                >
                  {project.link.replace(/^https?:\/\//, "")}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-white">Overview</h2>
              <p className="mt-3 text-base leading-relaxed text-zinc-400">{project.description}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <h2 className="text-lg font-bold text-white">The problem</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400 sm:text-base">{project.problem}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <h2 className="text-lg font-bold text-white">The approach</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400 sm:text-base">{project.approach}</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <h2 className="text-lg font-bold text-white">My contribution</h2>
              <ul className="mt-4 space-y-3">
                {project.contribution.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-blue-500/20 bg-blue-500/[0.05] p-6">
              <h2 className="text-lg font-bold text-white">Delivered outcomes</h2>
              <ul className="mt-4 space-y-3">
                {project.outcomes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-blue-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <h2 className="text-lg font-bold text-white">Technology stack</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/10 bg-black/40 px-2.5 py-1 text-xs font-medium text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {relatedServices.length > 0 && (
        <section className="border-y border-white/10 bg-white/[0.015]">
          <div className="container mx-auto max-w-6xl px-6 py-12 md:py-16">
            <SectionHeading
              eyebrow="Services Used"
              title="Capabilities behind this project"
              description="Interested in similar work? Explore the services applied here."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((service) => (
                <ServiceCard key={service.slug} service={service} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="container mx-auto max-w-6xl px-6 py-12 md:py-16">
        <SectionHeading eyebrow="More Work" title="Explore other projects" />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {moreProjects.map((item) => (
            <ProjectCard key={item.slug} project={item} />
          ))}
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-6 pb-16 md:pb-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-blue-500/20 bg-[linear-gradient(135deg,rgba(59,130,246,0.12),rgba(5,5,5,0.4)_60%)] p-7 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Have a similar platform in mind?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Let&apos;s scope your project together. Book a free consultation or request a quote.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <TrackedLink
              href="/?intent=book-consultation#contact"
              event="cta_click"
              eventParams={{ cta: "book_consultation", location: "project_case_study_cta", project: project.slug }}
              className="inline-flex h-11 items-center justify-center rounded-xl bg-blue-600 px-5 text-sm font-bold text-white transition-colors hover:bg-blue-500"
            >
              Book a Consultation
            </TrackedLink>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(projectSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema)} />
    </div>
  );
}
