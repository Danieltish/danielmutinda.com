import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import TrackedLink from "@/components/TrackedLink";
import TrackPageView from "@/components/TrackPageView";
import ShareButtons from "@/components/ShareButtons";
import { getPathway, pathways } from "@/data/academy";
import { academyRegistrationUrl, siteConfig } from "@/data/site";
import { defaultOgImage, jsonLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return pathways.map((pathway) => ({ slug: pathway.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pathway = getPathway(slug);
  if (!pathway) return { title: "Pathway Not Found" };

  return {
    title: { absolute: `${pathway.title} Training | TISH Academy` },
    description: `${pathway.description} Learn at TISH Academy with practical projects, mentorship and a clear pathway from beginner to professional.`,
    keywords: [...pathway.keywords, "TISH Academy", "programming courses in Kenya", "coding classes in Nairobi"],
    alternates: { canonical: `/academy/courses/${pathway.slug}` },
    openGraph: {
      title: `${pathway.title} | TISH Academy`,
      description: pathway.tagline,
      url: `${siteConfig.url}/academy/courses/${pathway.slug}`,
      type: "website",
      images: [defaultOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${pathway.title} | TISH Academy`,
      description: pathway.tagline,
      images: ["/og-image.png"],
    },
  };
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pathway = getPathway(slug);
  if (!pathway) notFound();

  const related = pathways
    .filter((item) => item.slug !== pathway.slug && (item.level === pathway.level || item.relatedRoadmap === pathway.relatedRoadmap))
    .slice(0, 3);

  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: pathway.title,
    description: pathway.description,
    provider: {
      "@type": "EducationalOrganization",
      "@id": `${siteConfig.url}/academy#organization`,
      name: "TISH Academy",
      url: `${siteConfig.url}/academy`,
      parentOrganization: { "@type": "Organization", "@id": `${siteConfig.url}/#organization`, name: "BuildByMutinda" },
    },
    educationalLevel: pathway.level,
    teaches: pathway.outcomes,
    url: `${siteConfig.url}/academy/courses/${pathway.slug}`,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "TISH Academy", item: `${siteConfig.url}/academy` },
      { "@type": "ListItem", position: 3, name: pathway.title, item: `${siteConfig.url}/academy/courses/${pathway.slug}` },
    ],
  };

  const pageUrl = `${siteConfig.url}/academy/courses/${pathway.slug}`;

  return (
    <div className="flex flex-col">
      <TrackPageView event="academy_course_view" params={{ course: pathway.slug }} />

      <section className="hero-atmosphere border-b border-[#262626]">
        <div className="container mx-auto max-w-6xl px-6 py-12 md:py-16">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#A3A3A3]">
            <Link href="/" className="hover:text-[#FFD54A]">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/academy" className="hover:text-[#FFD54A]">TISH Academy</Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#FAFAFA]">{pathway.shortTitle}</span>
          </nav>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                pathway.status === "available"
                  ? "border border-[#FFB800]/40 bg-[#FFB800]/10 text-[#FFD54A]"
                  : "border border-[#262626] bg-[#111111] text-[#A3A3A3]"
              }`}
            >
              {pathway.status === "available" ? <CheckCircle2 className="h-3 w-3" aria-hidden="true" /> : <Clock className="h-3 w-3" aria-hidden="true" />}
              {pathway.status === "available" ? "Available program" : "Planned program"}
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#7a7a7a]">{pathway.level}</span>
          </div>

          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-[1.08] tracking-[-0.04em] text-[#FAFAFA] sm:text-5xl">
            {pathway.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#A3A3A3] sm:text-lg">{pathway.description}</p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {pathway.status === "available" ? (
              <TrackedLink
                href={academyRegistrationUrl}
                event="academy_apply_click"
                eventParams={{ location: "course_hero", pathway: pathway.slug }}
                className="bg-gold-metallic inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold"
              >
                Apply for Next Cohort
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </TrackedLink>
            ) : (
              <TrackedLink
                href="/academy#academy-lead-form"
                event="academy_waiting_list_intent"
                eventParams={{ location: "course_hero_planned", pathway: pathway.slug }}
                className="bg-gold-metallic inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold"
              >
                Register Interest
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </TrackedLink>
            )}
            <Link href="/academy#academy-lead-form" className="btn-gold-secondary inline-flex h-11 items-center justify-center rounded-xl px-5 text-sm font-bold">
              Request Course Information
            </Link>
            <Link href="/academy#pathways" className="btn-gold-secondary inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All pathways
            </Link>
          </div>
          {pathway.status === "planned" && (
            <p className="mt-3 text-xs text-[#A3A3A3]">
              This pathway is planned. Register your interest or join the waiting list and you will be contacted when it becomes available.
            </p>
          )}
          <ShareButtons title={`${pathway.title} — TISH Academy`} url={pageUrl} compact />
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-[#FAFAFA]">What you will learn</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A3A3A3] sm:text-base">{pathway.tagline}</p>
              <ul className="mt-5 space-y-3">
                {pathway.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-3 text-sm leading-relaxed text-[#FAFAFA]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FFB800]" aria-hidden="true" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-[#FAFAFA]">Curriculum</h2>
              <ol className="mt-5 space-y-3">
                {pathway.curriculum.map((topic, index) => (
                  <li key={topic} className="flex gap-3 rounded-xl border border-[#262626] bg-[#111111] p-4 text-sm leading-relaxed text-[#FAFAFA]">
                    <span className="font-mono text-xs font-bold text-[#FFB800]">{String(index + 1).padStart(2, "0")}</span>
                    <span>{topic}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="space-y-5">
            <div className="rounded-2xl border border-[#262626] bg-[#111111] p-5">
              <h2 className="text-base font-extrabold text-[#FAFAFA]">Prerequisites</h2>
              <ul className="mt-3 space-y-2">
                {pathway.prerequisites.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[#A3A3A3]">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#FFB800]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#262626] bg-[#111111] p-5">
              <h2 className="text-base font-extrabold text-[#FAFAFA]">Tools &amp; technologies</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {pathway.tools.map((tool) => (
                  <span key={tool} className="rounded-md border border-[#262626] bg-[#0D0D0D] px-2.5 py-1 text-xs font-medium text-[#A3A3A3]">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#FFB800]/30 bg-[#111111] p-5">
              <h2 className="text-base font-extrabold text-[#FAFAFA]">Practical projects</h2>
              <ul className="mt-3 space-y-2">
                {pathway.projects.map((project) => (
                  <li key={project} className="flex items-start gap-2 text-sm text-[#A3A3A3]">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#FFB800]" />
                    {project}
                  </li>
                ))}
              </ul>
            </div>

            {pathway.relatedRoadmap && (
              <Link
                href="/academy#roadmaps"
                className="btn-gold-secondary flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold"
              >
                Explore related learning roadmap
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-[#262626] bg-[#0D0D0D]">
          <div className="container mx-auto max-w-6xl px-6 py-12 md:py-16">
            <SectionHeading eyebrow="Related Pathways" title="Explore similar learning paths" />
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/academy/courses/${item.slug}`}
                  className="group rounded-2xl border border-[#262626] bg-[#111111] p-5 transition-colors hover:border-[#FFB800]/45"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#FFB800]">{item.level}</span>
                  <h3 className="mt-2 text-base font-extrabold text-[#FAFAFA] group-hover:text-[#FFD54A]">{item.shortTitle}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">{item.tagline}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(courseSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema)} />
    </div>
  );
}
