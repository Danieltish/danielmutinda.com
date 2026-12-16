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
import { getService, serviceFaqs, serviceProcess, services } from "@/data/services";
import { getProjectsBySlugs } from "@/data/projects";
import { defaultOgImage, jsonLd } from "@/lib/seo";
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
    title: `${service.name} in Kenya & Internationally`,
    description: `${service.summary} Serving clients in Nairobi, Kenya, Africa and internationally.`,
    keywords: [
      service.shortName,
      `${service.shortName} Kenya`,
      `${service.shortName} Nairobi`,
      "technology services Kenya",
      "BuildByMutinda",
      "TISH",
    ],
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.name} | TISH · BuildByMutinda`,
      description: service.summary,
      url: `${siteConfig.url}/services/${service.slug}`,
      type: "website",
      images: [defaultOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.name} | TISH · BuildByMutinda`,
      description: service.summary,
      images: ["/og-image.png"],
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
  const processSteps = serviceProcess[service.slug];
  const faqs = serviceFaqs[service.slug];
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
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: "BuildByMutinda",
      alternateName: "TISH",
      url: siteConfig.url,
      founder: { "@type": "Person", "@id": `${siteConfig.url}/#person`, name: siteConfig.legalName },
    },
    areaServed: ["Nairobi", "Kenya", "East Africa", "Africa", "Worldwide"],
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

  const faqSchema = faqs
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      }
    : null;

  const contactHref = (intent: string) =>
    `/?intent=${intent}&service=${service.slug}#contact`;

  return (
    <div className="flex flex-col">
      <section className="border-b border-[#262626] bg-[radial-gradient(circle_at_top_right,rgba(232,166,0,0.12),transparent_55%)]">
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
            <div className="gold-icon-tile flex h-11 w-11 items-center justify-center rounded-xl border border-gold-500/20 bg-gold-500/10 text-gold-400">
              <ServiceIcon name={service.icon} className="h-5 w-5" />
            </div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold-400">
              {service.category}
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl text-3xl font-extrabold leading-[1.08] tracking-[-0.04em] text-white sm:text-5xl">
            {service.name}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A3A3A3] sm:text-lg">
            {service.summary}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {service.slug === "programming-ai-digital-skills-training" && (
              <TrackedLink
                href={academyRegistrationUrl}
                event="academy_register"
                eventParams={{ location: "training_service_hero" }}
 className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gold-metallic px-5 text-sm font-bold text-white transition-colors "
              >
                Register for TISH Academy
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </TrackedLink>
            )}
            <TrackedLink
              href={contactHref("start-project")}
              event="cta_click"
              eventParams={{ cta: "start_a_project", location: "service_hero", service: service.slug }}
 className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gold-metallic px-5 text-sm font-bold text-white transition-colors "
            >
              Start a Project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </TrackedLink>
            <TrackedLink
              href={contactHref("request-quote")}
              event="cta_click"
              eventParams={{ cta: "request_quote", location: "service_hero", service: service.slug }}
              className="btn-gold-secondary inline-flex h-11 items-center justify-center rounded-xl border border-[#262626] px-5 text-sm font-bold text-white transition-colors hover:border-gold-500/50 hover:bg-[#151515]"
            >
              Request a Quote
            </TrackedLink>
            <TrackedLink
              href={contactHref("book-consultation")}
              event="cta_click"
              eventParams={{ cta: "book_consultation", location: "service_hero", service: service.slug }}
              className="btn-gold-secondary inline-flex h-11 items-center justify-center rounded-xl border border-[#262626] px-5 text-sm font-bold text-white transition-colors hover:border-gold-500/50 hover:bg-[#151515]"
            >
              Book a Consultation
            </TrackedLink>
          </div>

          <div className="mt-6 border-t border-[#262626] pt-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#A3A3A3]">
              Prefer to talk? Call, text (SMS) or WhatsApp me directly
            </p>
            <ContactActions location="service_hero" className="mt-3" />
          </div>
          <p className="mt-4 text-xs text-[#A3A3A3]">
            Based in Nairobi, Kenya — working with clients across Kenya, Africa and internationally.
          </p>
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              What I offer
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#A3A3A3]">{service.tagline}</p>
            <ul className="mt-6 space-y-3">
              {service.offers.map((offer) => (
                <li key={offer} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
                  <span>{offer}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-[#262626] bg-[#111111] p-6">
              <h2 className="text-lg font-bold text-white">Business problems I solve</h2>
              <ul className="mt-4 space-y-3">
                {service.problems.map((problem) => (
                  <li key={problem} className="flex items-start gap-3 text-sm leading-relaxed text-[#A3A3A3]">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold-500" />
                    <span>{problem}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-gold-500/20 bg-gold-500/[0.05] p-6">
              <h2 className="text-lg font-bold text-white">What you can expect</h2>
              <ul className="mt-4 space-y-3">
                {service.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold-400" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {processSteps && (
        <section className="border-t border-[#262626] bg-[#0D0D0D]">
          <div className="container mx-auto max-w-6xl px-6 py-12 md:py-16">
            <SectionHeading
              eyebrow="Development Process"
              title="How this service is delivered"
              description="A clear, practical process from first conversation to launch and support."
            />
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {processSteps.map((step, index) => (
                <li key={step} className="rounded-2xl border border-[#262626] bg-[#111111] p-5">
                  <span className="font-mono text-xs font-bold text-[#FFB800]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {faqs && (
        <section className="container mx-auto max-w-4xl px-6 py-12 md:py-16">
          <SectionHeading
            align="center"
            eyebrow="Frequently Asked Questions"
            title={`${service.shortName} FAQs`}
            description="Practical answers for businesses in Kenya and international clients."
          />
          <div className="mt-8 space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group overflow-hidden rounded-2xl border border-[#262626] bg-[#111111]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#FAFAFA] marker:hidden hover:bg-[#151515] sm:text-base">
                  {faq.question}
                  <span className="text-lg leading-none text-[#FFB800] transition-transform group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className="border-t border-[#262626] px-5 py-4">
                  <p className="text-sm leading-relaxed text-[#A3A3A3] sm:text-base">{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </section>
      )}

      {relatedProjects.length > 0 && (
        <section className="border-y border-[#262626] bg-[#0D0D0D]">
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
        <div className="flex flex-col items-start justify-between gap-6 gold-panel rounded-3xl p-7 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Ready to discuss your {service.shortName.toLowerCase()} needs?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
              Start with a free consultation. We&apos;ll clarify the scope, timeline and next steps.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            {service.slug === "programming-ai-digital-skills-training" && (
              <TrackedLink
                href={academyRegistrationUrl}
                event="academy_register"
                eventParams={{ location: "training_service_footer" }}
 className="inline-flex h-11 shrink-0 items-center justify-center rounded-xl bg-gold-metallic px-5 text-sm font-bold text-white transition-colors "
              >
                Register for TISH Academy
              </TrackedLink>
            )}
            <TrackedLink
              href={contactHref("book-consultation")}
              event="cta_click"
              eventParams={{ cta: "book_consultation", location: "service_footer", service: service.slug }}
              className="btn-gold-secondary inline-flex h-11 shrink-0 items-center justify-center rounded-xl border border-[#262626] px-5 text-sm font-bold text-white transition-colors hover:border-gold-500/50 hover:bg-[#151515]"
            >
              Book a Free Consultation
            </TrackedLink>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(serviceSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema)} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema)} />}
    </div>
  );
}
