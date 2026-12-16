import SectionHeading from "@/components/SectionHeading";
import { industries } from "@/data/site";

export default function IndustriesSection() {
  return (
    <section id="industries" className="container mx-auto max-w-6xl scroll-mt-24 px-6 py-14 md:py-20">
      <SectionHeading
        eyebrow="Industries I Serve"
        title="Technology grounded in how your sector actually works."
        description="I work with organizations that need practical software, reliable infrastructure and clear technical direction."
      />

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {industries.map((industry) => (
          <article
            key={industry.name}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors duration-300 hover:border-blue-500/30 hover:bg-white/[0.04]"
          >
            <h3 className="text-base font-bold tracking-tight text-white">{industry.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">{industry.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
