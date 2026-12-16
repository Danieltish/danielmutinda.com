import SectionHeading from "@/components/SectionHeading";
import { whyTish } from "@/data/site";
import { CheckCircle2 } from "lucide-react";

export default function WhyTishSection() {
  return (
    <section id="why-tish" className="border-y border-[#262626] bg-[#0D0D0D] scroll-mt-24">
      <div className="container mx-auto max-w-6xl px-6 py-14 md:py-20">
        <SectionHeading
          eyebrow="Why Work With TISH"
          title="Senior engineering, product thinking and business context in one partner."
          description="I combine technology, finance and business understanding to deliver solutions that are not just technically sound, but commercially useful."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {whyTish.map((reason) => (
            <article
              key={reason.title}
              className="rounded-2xl border border-[#262626] bg-[#111111] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-500/30"
            >
              <CheckCircle2 className="h-5 w-5 text-gold-400" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold tracking-tight text-white">{reason.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">{reason.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
