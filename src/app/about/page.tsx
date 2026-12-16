import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Download,
  GraduationCap,
  MapPin,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import TrackedLink from "@/components/TrackedLink";
import { projects } from "@/data/projects";
import { siteConfig, whatsappUrl } from "@/data/site";
import { defaultOgImage, jsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "About Daniel Mutinda (TISH) — BuildByMutinda & TISH Academy" },
  description:
    "Learn about Daniel Mutinda, known as TISH — a Nairobi-based full-stack software engineer, product builder, technology consultant, founder of BuildByMutinda and lead instructor at TISH Academy. Verified experience across web, mobile, AI automation, telecom and product design.",
  keywords: [
    "Daniel Mutinda",
    "TISH",
    "BuildByMutinda",
    "TISH Academy founder",
    "software engineer Nairobi",
    "full-stack developer Kenya",
    "technology consultant Kenya",
    "AI automation developer Kenya",
    "product builder Nairobi",
  ],
  alternates: { canonical: "/about" },
  openGraph: {
    type: "profile",
    title: "Daniel Mutinda (TISH) — Founder of BuildByMutinda & TISH Academy",
    description:
      "Full-stack software engineer, product builder, technology consultant and educator based in Nairobi, Kenya. Founder of BuildByMutinda and TISH Academy.",
    url: `${siteConfig.url}/about`,
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Daniel Mutinda (TISH) — Founder of BuildByMutinda & TISH Academy",
    description:
      "Full-stack software engineer, product builder, technology consultant and educator based in Nairobi, Kenya.",
    images: ["/og-image.png"],
  },
};

const expertise = [
  "Full-stack web and web application development",
  "Mobile app development with Flutter",
  "AI and business workflow automation",
  "UI/UX and digital product design",
  "Telecommunications, VoIP and WebRTC systems",
  "Cloud infrastructure, hosting and deployment",
  "Software architecture, APIs and databases",
  "Technology consulting and digital transformation",
  "Programming, AI and digital skills training",
  "Technical mentorship and career development",
];

const experience = [
  {
    role: "Founder & Principal Software Engineer",
    org: "BuildByMutinda / TISH",
    period: "Present",
    description:
      "Leads end-to-end product design, engineering, deployment and maintenance for clients and in-house platforms across telecom, AI, agritech, professional services and community marketplaces.",
  },
  {
    role: "Founder & Lead Instructor",
    org: "TISH Academy",
    period: "Present",
    description:
      "Built a practical technology education platform with structured learning pathways, interactive roadmaps, free resources, project-based training, mentorship and career guidance.",
  },
  {
    role: "Technology Consultant & Product Builder",
    org: "Startups, SMEs & Organizations",
    period: "Ongoing",
    description:
      "Advises founders and teams on product scope, architecture, automation, cloud hosting, digital transformation and practical technology investment.",
  },
];

const achievements = [
  "Built, shipped and maintains six live digital products across telecommunications, AI sales, agritech, professional services and classifieds/marketplaces.",
  "Created TISH Academy's practical learning pathways, project-based curriculum and free learning resource centre.",
  "Designed and engineered CallHub360, a live international calling and call-termination platform built with microservices, Flutter, WebRTC and FreePBX.",
  "Developed SabbyAI, an AI-powered sales product for prospect memory and timely follow-ups, and FarmMall, a digital farming platform for potato farmers.",
  "Delivered custom business websites, marketplaces and hosting deployments for organizations in Kenya.",
];

