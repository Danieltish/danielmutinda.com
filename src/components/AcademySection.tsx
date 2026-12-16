import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import TrackedLink from "@/components/TrackedLink";
import { GraduationCap } from "lucide-react";
import { academyRegistrationUrl } from "@/data/site";

export default function AcademySection() {
  return (
    <section id="academy" className="container mx-auto max-w-6xl scroll-mt-24 px-6 py-14 md:py-20">
      <div className="overflow-hidden rounded-3xl border border-blue-500/20 bg-[linear-gradient(135deg,rgba(59,130,246,0.12),rgba(5,5,5,0.4)_55%)] p-6 sm:p-10 lg:p-12">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </div>
            <SectionHeading
              className="mt-5"
              eyebrow="TISH Academy"
              title="Practical skills for the people building what comes next."
              description="TISH Academy is the education arm of TISH — hands-on training in programming, AI and digital skills for individuals, career changers, entrepreneurs and teams."
            />
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <TrackedLink
                href={academyRegistrationUrl}
                event="cta_click"
                eventParams={{ cta: "academy_register", location: "academy_section" }}
                className="inline-flex h-11 items-center justify-center rounded-xl bg-blue-600 px-5 text-sm font-bold text-white transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                Register for TISH Academy
              </TrackedLink>
              <Link
                href="/academy"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-white/15 px-5 text-sm font-bold text-white transition-colors hover:border-blue-500/50 hover:bg-white/[0.04]"
              >
                Explore Academy
              </Link>
            </div>
          </div>

          <Link
            href="/academy"
            className="group mx-auto block w-full max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-black shadow-2xl shadow-blue-950/20 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/40"
            aria-label="Explore TISH Academy"
          >
            <div className="relative aspect-[1199/1312] overflow-hidden">
              <Image
                src="/tish-academy-poster.png"
                alt="TISH Academy poster: practical digital skills training in programming, web development, mobile app development, AI, UI/UX design, data analysis, business automation, digital marketing, freelancing and career development."
                fill
                sizes="(max-width: 1024px) 384px, 420px"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
            <div className="flex items-center justify-between border-t border-white/10 px-4 py-3">
              <span className="text-xs font-semibold text-zinc-300">TISH Academy training areas</span>
              <span className="text-xs font-bold text-blue-400">Explore →</span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
