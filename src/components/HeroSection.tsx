import Image from "next/image";
import TrackedLink from "@/components/TrackedLink";
import { siteConfig, whatsappUrl } from "@/data/site";
import { ArrowRight, MessageCircle } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden scroll-mt-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[480px] w-[480px] rounded-full bg-blue-600/10 blur-[120px]"
      />

      <div className="container relative mx-auto max-w-6xl px-6 pb-14 pt-12 md:pb-16 md:pt-20 lg:pb-20 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          {/* Left: Positioning & CTAs */}
          <div className="flex flex-col items-start text-left">
            <div className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium tracking-wide text-zinc-300">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-blue-500" />
              </span>
              TISH · Available for projects, consulting &amp; training
            </div>

            <p className="animate-fade-up mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
              Engineer · Product Builder · Consultant · Educator
            </p>

            <h1
              className="animate-fade-up mt-4 text-4xl font-extrabold leading-[1.04] tracking-[-0.045em] sm:text-5xl lg:text-6xl"
              style={{ animationDelay: "70ms" }}
            >
              Technology that moves your business{" "}
              <span className="text-blue-400">forward.</span>
            </h1>

            <p
              className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
              style={{ animationDelay: "140ms" }}
            >
              I&apos;m Daniel Mutinda — known as <strong className="font-semibold text-zinc-200">TISH</strong>.
              A full-stack software engineer, product builder and technology consultant helping
              individuals, startups, SMEs and organizations turn ideas into reliable digital products.
            </p>

            <div
              className="animate-fade-up mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
              style={{ animationDelay: "210ms" }}
            >
              <TrackedLink
                href="/?intent=start-project#contact"
                event="cta_click"
                eventParams={{ cta: "start_a_project", location: "hero" }}
                className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-blue-600 px-6 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:scale-[1.02] hover:bg-blue-500 hover:shadow-xl hover:shadow-blue-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:w-auto"
              >
                Start a Project
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </TrackedLink>
              <TrackedLink
                href="/?intent=book-consultation#contact"
                event="cta_click"
                eventParams={{ cta: "book_consultation", location: "hero" }}
                className="inline-flex h-12 w-full items-center justify-center rounded-xl border border-white/15 bg-white/[0.03] px-6 text-sm font-bold text-white transition-all duration-300 hover:border-blue-500/50 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:w-auto"
              >
                Book a Free Consultation
              </TrackedLink>
            </div>

            <div
              className="animate-fade-up mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-500"
              style={{ animationDelay: "280ms" }}
            >
              <TrackedLink
                href={whatsappUrl("Hi TISH, I'd like to discuss a project.")}
                event="whatsapp_click"
                eventParams={{ location: "hero" }}
                className="inline-flex items-center gap-1.5 font-medium text-zinc-400 transition-colors hover:text-blue-400"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp
              </TrackedLink>
              <span aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-zinc-700 sm:block" />
              <span>Based in {siteConfig.location} · Working internationally</span>
            </div>
          </div>

          {/* Right: Real Photograph */}
          <div
            className="animate-fade-up relative mx-auto w-full max-w-sm lg:max-w-md lg:justify-self-end"
            style={{ animationDelay: "160ms" }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-blue-600/20 via-transparent to-transparent blur-2xl"
            />
            <div className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-950 shadow-2xl shadow-blue-950/30">
              <Image
                src="/profile.jpg"
                alt="Daniel Mutinda, also known as TISH"
                fill
                priority
                sizes="(max-width: 1024px) 384px, 448px"
                className="object-cover object-[50%_18%] grayscale contrast-[1.05] transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent" />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-white/10 bg-black/60 px-4 py-3 backdrop-blur-md">
                <div>
                  <p className="text-sm font-bold tracking-tight text-white">Daniel Mutinda</p>
                  <p className="text-xs text-zinc-400">TISH · Software Engineer &amp; Consultant</p>
                </div>
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.8)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
