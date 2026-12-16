import Link from "next/link";
import Image from "next/image";
import TrackedLink from "@/components/TrackedLink";
import { Download } from "lucide-react";

const roles = [
  "Software Engineer",
  "Product Builder",
  "Technology Consultant",
  "Entrepreneur",
  "Educator",
];

const audiences = [
  "Individuals & career builders",
  "Startups & founders",
  "SMEs & local businesses",
  "Established organizations",
];

export default function AboutSection() {
  return (
    <section id="about" className="container mx-auto max-w-6xl scroll-mt-24 px-6 py-14 md:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* Visual */}
        <div className="relative order-1 w-full lg:order-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-[#262626] bg-[#111111] shadow-2xl sm:aspect-[4/3]">
            <Image
              src="/coding-setup.jpg"
              alt="Code on a developer workspace"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
              {roles.map((role) => (
                <span
                  key={role}
                  className="rounded-full border border-[#262626] bg-black/60 px-3 py-1 text-[11px] font-semibold text-zinc-200 backdrop-blur-md"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Copy */}
        <div className="order-2 lg:order-1">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.22em] text-gold-400">
            About TISH
          </p>
          <h2 className="text-3xl font-extrabold tracking-[-0.035em] text-white sm:text-4xl">
            Daniel Mutinda — engineer, builder, consultant and educator.
          </h2>

          <div className="mt-5 space-y-4 text-base leading-relaxed text-[#A3A3A3]">
            <p>
              I&apos;m Daniel Mutinda, known professionally as <strong className="font-semibold text-zinc-200">TISH</strong>.
              I work at the intersection of technology, finance and business — helping people and
              organizations turn complex problems into clean, dependable digital solutions.
            </p>
            <p>
              My work spans full-stack web and mobile products, AI and automation, UI/UX and
              product design, telecommunications and VoIP, cloud infrastructure, technical support
              and practical training through TISH Academy.
            </p>
            <p>
              Whether you are an individual building a career, a founder validating an idea, an
              SME digitising operations or an established organization modernising systems, I bring
              senior engineering and commercial context to the table.
            </p>
          </div>

          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {audiences.map((audience) => (
              <li key={audience} className="flex items-center gap-2 text-sm text-zinc-300">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold-500" />
                {audience}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <TrackedLink
              href="/?intent=book-consultation#contact"
              event="cta_click"
              eventParams={{ cta: "book_consultation", location: "about" }}
 className="inline-flex h-11 items-center justify-center rounded-xl bg-gold-metallic px-5 text-sm font-bold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Book a Consultation
            </TrackedLink>
            <a
              href="/tish-company-profile.pdf"
              download
              className="btn-gold-secondary inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#262626] px-5 text-sm font-bold text-white transition-colors hover:border-gold-500/50 hover:bg-[#151515]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Company Profile
            </a>
            <Link
              href="/about"
              className="btn-gold-secondary inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold"
            >
              Full Profile
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
