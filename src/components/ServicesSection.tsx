import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import TrackedLink from "@/components/TrackedLink";
import { services } from "@/data/services";

export default function ServicesSection() {
  return (
    <section id="services" className="border-y border-white/10 bg-white/[0.015] scroll-mt-24">
      <div className="container mx-auto max-w-6xl px-6 py-14 md:py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Professional Services"
            title="One partner across strategy, design, engineering and growth."
            description="Everything TISH offers to help you plan, build, launch, maintain and scale technology that serves your business — plus practical training for individuals and teams."
          />
          <div className="flex flex-wrap gap-3">
            <TrackedLink
              href="/?intent=request-quote#contact"
              event="cta_click"
              eventParams={{ cta: "request_quote", location: "services_section" }}
              className="inline-flex h-11 items-center justify-center rounded-xl bg-blue-600 px-5 text-sm font-bold text-white transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Request a Quote
            </TrackedLink>
            <TrackedLink
              href="/services"
              event="cta_click"
              eventParams={{ cta: "view_all_services", location: "services_section" }}
              className="inline-flex h-11 items-center justify-center rounded-xl border border-white/15 px-5 text-sm font-bold text-white transition-colors hover:border-blue-500/50 hover:bg-white/[0.04]"
            >
              View All Services
            </TrackedLink>
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
