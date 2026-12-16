import { Suspense } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import LeadForm from "@/components/LeadForm";
import TrackedLink from "@/components/TrackedLink";
import { siteConfig, whatsappUrl } from "@/data/site";

export default function ContactSection() {
  return (
    <section id="contact" className="container mx-auto max-w-6xl scroll-mt-24 px-6 py-14 md:py-20">
      <SectionHeading
        align="center"
        eyebrow="Start a Conversation"
        title="Start a Project, Request a Quote or Book a Consultation."
        description="Share your goals, budget range and timeline. I review every inquiry personally and respond with clear next steps."
      />

      <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="order-2 lg:order-1">
          <Suspense
            fallback={
              <div className="rounded-3xl border border-white/10 bg-zinc-950/70 p-8 text-sm text-zinc-400">
                Loading inquiry form…
              </div>
            }
          >
            <LeadForm />
          </Suspense>
        </div>

        <div className="order-1 space-y-4 lg:sticky lg:top-24 lg:order-2">
          <TrackedLink
            href={whatsappUrl("Hi TISH, I'd like to discuss a project.")}
            event="whatsapp_click"
            eventParams={{ location: "contact_section" }}
            className="group flex items-center gap-4 rounded-2xl border border-[#25D366]/25 bg-[#25D366]/[0.06] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#25D366]/50"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#25D366]/15 text-[#25D366] transition-colors group-hover:bg-[#25D366] group-hover:text-black">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-base font-bold text-white">WhatsApp</span>
              <span className="block text-sm text-zinc-400">{siteConfig.phoneDisplay}</span>
            </span>
          </TrackedLink>

          <TrackedLink
            href={`mailto:${siteConfig.email}`}
            event="email_click"
            eventParams={{ location: "contact_section" }}
            className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/40"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-blue-400 transition-colors group-hover:bg-blue-500 group-hover:text-white">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-base font-bold text-white">Email</span>
              <span className="block truncate text-sm text-zinc-400">{siteConfig.email}</span>
            </span>
          </TrackedLink>

          <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/5 text-zinc-300">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-base font-bold text-white">Location</span>
              <span className="block text-sm text-zinc-400">{siteConfig.location} · Remote worldwide</span>
            </span>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">What happens next</h3>
            <ol className="mt-4 space-y-3 text-sm text-zinc-400">
              <li className="flex gap-3">
                <span className="font-mono text-xs font-bold text-blue-400">01</span>
                I review your inquiry and confirm the key requirements.
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-xs font-bold text-blue-400">02</span>
                We hold a free consultation call or chat to align on scope.
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-xs font-bold text-blue-400">03</span>
                You receive a clear proposal with deliverables, timeline and cost.
              </li>
            </ol>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
            <p className="flex items-center gap-2 text-sm font-semibold text-white">
              <Phone className="h-4 w-4 text-blue-400" aria-hidden="true" />
              Prefer a quick conversation?
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              Message on WhatsApp and describe what you need. We can arrange a free consultation at
              a convenient time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
