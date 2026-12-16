import SectionHeading from "@/components/SectionHeading";
import { processSteps } from "@/data/site";

export default function ProcessSection() {
  return (
    <section id="process" className="container mx-auto max-w-6xl scroll-mt-24 px-6 py-14 md:py-20">
      <SectionHeading
        eyebrow="How We Work Together"
        title="A clear project process from first conversation to long-term support."
        description="No guesswork and no black boxes. Every stage has a clear purpose, deliverable and point of approval."
      />

      <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {processSteps.map((step) => (
          <li
            key={step.step}
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors duration-300 hover:border-blue-500/30"
          >
            <span className="font-mono text-xs font-bold tracking-[0.2em] text-blue-400">{step.step}</span>
            <h3 className="mt-3 text-lg font-bold tracking-tight text-white">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
