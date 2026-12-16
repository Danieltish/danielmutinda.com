import SectionHeading from "@/components/SectionHeading";
import { whyTish } from "@/data/site";
import { CheckCircle2 } from "lucide-react";

export default function WhyTishSection() {
  return (
    <section id="why-tish" className="border-y border-white/10 bg-white/[0.015] scroll-mt-24">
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
              className="rounded-2xl border border-white/10 bg-zinc-950/60 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/30"
            >
              <CheckCircle2 className="h-5 w-5 text-blue-400" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold tracking-tight text-white">{reason.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{reason.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
