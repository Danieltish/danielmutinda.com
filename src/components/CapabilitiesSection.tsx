import { principalCapabilities, technologies } from "@/data/site";

export default function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      aria-label="Technologies and professional capabilities"
      className="border-y border-white/10 bg-white/[0.02]"
    >
      <div className="container mx-auto max-w-6xl px-6 py-7">
        <div className="grid gap-6 lg:grid-cols-[auto_1fr] lg:items-start lg:gap-10">
          <div className="flex flex-col gap-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500">
              Technologies &amp; Capabilities
            </p>
            <p className="max-w-xs text-xs leading-relaxed text-zinc-400">
              From strategy and design to engineering, cloud and support.
            </p>
          </div>

          <div className="space-y-4">
            <ul className="flex flex-wrap gap-2">
              {principalCapabilities.map((capability) => (
                <li
                  key={capability}
                  className="rounded-full border border-gold-500/20 bg-gold-500/[0.07] px-3 py-1 text-xs font-semibold text-gold-200"
                >
                  {capability}
                </li>
              ))}
            </ul>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {technologies.map((tech) => (
                <li
                  key={tech}
                  className="flex items-center gap-2 whitespace-nowrap font-mono text-[11px] text-zinc-400 sm:text-xs"
                >
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold-500/80" />
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
