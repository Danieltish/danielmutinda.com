import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import TrackedLink from "@/components/TrackedLink";
import ContactActions from "@/components/ContactActions";
import { serviceCategories, services } from "@/data/services";
import { jsonLd } from "@/lib/seo";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Professional Technology Services",
  description:
    "Explore all TISH services: web and mobile app development, AI and business automation, UI/UX design, startup MVPs, APIs, backend architecture, VoIP, cloud hosting, technical support, consulting and TISH Academy training.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Professional Technology Services | TISH",
    description:
      "Web, mobile, AI, design, cloud, support, consulting and training services by TISH (Daniel Mutinda).",
    url: `${siteConfig.url}/services`,
  },
};

export default function ServicesPage() {
  const serviceListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "TISH Professional Services",
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.name,
      url: `${siteConfig.url}/services/${service.slug}`,
    })),
  };

  return (
    <div className="flex flex-col">
      <section className="border-b border-white/10 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.13),transparent_55%)]">
        <div className="container mx-auto max-w-6xl px-6 py-14 md:py-20">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-blue-400">
            Services
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-[-0.045em] text-white sm:text-5xl">
            Technology services built around real business outcomes.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            From a single website to a full product platform, automation, infrastructure or team
            training — every engagement combines senior engineering, clear communication and
            practical business thinking.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <TrackedLink
              href="/?intent=request-quote#contact"
              event="cta_click"
              eventParams={{ cta: "request_quote", location: "services_page_hero" }}
              className="inline-flex h-11 items-center justify-center rounded-xl bg-blue-600 px-5 text-sm font-bold text-white transition-colors hover:bg-blue-500"
            >
              Request a Quote
            </TrackedLink>
            <TrackedLink
              href="/?intent=book-consultation#contact"
              event="cta_click"
              eventParams={{ cta: "book_consultation", location: "services_page_hero" }}
              className="inline-flex h-11 items-center justify-center rounded-xl border border-white/15 px-5 text-sm font-bold text-white transition-colors hover:border-blue-500/50 hover:bg-white/[0.04]"
            >
              Book a Free Consultation
            </TrackedLink>
          </div>
          <div className="mt-6 border-t border-white/10 pt-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400">
              Call, text (SMS) or WhatsApp me directly
            </p>
            <ContactActions location="services_page_hero" className="mt-3" />
          </div>
        </div>
      </section>

      {serviceCategories.map((category) => {
        const categoryServices = services.filter((service) => service.category === category);
        if (categoryServices.length === 0) return null;
        return (
          <section key={category} className="border-b border-white/5">
            <div className="container mx-auto max-w-6xl px-6 py-12 md:py-16">
              <SectionHeading eyebrow={category} title={`${category} services`} />
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {categoryServices.map((service) => (
                  <ServiceCard key={service.slug} service={service} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="container mx-auto max-w-6xl px-6 py-14 md:py-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-blue-500/20 bg-[linear-gradient(135deg,rgba(59,130,246,0.12),rgba(5,5,5,0.4)_60%)] p-7 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Not sure which service fits your need?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Describe the problem and I&apos;ll recommend the right approach — whether that&apos;s a
              focused build, an integration, support or consulting.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/?intent=general-inquiry#contact"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-blue-600 px-5 text-sm font-bold text-white transition-colors hover:bg-blue-500"
            >
              Talk to TISH
            </Link>
            <Link
              href="/projects"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-white/15 px-5 text-sm font-bold text-white transition-colors hover:border-blue-500/50 hover:bg-white/[0.04]"
            >
              See Case Studies
            </Link>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(serviceListSchema)} />
    </div>
  );
}
