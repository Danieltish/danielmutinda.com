import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import { testimonials } from "@/data/site";
import { Quote } from "lucide-react";

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="border-y border-[#262626] bg-[#0D0D0D] scroll-mt-24"
    >
      <div className="container mx-auto max-w-6xl px-6 py-14 md:py-20">
        <SectionHeading
          eyebrow="Client Testimonials"
          title="Trusted by founders, teams and organizations."
          description="I only publish real, verified feedback. Written testimonials are added here as clients approve them."
        />

        {testimonials.length > 0 ? (
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <figure
                key={`${testimonial.name}-${testimonial.quote}`}
                className="rounded-2xl border border-[#262626] bg-[#111111] p-6"
              >
                <Quote className="h-5 w-5 text-gold-400" aria-hidden="true" />
                <blockquote className="mt-4 text-base leading-relaxed text-zinc-200">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-5 text-sm text-[#A3A3A3]">
                  <span className="font-bold text-white">{testimonial.name}</span>
                  {testimonial.role ? ` · ${testimonial.role}` : ""}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#262626] bg-[#111111] p-6 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <p className="text-base font-semibold text-white">
                References and client recommendations are available on request.
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#A3A3A3]">
                Looking for proof relevant to your project? Ask for references from a similar
                engagement — web platform, mobile app, automation, hosting or training.
              </p>
            </div>
            <Link
              href="/?intent=general-inquiry#contact"
              className="btn-gold-secondary inline-flex h-11 shrink-0 items-center justify-center rounded-xl border border-[#262626] px-5 text-sm font-bold text-white transition-colors hover:border-gold-500/50 hover:bg-gold-500/10"
            >
              Request References
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
