import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, GraduationCap } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import TrackedLink from "@/components/TrackedLink";
import { academyRegistrationUrl, siteConfig } from "@/data/site";
import { jsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "TISH Academy — Programming, AI & Digital Skills Training",
  description:
    "TISH Academy offers practical, project-based training in programming, AI and digital skills for individuals, career changers, entrepreneurs and teams in Kenya and online.",
  alternates: { canonical: "/academy" },
  openGraph: {
    title: "TISH Academy — Programming, AI & Digital Skills Training",
    description:
      "Practical training in programming, AI and digital skills by TISH (Daniel Mutinda).",
    url: `${siteConfig.url}/academy`,
  },
};

const programs = [
  {
    title: "Programming Foundations",
    description:
      "Learn web development fundamentals — HTML, CSS, JavaScript, React and modern developer tools — through guided, practical projects.",
    points: ["Beginner-friendly", "Project-based", "Online or in-person"],
  },
  {
    title: "AI & Digital Productivity",
    description:
      "Understand how to use AI tools responsibly and effectively for development, content, research, business operations and personal productivity.",
    points: ["Hands-on exercises", "Practical workflows", "For individuals & teams"],
  },
  {
    title: "Business & Digital Skills",
    description:
      "Help entrepreneurs and small businesses adopt digital tools, build an online presence, automate repetitive work and manage operations better.",
    points: ["SME-focused", "Practical tool stack", "Local business context"],
  },
  {
    title: "Team Workshops & Upskilling",
    description:
      "Custom training sessions for organizations that want their teams to work smarter with AI, automation and digital collaboration tools.",
    points: ["Custom curriculum", "On-site or remote", "Team projects"],
  },
];

const audiences = [
  "Students and graduates building employable tech skills",
  "Career changers entering software or digital roles",
  "Developers who want practical AI and product skills",
  "Entrepreneurs and SMEs going digital",
  "Teams and organizations adopting AI and automation",
];

export default function AcademyPage() {
  const academySchema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "TISH Academy",
    description:
      "Practical programming, AI and digital skills training by TISH (Daniel Mutinda).",
    url: `${siteConfig.url}/academy`,
    parentOrganization: { "@type": "Person", name: siteConfig.legalName, alternateName: siteConfig.name },
    areaServed: ["Kenya", "Worldwide"],
  };

  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "TISH Academy Programs",
    itemListElement: programs.map((program, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Course",
        name: program.title,
        description: program.description,
        provider: { "@type": "Organization", name: "TISH Academy" },
      },
    })),
  };

  return (
    <div className="flex flex-col">
      <section className="border-b border-white/10 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.14),transparent_55%)]">
        <div className="container mx-auto max-w-6xl px-6 py-14 md:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-blue-400">
                TISH Academy
              </p>
              <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-[-0.045em] text-white sm:text-5xl">
                Learn practical digital skills by building real things.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                TISH Academy is the education arm of TISH. I teach programming, AI and digital skills
                through practical, project-based training designed for individuals, career changers,
                entrepreneurs and teams.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <TrackedLink
                  href={academyRegistrationUrl}
                  event="cta_click"
                  eventParams={{ cta: "academy_register", location: "academy_page_hero" }}
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-blue-600 px-5 text-sm font-bold text-white transition-colors hover:bg-blue-500"
                >
                  Register for TISH Academy
                </TrackedLink>
                <Link
                  href="/?intent=general-inquiry#contact"
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-white/15 px-5 text-sm font-bold text-white transition-colors hover:border-blue-500/50 hover:bg-white/[0.04]"
                >
                  Ask a Question
                </Link>
              </div>
              <p className="mt-4 text-xs text-zinc-500">
                Upcoming intakes and schedules are shared when you register interest.
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-sm lg:justify-self-end">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-blue-600/20 via-transparent to-transparent blur-2xl"
              />
              <div className="overflow-hidden rounded-3xl border border-white/10 bg-black shadow-2xl shadow-blue-950/20">
                <div className="relative aspect-[1199/1312]">
                  <Image
                    src="/tish-academy-poster.png"
                    alt="TISH Academy poster showing training areas: programming, web development, mobile app development, AI and digital tools, UI/UX design, data analysis, business automation, digital marketing, freelancing and career development."
                    fill
                    priority
                    sizes="(max-width: 1024px) 384px, 420px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-6 py-12 md:py-16">
        <SectionHeading
          eyebrow="Programs"
          title="Training tracks built around practical outcomes"
          description="Every program is hands-on. You leave with working projects, usable workflows and a clearer path forward."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {programs.map((program) => (
            <article
              key={program.title}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors duration-300 hover:border-blue-500/30"
            >
              <h2 className="text-xl font-bold tracking-tight text-white">{program.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{program.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {program.points.map((point) => (
                  <li
                    key={point}
                    className="rounded-full border border-blue-500/20 bg-blue-500/[0.07] px-3 py-1 text-xs font-semibold text-blue-200"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.015]">
        <div className="container mx-auto max-w-6xl px-6 py-12 md:py-16">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Who It's For"
                title="Practical training for people who want to build."
              />
              <ul className="mt-6 space-y-3">
                {audiences.map((audience) => (
                  <li key={audience} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" aria-hidden="true" />
                    <span>{audience}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-zinc-950/60 p-6 sm:p-8">
              <h2 className="text-2xl font-extrabold tracking-tight text-white">How registration works</h2>
              <ol className="mt-5 space-y-4 text-sm leading-relaxed text-zinc-400">
                <li className="flex gap-3">
                  <span className="font-mono text-xs font-bold text-blue-400">01</span>
                  Submit the registration form with your current experience level and learning goals.
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-xs font-bold text-blue-400">02</span>
                  We discuss the right track, schedule and format for you or your team.
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-xs font-bold text-blue-400">03</span>
                  You receive intake details and begin with practical, guided projects.
                </li>
              </ol>
              <TrackedLink
                href={academyRegistrationUrl}
                event="cta_click"
                eventParams={{ cta: "academy_register", location: "academy_page_steps" }}
                className="mt-7 inline-flex h-11 items-center justify-center rounded-xl bg-blue-600 px-5 text-sm font-bold text-white transition-colors hover:bg-blue-500"
              >
                Start Your Registration
              </TrackedLink>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-blue-500/20 bg-[linear-gradient(135deg,rgba(59,130,246,0.12),rgba(5,5,5,0.4)_60%)] p-7 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Ready to build your digital skills?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Register your interest today and I&apos;ll get back to you with program options.
            </p>
          </div>
          <TrackedLink
            href={academyRegistrationUrl}
            event="cta_click"
            eventParams={{ cta: "academy_register", location: "academy_page_footer" }}
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 px-5 text-sm font-bold text-white transition-colors hover:bg-blue-500"
          >
            Register for TISH Academy
          </TrackedLink>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(academySchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(courseSchema)} />
    </div>
  );
}
