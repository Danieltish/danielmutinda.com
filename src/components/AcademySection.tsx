import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import TrackedLink from "@/components/TrackedLink";
import { GraduationCap } from "lucide-react";

const programs = [
  {
    title: "Programming Foundations",
    description: "Practical web development, JavaScript, React and modern tooling taught through real projects.",
  },
  {
    title: "AI & Digital Productivity",
    description: "Learn to use AI tools responsibly for development, content, research and everyday business work.",
  },
  {
    title: "Teams & SMEs",
    description: "Focused workshops that help teams adopt digital tools and automate repetitive work.",
  },
];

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
                href="/?intent=academy-registration#contact"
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

          <div className="grid gap-3">
            {programs.map((program) => (
              <div
                key={program.title}
                className="rounded-2xl border border-white/10 bg-black/40 p-5"
              >
                <h3 className="text-base font-bold text-white">{program.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{program.description}</p>
              </div>
            ))}
            <p className="text-xs text-zinc-500">
              Upcoming intakes and course schedules are shared on request.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
