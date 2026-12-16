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
    title: `${project.name} Case Study — ${project.category}`,
    description: `${project.tagline} Case study by Daniel Mutinda (TISH), BuildByMutinda.`,
    keywords: [...project.techStack, project.category, project.name, "case study", "Daniel Mutinda", "TISH", "BuildByMutinda"],
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.name} Case Study | TISH · BuildByMutinda`,
      description: project.tagline,
      url: `${siteConfig.url}/projects/${project.slug}`,
      images: [project.image || "/og-image.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} Case Study | TISH · BuildByMutinda`,
      description: project.tagline,
      images: [project.image || "/og-image.png"],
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
      "@id": `${siteConfig.url}/#person`,
      name: siteConfig.legalName,
      alternateName: siteConfig.name,
      url: `${siteConfig.url}/about`,
    },
    publisher: { "@type": "Organization", "@id": `${siteConfig.url}/#organization`, name: "BuildByMutinda" },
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
      <section className="border-b border-[#262626] bg-[radial-gradient(circle_at_top_right,rgba(232,166,0,0.12),transparent_55%)]">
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
              <span className="inline-flex rounded-full border border-gold-500/25 bg-gold-500/10 px-3 py-1 text-[11px] font-semibold text-gold-300">
                {project.category}
              </span>
              <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-[-0.045em] text-white sm:text-5xl">
                {project.name}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A3A3A3] sm:text-lg">
                {project.tagline}
              </p>
              <p className="mt-3 text-xs text-[#A3A3A3]">
                Case study by{" "}
                <Link href="/about" className="font-semibold text-[#FFD54A] hover:text-[#FFF0A3]">
                  Daniel Mutinda (TISH)
                </Link>{" "}
                · BuildByMutinda
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
 className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gold-metallic px-5 text-sm font-bold text-white transition-colors "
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
                  className="btn-gold-secondary inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#262626] px-5 text-sm font-bold text-white transition-colors hover:border-gold-500/50 hover:bg-[#151515]"
                >
                  Build Something Similar
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </TrackedLink>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-[#262626] bg-[#111111]">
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
                <div className="flex aspect-[16/10] items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(232,166,0,0.18),transparent_60%)] p-10">
                  <div className="flex h-32 w-32 items-center justify-center rounded-3xl border border-[#262626] bg-black/50 p-5 shadow-2xl">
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
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#262626] px-4 py-3">
                <span className="text-xs text-zinc-500">Live link</span>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="truncate text-xs font-semibold text-gold-400 hover:text-gold-300"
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
              <p className="mt-3 text-base leading-relaxed text-[#A3A3A3]">{project.description}</p>
            </div>
            <div className="rounded-2xl border border-[#262626] bg-[#111111] p-6">
              <h2 className="text-lg font-bold text-white">The problem</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3] sm:text-base">{project.problem}</p>
            </div>
            <div className="rounded-2xl border border-[#262626] bg-[#111111] p-6">
              <h2 className="text-lg font-bold text-white">The approach</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3] sm:text-base">{project.approach}</p>
            </div>
            <div className="rounded-2xl border border-[#262626] bg-[#111111] p-6">
              <h2 className="text-lg font-bold text-white">Challenges addressed</h2>
              <ul className="mt-3 space-y-2.5">
                {project.challenges.map((challenge) => (
                  <li key={challenge} className="flex items-start gap-3 text-sm leading-relaxed text-[#A3A3A3]">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#FFB800]" />
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-[#262626] bg-[#111111] p-6">
              <h2 className="text-lg font-bold text-white">My contribution</h2>
              <ul className="mt-4 space-y-3">
                {project.contribution.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-gold-500/20 bg-gold-500/[0.05] p-6">
              <h2 className="text-lg font-bold text-white">Delivered outcomes</h2>
              <ul className="mt-4 space-y-3">
                {project.outcomes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#262626] bg-[#111111] p-6">
              <h2 className="text-lg font-bold text-white">Technology stack</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#262626] bg-[#0D0D0D] px-2.5 py-1 text-xs font-medium text-zinc-300"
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
        <section className="border-y border-[#262626] bg-[#0D0D0D]">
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
        <div className="flex flex-col items-start justify-between gap-6 gold-panel rounded-3xl p-7 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Have a similar platform in mind?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
              Let&apos;s scope your project together. Book a free consultation or request a quote.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <TrackedLink
              href="/?intent=book-consultation#contact"
              event="cta_click"
              eventParams={{ cta: "book_consultation", location: "project_case_study_cta", project: project.slug }}
 className="inline-flex h-11 items-center justify-center rounded-xl bg-gold-metallic px-5 text-sm font-bold text-white transition-colors "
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
