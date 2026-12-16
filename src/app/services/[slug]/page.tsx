import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ServiceIcon from "@/components/ServiceIcon";
import ServiceCard from "@/components/ServiceCard";
import ProjectCard from "@/components/ProjectCard";
import TrackedLink from "@/components/TrackedLink";
import ContactActions from "@/components/ContactActions";
import { getService, services } from "@/data/services";
import { getProjectsBySlugs } from "@/data/projects";
import { jsonLd } from "@/lib/seo";
import { academyRegistrationUrl, siteConfig } from "@/data/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: service.name,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.name} | TISH`,
      description: service.summary,
      url: `${siteConfig.url}/services/${service.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.name} | TISH`,
      description: service.summary,
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const relatedProjects = getProjectsBySlugs(service.relatedProjects);
  const relatedServices = services
    .filter((item) => item.slug !== service.slug && item.category === service.category)
    .slice(0, 3);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.shortName,
    description: service.summary,
    provider: {
      "@type": "Person",
      name: siteConfig.legalName,
      alternateName: siteConfig.name,
      url: siteConfig.url,
    },
    areaServed: ["Kenya", "Worldwide"],
    url: `${siteConfig.url}/services/${service.slug}`,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.url}/services` },
      {
        "@type": "ListItem",
        position: 3,
        name: service.shortName,
        item: `${siteConfig.url}/services/${service.slug}`,
      },
    ],
  };

  const contactHref = (intent: string) =>
    `/?intent=${intent}&service=${service.slug}#contact`;

  return (
    <div className="flex flex-col">
      <section className="border-b border-white/10 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.12),transparent_55%)]">
        <div className="container mx-auto max-w-6xl px-6 py-12 md:py-16">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
            <Link href="/" className="transition-colors hover:text-zinc-300">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/services" className="transition-colors hover:text-zinc-300">
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-zinc-300">{service.shortName}</span>
          </nav>

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
              <ServiceIcon name={service.icon} className="h-5 w-5" />
            </div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue-400">
              {service.category}
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl text-3xl font-extrabold leading-[1.08] tracking-[-0.04em] text-white sm:text-5xl">
            {service.name}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {service.summary}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {service.slug === "programming-ai-digital-skills-training" && (
              <TrackedLink
                href={academyRegistrationUrl}
                event="academy_register"
                eventParams={{ location: "training_service_hero" }}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-bold text-white transition-colors hover:bg-blue-500"
              >
                Register for TISH Academy
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </TrackedLink>
            )}
            <TrackedLink
              href={contactHref("start-project")}
              event="cta_click"
              eventParams={{ cta: "start_a_project", location: "service_hero", service: service.slug }}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-bold text-white transition-colors hover:bg-blue-500"
            >
              Start a Project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </TrackedLink>
            <TrackedLink
              href={contactHref("request-quote")}
              event="cta_click"
              eventParams={{ cta: "request_quote", location: "service_hero", service: service.slug }}
              className="inline-flex h-11 items-center justify-center rounded-xl border border-white/15 px-5 text-sm font-bold text-white transition-colors hover:border-blue-500/50 hover:bg-white/[0.04]"
            >
              Request a Quote
            </TrackedLink>
            <TrackedLink
              href={contactHref("book-consultation")}
              event="cta_click"
              eventParams={{ cta: "book_consultation", location: "service_hero", service: service.slug }}
              className="inline-flex h-11 items-center justify-center rounded-xl border border-white/15 px-5 text-sm font-bold text-white transition-colors hover:border-blue-500/50 hover:bg-white/[0.04]"
            >
              Book a Consultation
            </TrackedLink>
          </div>

          <div className="mt-6 border-t border-white/10 pt-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400">
              Prefer to talk? Call, text (SMS) or WhatsApp me directly
            </p>
            <ContactActions location="service_hero" className="mt-3" />
          </div>
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              What I offer
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-400">{service.tagline}</p>
            <ul className="mt-6 space-y-3">
              {service.offers.map((offer) => (
                <li key={offer} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" aria-hidden="true" />
                  <span>{offer}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <h2 className="text-lg font-bold text-white">Business problems I solve</h2>
              <ul className="mt-4 space-y-3">
                {service.problems.map((problem) => (
                  <li key={problem} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-400">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-blue-500" />
                    <span>{problem}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-blue-500/20 bg-blue-500/[0.05] p-6">
              <h2 className="text-lg font-bold text-white">What you can expect</h2>
              <ul className="mt-4 space-y-3">
                {service.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-blue-400" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section className="border-y border-white/10 bg-white/[0.015]">
          <div className="container mx-auto max-w-6xl px-6 py-12 md:py-16">
            <SectionHeading
              eyebrow="Relevant Projects"
              title="Work connected to this service"
              description="Selected platforms and products where these capabilities were applied."
            />
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {relatedProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}

      {relatedServices.length > 0 && (
        <section className="container mx-auto max-w-6xl px-6 py-12 md:py-16">
          <SectionHeading eyebrow="Related Services" title="Explore related capabilities" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedServices.map((item) => (
              <ServiceCard key={item.slug} service={item} />
            ))}
          </div>
        </section>
      )}

      <section className="container mx-auto max-w-6xl px-6 pb-16 md:pb-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-blue-500/20 bg-[linear-gradient(135deg,rgba(59,130,246,0.12),rgba(5,5,5,0.4)_60%)] p-7 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Ready to discuss your {service.shortName.toLowerCase()} needs?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Start with a free consultation. We&apos;ll clarify the scope, timeline and next steps.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            {service.slug === "programming-ai-digital-skills-training" && (
              <TrackedLink
                href={academyRegistrationUrl}
                event="academy_register"
                eventParams={{ location: "training_service_footer" }}
                className="inline-flex h-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 px-5 text-sm font-bold text-white transition-colors hover:bg-blue-500"
              >
                Register for TISH Academy
              </TrackedLink>
            )}
            <TrackedLink
              href={contactHref("book-consultation")}
              event="cta_click"
              eventParams={{ cta: "book_consultation", location: "service_footer", service: service.slug }}
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-xl border border-white/15 px-5 text-sm font-bold text-white transition-colors hover:border-blue-500/50 hover:bg-white/[0.04]"
            >
              Book a Free Consultation
            </TrackedLink>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(serviceSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema)} />
    </div>
  );
}
