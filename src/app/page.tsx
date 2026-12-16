import Link from "next/link";
import Image from "next/image";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import BlogSection from "@/components/BlogSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const techStack = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "FastAPI",
  "Go",
  "Tailwind CSS",
  "Supabase",
  "Docker",
];

export default function Home() {
  return (
    <div className="flex w-full flex-col">
      {/* Hero Section */}
      <section id="home" className="relative overflow-hidden scroll-mt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 right-[-10%] h-[480px] w-[480px] rounded-full bg-blue-600/10 blur-[120px]"
        />

        <div className="container relative mx-auto max-w-6xl px-6 pb-14 pt-14 md:pb-16 md:pt-20 lg:pb-20 lg:pt-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            {/* Left: Copy & CTAs */}
            <div className="flex flex-col items-start text-left">
              <div className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium tracking-wide text-zinc-300">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-blue-500" />
                </span>
                TISH · Available for new projects
              </div>

              <h1
                className="animate-fade-up mt-6 text-4xl font-extrabold leading-[1.05] tracking-[-0.04em] sm:text-5xl lg:text-6xl"
                style={{ animationDelay: "80ms" }}
              >
                Full-stack engineer building{" "}
                <span className="text-zinc-400">fast, reliable software.</span>
              </h1>

              <p
                className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
                style={{ animationDelay: "160ms" }}
              >
                I&apos;m Daniel Mutinda — known as TISH. I design and engineer scalable
                platforms, clean interfaces, and the systems that power them.
              </p>

              <div
                className="animate-fade-up mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
                style={{ animationDelay: "240ms" }}
              >
                <Link
                  href="#projects"
                  className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-blue-600 px-7 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:scale-[1.02] hover:bg-blue-500 hover:shadow-xl hover:shadow-blue-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:w-auto"
                >
                  View Projects
                  <svg
                    className="ml-2 h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
                <Link
                  href="#contact"
                  className="inline-flex h-12 w-full items-center justify-center rounded-xl border border-white/15 bg-white/[0.03] px-7 text-sm font-bold text-white transition-all duration-300 hover:border-blue-500/50 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:w-auto"
                >
                  Get in Touch
                </Link>
              </div>

              <div
                className="animate-fade-up mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-zinc-500"
                style={{ animationDelay: "320ms" }}
              >
                <span>Based in Nairobi, Kenya</span>
                <span aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-zinc-700 sm:block" />
                <span>6 products shipped &amp; maintained</span>
              </div>
            </div>

            {/* Right: Portrait */}
            <div
              className="animate-fade-up relative mx-auto w-full max-w-sm lg:max-w-md lg:justify-self-end"
              style={{ animationDelay: "200ms" }}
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
                    <p className="text-xs text-zinc-400">TISH · Full-Stack Engineer</p>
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

      {/* Technology Stack Strip */}
      <section aria-label="Technology stack" className="border-y border-white/10 bg-white/[0.02]">
        <div className="container mx-auto max-w-6xl px-6 py-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <p className="shrink-0 text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500">
              Core Stack
            </p>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {techStack.map((tech) => (
                <li
                  key={tech}
                  className="flex items-center gap-2.5 whitespace-nowrap font-mono text-xs text-zinc-300 sm:text-[13px]"
                >
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-blue-500/80" />
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Embedded Single Page Sections */}
      <AboutSection />
      <ProjectsSection />
      <BlogSection />
      <FAQSection />
      <ContactSection />

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