export default function AboutPage() {
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${siteConfig.url}/about#profile`,
    url: `${siteConfig.url}/about`,
    name: "About Daniel Mutinda (TISH)",
    description: "About Daniel Mutinda (TISH), a Nairobi-based full-stack software engineer, product builder, technology consultant and founder of BuildByMutinda and TISH Academy.",
    mainEntity: {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,
      name: siteConfig.legalName,
      alternateName: siteConfig.alternateNames,
      jobTitle: [
        "Full-Stack Software Engineer",
        "Product Builder",
        "Technology Consultant",
        "Founder of BuildByMutinda",
        "Founder & Lead Instructor at TISH Academy",
      ],
      url: `${siteConfig.url}/about`,
      image: `${siteConfig.url}/profile.jpg`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Nairobi",
        addressCountry: "KE",
      },
      sameAs: Object.values(siteConfig.socials),
      knowsAbout: expertise,
      worksFor: {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: "BuildByMutinda",
      },
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "About Daniel Mutinda (TISH)", item: `${siteConfig.url}/about` },
    ],
  };

  return (
    <div className="flex flex-col">
      <section className="hero-atmosphere border-b border-[#262626]">
        <div className="container mx-auto max-w-6xl px-6 py-12 md:py-16">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#A3A3A3]">
            <Link href="/" className="hover:text-[#FFD54A]">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#FAFAFA]">About</span>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFB800]">
                About Daniel Mutinda
              </p>
              <h1 className="mt-3 text-4xl font-extrabold leading-[1.05] tracking-[-0.045em] text-[#FAFAFA] sm:text-5xl">
                Engineer, product builder, consultant and{" "}
                <span className="text-gold-metallic">educator.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A3A3A3] sm:text-lg">
                I am <strong className="text-[#FAFAFA]">Daniel Mutinda</strong>, known professionally as{" "}
                <strong className="text-[#FAFAFA]">TISH</strong> — the founder of{" "}
                <strong className="text-[#FAFAFA]">BuildByMutinda</strong> and{" "}
                <strong className="text-[#FAFAFA]">TISH Academy</strong>. I work at the intersection of
                technology, finance and business, helping individuals, startups, SMEs and organizations
                turn ideas into dependable digital products.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#A3A3A3]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#FFB800]" aria-hidden="true" />
                  {siteConfig.location} · Working with clients in Kenya, Africa and internationally
                </span>
              </div>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <TrackedLink
                  href="/?intent=book-consultation#contact"
                  event="cta_click"
                  eventParams={{ cta: "book_consultation", location: "about_hero" }}
                  className="bg-gold-metallic inline-flex h-11 items-center justify-center rounded-xl px-5 text-sm font-bold"
                >
                  Book a Free Consultation
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </TrackedLink>
                <Link href="/?intent=start-project#contact" className="btn-gold-secondary inline-flex h-11 items-center justify-center rounded-xl px-5 text-sm font-bold">
                  Start a Project
                </Link>
                <Link
                  href="/tish-company-profile.pdf"
                  download
                  className="btn-gold-secondary inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Profile
                </Link>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-sm lg:justify-self-end">
              <div aria-hidden="true" className="pointer-events-none absolute -inset-4 -z-10 rounded-[2.5rem] bg-[radial-gradient(circle_at_50%_35%,rgba(255,184,0,0.2),transparent_68%)] blur-2xl" />
              <div className="gold-frame rounded-[2rem] p-[1.5px] shadow-2xl">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(2rem-1.5px)] bg-[#111111]">
                  <Image
                    src="/profile.jpg"
                    alt="Daniel Mutinda, founder of BuildByMutinda and TISH Academy"
                    fill
                    priority
                    sizes="(max-width: 1024px) 384px, 420px"
                    className="object-cover object-[50%_18%]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-6 py-14 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <SectionHeading
              eyebrow="Professional Background"
              title="Technology, finance and business — applied to real products."
            />
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
              <p>
                I am a full-stack software engineer who designs, builds, deploys and maintains complete
                digital products. My work ranges from complex telecommunications and AI platforms to
                business websites, mobile applications, e-commerce, internal management systems and cloud
                infrastructure.
              </p>
              <p>
                Through <strong className="text-[#FAFAFA]">TISH</strong> and{" "}
                <strong className="text-[#FAFAFA]">BuildByMutinda</strong>, I work directly with founders,
                teams and organizations — from first discovery through architecture, development, launch,
                technical support and growth.
              </p>
              <p>
                Through <strong className="text-[#FAFAFA]">TISH Academy</strong>, I teach practical
                technology skills through structured pathways, project-based learning, free learning
                resources and mentorship so learners can build real work and pursue professional,
                entrepreneurial and freelancing opportunities.
              </p>
            </div>

            <div className="mt-8 overflow-hidden rounded-3xl border border-[#262626] bg-[#111111]">
              <div className="relative aspect-[16/10]">
                <Image
                  src="/coding-setup.jpg"
                  alt="Software code on a developer workspace screen"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <p className="border-t border-[#262626] px-4 py-3 text-xs text-[#A3A3A3]">
                Practical engineering across web, mobile, AI, APIs, databases and cloud deployments.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-[#262626] bg-[#111111] p-6">
              <div className="flex items-center gap-2 text-[#FFB800]">
                <Briefcase className="h-5 w-5" aria-hidden="true" />
                <h2 className="text-lg font-extrabold text-[#FAFAFA]">Experience &amp; Founder Roles</h2>
              </div>
              <div className="mt-4 space-y-4">
                {experience.map((item) => (
                  <div key={item.role} className="border-b border-[#262626] pb-4 last:border-0 last:pb-0">
                    <p className="text-sm font-bold text-[#FAFAFA]">{item.role}</p>
                    <p className="text-xs font-semibold text-[#FFD54A]">{item.org}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#A3A3A3]">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#262626] bg-[#111111] p-6">
              <div className="flex items-center gap-2 text-[#FFB800]">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                <h2 className="text-lg font-extrabold text-[#FAFAFA]">Technical Expertise</h2>
              </div>
              <ul className="mt-4 space-y-2">
                {expertise.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-[#A3A3A3]">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#FFB800]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#262626] bg-[#111111] p-6">
              <div className="flex items-center gap-2 text-[#FFB800]">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
                <h2 className="text-lg font-extrabold text-[#FAFAFA]">Education &amp; Credentials</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#A3A3A3]">
                Formal academic qualifications, certifications and a full professional CV are available
                on request. You can also review my professional background and work on LinkedIn, GitHub
                and the project case studies on this website.
              </p>
              <div className="mt-4 flex flex-wrap gap-3 text-xs font-bold">
                <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-[#FFD54A] hover:text-[#FFF0A3]">
                  LinkedIn profile →
                </a>
                <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" className="text-[#FFD54A] hover:text-[#FFF0A3]">
                  GitHub profile →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#262626] bg-[#0D0D0D]">
        <div className="container mx-auto max-w-6xl px-6 py-14 md:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <div className="flex items-center gap-2 text-[#FFB800]">
                <Award className="h-5 w-5" aria-hidden="true" />
                <p className="text-[11px] font-bold uppercase tracking-[0.2em]">Verified Achievements</p>
              </div>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#FAFAFA] sm:text-3xl">
                Built, shipped and maintained real products.
              </h2>
              <ul className="mt-5 space-y-3">
                {achievements.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#A3A3A3]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FFB800]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-lg font-extrabold text-[#FAFAFA]">Selected live projects</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {projects.map((project) => (
                  <Link
                    key={project.slug}
                    href={`/projects/${project.slug}`}
                    className="group rounded-2xl border border-[#262626] bg-[#111111] p-4 transition-colors hover:border-[#FFB800]/45"
                  >
                    <p className="text-sm font-bold text-[#FAFAFA] group-hover:text-[#FFD54A]">{project.name}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#A3A3A3]">{project.category}</p>
                  </Link>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/projects" className="btn-gold-secondary inline-flex h-10 items-center rounded-xl px-4 text-xs font-bold">
                  View all case studies
                </Link>
                <TrackedLink
                  href={whatsappUrl("Hi TISH, I'd like to discuss a project.")}
                  event="whatsapp_click"
                  eventParams={{ location: "about_page" }}
                  className="inline-flex h-10 items-center rounded-xl border border-[#25D366]/40 bg-[#111111] px-4 text-xs font-bold text-[#25D366] hover:border-[#25D366]"
                >
                  WhatsApp TISH
                </TrackedLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-6 py-14 md:py-20">
        <div className="gold-panel flex flex-col items-start justify-between gap-6 rounded-3xl p-7 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#FAFAFA] sm:text-3xl">
              Have a project, product idea or training goal?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
              Let&apos;s discuss how I can help you design, build, launch, support or learn technology that creates real value.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <TrackedLink
              href="/?intent=start-project#contact"
              event="cta_click"
              eventParams={{ cta: "start_a_project", location: "about_final_cta" }}
              className="bg-gold-metallic inline-flex h-11 shrink-0 items-center justify-center rounded-xl px-5 text-sm font-bold"
            >
              Start a Project
            </TrackedLink>
            <Link href="/academy" className="btn-gold-secondary inline-flex h-11 shrink-0 items-center justify-center rounded-xl px-5 text-sm font-bold">
              Explore TISH Academy
            </Link>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(profileSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema)} />
    </div>
  );
}
