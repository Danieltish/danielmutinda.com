import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import TrackedLink from "@/components/TrackedLink";
import ContactActions from "@/components/ContactActions";
import { serviceCategories, services } from "@/data/services";
import { defaultOgImage, jsonLd } from "@/lib/seo";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Professional Technology Services",
  description:
    "Explore all TISH services: web and mobile app development, AI and business automation, UI/UX design, startup MVPs, APIs, backend architecture, VoIP, cloud hosting, technical support, consulting and TISH Academy training.",
  keywords: [
    "technology services Kenya",
    "web development services Nairobi",
    "mobile app development Kenya",
    "AI automation services Kenya",
    "UI UX design services Nairobi",
    "MVP development Kenya",
    "web hosting and technical support Kenya",
    "technology consulting Nairobi",
    "programming training Kenya",
    "BuildByMutinda services",
  ],
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Professional Technology Services | TISH · BuildByMutinda",
    description:
      "Web, mobile, AI, design, cloud, support, consulting and training services by TISH (Daniel Mutinda).",
    url: `${siteConfig.url}/services`,
    type: "website",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Professional Technology Services | TISH · BuildByMutinda",
    description: "Web, mobile, AI, design, cloud, support, consulting and training services by TISH.",
    images: ["/og-image.png"],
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
      <section className="border-b border-[#262626] bg-[radial-gradient(circle_at_top_right,rgba(232,166,0,0.13),transparent_55%)]">
        <div className="container mx-auto max-w-6xl px-6 py-14 md:py-20">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-gold-400">
            Services
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-[-0.045em] text-white sm:text-5xl">
            Technology services built around real business outcomes.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A3A3A3] sm:text-lg">
            From a single website to a full product platform, automation, infrastructure or team
            training — every engagement combines senior engineering, clear communication and
            practical business thinking.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <TrackedLink
              href="/?intent=request-quote#contact"
              event="cta_click"
              eventParams={{ cta: "request_quote", location: "services_page_hero" }}
 className="inline-flex h-11 items-center justify-center rounded-xl bg-gold-metallic px-5 text-sm font-bold text-white transition-colors "
            >
              Request a Quote
            </TrackedLink>
            <TrackedLink
              href="/?intent=book-consultation#contact"
              event="cta_click"
              eventParams={{ cta: "book_consultation", location: "services_page_hero" }}
              className="btn-gold-secondary inline-flex h-11 items-center justify-center rounded-xl border border-[#262626] px-5 text-sm font-bold text-white transition-colors hover:border-gold-500/50 hover:bg-[#151515]"
            >
              Book a Free Consultation
            </TrackedLink>
          </div>
          <div className="mt-6 border-t border-[#262626] pt-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#A3A3A3]">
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
          <section key={category} className="border-b border-[#1c1c1c]">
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
        <div className="flex flex-col items-start justify-between gap-6 gold-panel rounded-3xl p-7 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Not sure which service fits your need?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
              Describe the problem and I&apos;ll recommend the right approach — whether that&apos;s a
              focused build, an integration, support or consulting.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/?intent=general-inquiry#contact"
 className="inline-flex h-11 items-center justify-center rounded-xl bg-gold-metallic px-5 text-sm font-bold text-white transition-colors "
            >
              Talk to TISH
            </Link>
            <Link
              href="/projects"
              className="btn-gold-secondary inline-flex h-11 items-center justify-center rounded-xl border border-[#262626] px-5 text-sm font-bold text-white transition-colors hover:border-gold-500/50 hover:bg-[#151515]"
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
