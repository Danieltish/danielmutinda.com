import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Download, ExternalLink } from "lucide-react";
import TrackedLink from "@/components/TrackedLink";
import TrackPageView from "@/components/TrackPageView";
import ShareButtons from "@/components/ShareButtons";
import { getPathway } from "@/data/academy";
import { getResource, resources } from "@/data/academy-resources";
import { siteConfig } from "@/data/site";
import { defaultOgImage, jsonLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return resources.map((resource) => ({ slug: resource.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResource(slug);
  if (!resource) return { title: "Resource Not Found" };

  return {
    title: { absolute: `${resource.title} | TISH Academy` },
    description: resource.description,
    keywords: [...resource.technologies, resource.category, "TISH Academy", "free programming resources Kenya"],
    alternates: { canonical: `/academy/resources/${resource.slug}` },
    openGraph: {
      title: `${resource.title} | TISH Academy`,
      description: resource.description,
      url: `${siteConfig.url}/academy/resources/${resource.slug}`,
      type: "article",
      images: [defaultOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${resource.title} | TISH Academy`,
      description: resource.description,
      images: ["/og-image.png"],
    },
  };
}

export default async function ResourcePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resource = getResource(slug);
  if (!resource) notFound();

  const pathway = resource.relatedPathway ? getPathway(resource.relatedPathway) : undefined;
  const relatedResources = resources
    .filter((item) => item.slug !== resource.slug && (item.category === resource.category || item.difficulty === resource.difficulty))
    .slice(0, 3);
  const pageUrl = `${siteConfig.url}/academy/resources/${resource.slug}`;

  const resourceSchema = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: resource.title,
    description: resource.description,
    learningResourceType: resource.category,
    educationalLevel: resource.difficulty,
    inLanguage: "en",
    url: pageUrl,
    isAccessibleForFree: true,
    teaches: resource.technologies,
    author: {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,
      name: siteConfig.legalName,
      alternateName: siteConfig.name,
      url: `${siteConfig.url}/about`,
    },
    publisher: {
      "@type": "EducationalOrganization",
      "@id": `${siteConfig.url}/academy#organization`,
      name: "TISH Academy",
      url: `${siteConfig.url}/academy`,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "TISH Academy", item: `${siteConfig.url}/academy` },
      { "@type": "ListItem", position: 3, name: "Resources", item: `${siteConfig.url}/academy#resources` },
      { "@type": "ListItem", position: 4, name: resource.title, item: pageUrl },
    ],
  };

  return (
    <div className="flex flex-col">
      <TrackPageView event="academy_resource_view" params={{ resource: resource.slug }} />

      <article className="container mx-auto max-w-3xl px-6 py-12 md:py-16">
        <Link
          href="/academy#resources"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A3A3A3] transition-colors hover:text-[#FFD54A]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Free resource centre
        </Link>

        <div className="mt-7 flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-[#FFB800]/40 bg-[#FFB800]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#FFD54A]">
            {resource.category}
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#7a7a7a]">
            {resource.difficulty} · {resource.format} · {resource.readingTime}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-[-0.035em] text-[#FAFAFA] sm:text-4xl">
          {resource.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#A3A3A3] sm:text-lg">{resource.description}</p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {resource.technologies.map((tech) => (
            <span key={tech} className="rounded-md border border-[#262626] bg-[#111111] px-2.5 py-1 text-xs text-[#A3A3A3]">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {resource.downloadUrl && (
            <TrackedLink
              href={resource.downloadUrl}
              event="academy_resource_download"
              eventParams={{ resource: resource.slug, location: "resource_page" }}
              className="bg-gold-metallic inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download roadmap
            </TrackedLink>
          )}
          {resource.externalUrl && (
            <a
              href={resource.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-secondary inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold"
            >
              {resource.externalLabel || "Visit resource"}
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>

        <ShareButtons title={resource.title} url={pageUrl} />

        <div className="mt-10 space-y-8 border-t border-[#262626] pt-8">
          {resource.sections.map((section, index) => (
            <section key={section.heading || index}>
              {section.heading && (
                <h2 className="text-xl font-extrabold tracking-tight text-[#FAFAFA] sm:text-2xl">
                  {section.heading}
                </h2>
              )}
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-base leading-relaxed text-[#A3A3A3]">
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="mt-4 space-y-2.5">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3 text-sm leading-relaxed text-[#FAFAFA] sm:text-base">
                      <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#FFB800]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
              {section.code && (
                <pre className="mt-4 overflow-x-auto rounded-xl border border-[#262626] bg-[#111111] p-4 text-xs leading-relaxed text-[#FAFAFA]">
                  <code>{section.code}</code>
                </pre>
              )}
            </section>
          ))}
        </div>

        <div className="gold-panel mt-12 rounded-3xl p-6 sm:p-8">
          <h2 className="text-xl font-extrabold tracking-tight text-[#FAFAFA]">
            Want guided practice and mentorship?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">
            Explore TISH Academy pathways or apply for the next cohort to learn with structure, projects and feedback.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            {pathway && (
              <Link
                href={`/academy/courses/${pathway.slug}`}
                className="bg-gold-metallic inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold"
              >
                View related pathway
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
            <Link
              href="/academy#pathways"
              className="btn-gold-secondary inline-flex h-11 items-center justify-center rounded-xl px-5 text-sm font-bold"
            >
              Explore all pathways
            </Link>
          </div>
        </div>
      </article>

      {relatedResources.length > 0 && (
        <section className="border-t border-[#262626] bg-[#0D0D0D]">
          <div className="container mx-auto max-w-3xl px-6 py-12">
            <h2 className="text-xl font-extrabold tracking-tight text-[#FAFAFA]">More free resources</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {relatedResources.map((item) => (
                <Link
                  key={item.slug}
                  href={`/academy/resources/${item.slug}`}
                  className="rounded-2xl border border-[#262626] bg-[#111111] p-4 text-sm font-bold text-[#FAFAFA] transition-colors hover:border-[#FFB800]/45 hover:text-[#FFD54A]"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(resourceSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema)} />
    </div>
  );
}
