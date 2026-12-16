import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/data/services";
import ServiceIcon from "@/components/ServiceIcon";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/40 hover:bg-white/[0.04]">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div className="gold-icon-tile flex h-11 w-11 items-center justify-center rounded-xl border border-gold-500/20 bg-gold-500/10 text-gold-400 transition-colors duration-300 group-hover:bg-gold-500 group-hover:text-black">
          <ServiceIcon name={service.icon} className="h-5 w-5" />
        </div>
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-500">
          {service.category}
        </span>
      </div>

      <h3 className="text-lg font-bold leading-snug tracking-tight text-white">
        {service.shortName}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">{service.tagline}</p>

      <Link
        href={`/services/${service.slug}`}
        className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-gold-400 transition-colors hover:text-gold-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded"
      >
        Explore service
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      </Link>
    </article>
  );
}
