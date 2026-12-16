import Image from "next/image";
import TrackedLink from "@/components/TrackedLink";
import ContactActions from "@/components/ContactActions";
import { siteConfig } from "@/data/site";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="home" className="hero-atmosphere relative overflow-hidden scroll-mt-24">
      <div
        aria-hidden="true"
 className="pointer-events-none absolute -top-40 right-[-10%] h-[480px] w-[480px] rounded-full bg-[#FFB800]/[0.07] blur-[120px]"
      />

      <div className="container relative mx-auto max-w-6xl px-6 pb-14 pt-12 md:pb-16 md:pt-20 lg:pb-20 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          {/* Left: Positioning & CTAs */}
          <div className="flex flex-col items-start text-left">
            <div className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-[#FFB800]/60 bg-[#FFB800]/[0.07] px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#FAFAFA] shadow-[0_0_18px_rgba(255,184,0,0.16)]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFD54A] opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#FFB800] shadow-[0_0_10px_rgba(255,184,0,0.95)]" />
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
              <span className="relative inline-block">
                <span className="text-gold-metallic">forward.</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 260 14"
                  preserveAspectRatio="none"
                  className="gold-underline pointer-events-none absolute -bottom-2 left-0 h-3 w-full"
                >
                  <defs>
                    <linearGradient id="gold-underline" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#FFF0A3" />
                      <stop offset="55%" stopColor="#FFD54A" />
                      <stop offset="100%" stopColor="#FFB800" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M4 9 C 66 2, 178 2, 256 8"
                    fill="none"
                    stroke="url(#gold-underline)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p
              className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-[#A3A3A3] sm:text-lg"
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
 className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-gold-metallic px-6 text-sm font-bold text-white shadow-lg shadow-gold-500/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-gold-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:w-auto"
              >
                Start a Project
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </TrackedLink>
              <TrackedLink
                href="/?intent=book-consultation#contact"
                event="cta_click"
                eventParams={{ cta: "book_consultation", location: "hero" }}
                className="btn-gold-secondary inline-flex h-12 w-full items-center justify-center rounded-xl border border-[#262626] bg-[#0D0D0D] px-6 text-sm font-bold text-white transition-all duration-300 hover:border-gold-500/50 hover:bg-[#181818] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:w-auto"
              >
                Book a Free Consultation
              </TrackedLink>
            </div>

            <div
              className="animate-fade-up mt-7 w-full max-w-xl rounded-2xl border border-[#262626] bg-[#111111] px-4 py-4 sm:px-5"
              style={{ animationDelay: "280ms" }}
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#A3A3A3]">
                Call, text (SMS) or WhatsApp me directly
              </p>
              <ContactActions location="hero" className="mt-3" />
              <p className="mt-3 text-xs text-zinc-500">
                Based in {siteConfig.location} · Working internationally
              </p>
            </div>
          </div>

          {/* Right: Real Photograph */}
          <div
            className="animate-fade-up relative mx-auto w-full max-w-sm lg:max-w-md lg:justify-self-end"
            style={{ animationDelay: "160ms" }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 -z-10 rounded-[2.5rem] bg-[radial-gradient(circle_at_50%_35%,rgba(255,184,0,0.2),transparent_68%)] blur-2xl"
            />
            <div className="gold-frame rounded-[2rem] p-[1.5px] shadow-2xl shadow-gold-950/40">
              <div className="group relative aspect-[4/5] overflow-hidden rounded-[calc(2rem-1.5px)] bg-[#111111]">
                <Image
                  src="/profile.jpg"
                  alt="Daniel Mutinda, also known as TISH"
                  fill
                  priority
                  sizes="(max-width: 1024px) 384px, 448px"
                  className="object-cover object-[50%_18%] saturate-[1.04] contrast-[1.02] transition-all duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-gold-500/20 bg-black/65 px-4 py-3 backdrop-blur-md">
                  <div>
                    <p className="text-sm font-bold tracking-tight text-white">Daniel Mutinda</p>
                    <p className="text-xs text-gold-300">TISH · Software Engineer &amp; Consultant</p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[#FFB800] shadow-[0_0_10px_rgba(255,184,0,0.9)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
