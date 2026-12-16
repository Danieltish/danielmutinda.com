import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Download,
  ExternalLink,
  GraduationCap,
  Lightbulb,
  MessageCircle,
  Users,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import PathwayDirectory from "@/components/PathwayDirectory";
import RoadmapExplorer from "@/components/RoadmapExplorer";
import ResourceCenter from "@/components/ResourceCenter";
import InteractiveTools from "@/components/InteractiveTools";
import AcademyLeadForm from "@/components/AcademyLeadForm";
import NewsletterForm from "@/components/NewsletterForm";
import TrackedLink from "@/components/TrackedLink";
import TrackPageView from "@/components/TrackPageView";
import {
  academyBrand,
  academyCommunityActivities,
  academyFaqs,
  academyProjects,
  academyStudentProjects,
  academySuccessStories,
  academyTestimonials,
  admissionsInfo,
  careerResources,
  instructorHighlights,
  pathways,
  roadmaps,
} from "@/data/academy";
import { resources } from "@/data/academy-resources";
import { projects } from "@/data/projects";
import {
  academyRegistrationUrl,
  siteConfig,
  whatsappUrl,
} from "@/data/site";
import { defaultOgImage, jsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "TISH Academy — Learn. Build. Earn. | Practical Tech Training in Kenya" },
  description:
    "TISH Academy offers practical technology training and mentorship in Kenya and online: programming courses, web development, mobile app development, AI automation, UI/UX design, freelancing and digital skills. Learn with roadmaps, free resources and project-based pathways.",
  keywords: [
    "TISH Academy",
    "programming courses in Kenya",
    "coding classes in Nairobi",
    "software engineering training in Kenya",
    "computer classes for beginners",
    "web development courses in Kenya",
    "artificial intelligence training in Kenya",
    "mobile app development courses",
    "full-stack developer training",
    "digital skills training",
    "online programming mentorship",
    "UI UX design course Kenya",
    "AI automation training Nairobi",
  ],
  alternates: { canonical: "/academy" },
  openGraph: {
    title: "TISH Academy — Learn. Build. Earn.",
    description:
      "Practical technology training and mentorship: programming, web, mobile, AI, design, freelancing and career development. Explore free roadmaps, resources and interactive tools.",
    url: `${siteConfig.url}/academy`,
    type: "website",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "TISH Academy — Learn. Build. Earn.",
    description:
      "Practical technology training, free learning roadmaps, resources and interactive tools by TISH (Daniel Mutinda).",
    images: ["/og-image.png"],
  },
};

export default function AcademyPage() {
  const instructorProjects = instructorHighlights.projects
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project): project is (typeof projects)[number] => Boolean(project));

  const availablePathways = pathways.filter((pathway) => pathway.status === "available");

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "TISH Academy",
    alternateName: "TISH Academy — Learn. Build. Earn.",
    description: academyBrand.description,
    slogan: academyBrand.message,
    url: `${siteConfig.url}/academy`,
    email: siteConfig.email,
    telephone: siteConfig.phoneHref,
    "@id": `${siteConfig.url}/academy#organization`,
    founder: {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,
      name: siteConfig.legalName,
      alternateName: siteConfig.name,
      jobTitle: "Software Engineer, Product Builder, Technology Consultant & Educator",
      url: `${siteConfig.url}/about`,
    },
    parentOrganization: { "@type": "Organization", "@id": `${siteConfig.url}/#organization`, name: "BuildByMutinda" },
    areaServed: ["Nairobi", "Kenya", "Africa", "Worldwide"],
    sameAs: Object.values(siteConfig.socials),
  };

  const courseListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "TISH Academy Learning Pathways",
    itemListElement: pathways.map((pathway, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Course",
        name: pathway.title,
        description: pathway.description,
        provider: { "@type": "Organization", name: "TISH Academy" },
        url: `${siteConfig.url}/academy/courses/${pathway.slug}`,
      },
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: academyFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <div className="flex flex-col">
      <TrackPageView event="academy_page_view" />

      {/* Hero */}
      <section className="hero-atmosphere relative overflow-hidden border-b border-[#262626]">
        <div className="container mx-auto max-w-6xl px-6 py-14 md:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FFB800]/60 bg-[#FFB800]/[0.07] px-3.5 py-1.5 text-xs font-semibold text-[#FAFAFA] shadow-[0_0_18px_rgba(255,184,0,0.16)]">
                <GraduationCap className="h-3.5 w-3.5 text-[#FFB800]" aria-hidden="true" />
                TISH Academy · Practical technology education
              </div>
              <p className="mt-6 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFB800]">
                {academyBrand.message}
              </p>
              <h1 className="mt-3 max-w-2xl text-4xl font-extrabold leading-[1.05] tracking-[-0.045em] text-[#FAFAFA] sm:text-5xl lg:text-6xl">
                Practical tech skills for{" "}
                <span className="text-gold-metallic">real opportunities.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A3A3A3] sm:text-lg">
                {academyBrand.tagline} Learn through structured pathways, guided projects, mentorship
                and free resources designed for real professional, entrepreneurial and freelancing work.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <TrackedLink
                  href={academyRegistrationUrl}
                  event="academy_apply_click"
                  eventParams={{ location: "academy_hero" }}
                  className="bg-gold-metallic inline-flex h-12 items-center justify-center gap-2 px-6 text-sm font-bold"
                >
                  Apply for Next Cohort
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </TrackedLink>
                <Link
                  href="#academy-lead-form"
                  className="btn-gold-secondary inline-flex h-12 items-center justify-center rounded-xl px-6 text-sm font-bold"
                >
                  Join the Waiting List
                </Link>
                <TrackedLink
                  href={whatsappUrl("Hi TISH, I'd like to ask about TISH Academy admissions.")}
                  event="whatsapp_click"
                  eventParams={{ location: "academy_hero" }}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#25D366]/40 bg-[#0D0D0D] px-6 text-sm font-bold text-[#25D366] transition-colors hover:border-[#25D366] hover:bg-[#25D366]/10"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Admissions
                </TrackedLink>
              </div>
              <p className="mt-4 text-xs text-[#A3A3A3]">
                Limited seats per cohort · Online and in-person options in Nairobi confirmed on application
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-sm lg:justify-self-end">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 -z-10 rounded-[2.5rem] bg-[radial-gradient(circle_at_50%_35%,rgba(255,184,0,0.2),transparent_68%)] blur-2xl"
              />
              <div className="overflow-hidden rounded-3xl border border-[#FFB800]/40 bg-[#111111] shadow-2xl shadow-[#FFB800]/10">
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
                <div className="flex items-center justify-between border-t border-[#262626] px-4 py-3">
                  <span className="text-xs font-semibold text-[#A3A3A3]">TISH Academy training areas</span>
                  <span className="text-xs font-bold text-[#FFD54A]">Learn. Build. Earn.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Positioning pillars */}
      <section className="container mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Learn practical skills",
              text: "Structured pathways from computer basics to full-stack, mobile, AI and design — explained clearly and practised often.",
            },
            {
              title: "Build real projects",
              text: "Every pathway leads to practical projects you can publish, present to clients and discuss in interviews.",
            },
            {
              title: "Prepare to earn",
              text: "Portfolio, GitHub, freelancing, pricing, communication and career guidance to help you pursue real opportunities.",
            },
            {
              title: "Get mentorship",
              text: "Feedback, code reviews, direction and accountability from an engineer who builds and maintains real products.",
            },
          ].map((pillar) => (
            <article key={pillar.title} className="rounded-2xl border border-[#262626] bg-[#111111] p-5">
              <div className="gold-icon-tile flex h-10 w-10 items-center justify-center rounded-xl border">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-base font-extrabold tracking-tight text-[#FAFAFA]">{pillar.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">{pillar.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Learning pathways */}
      <section id="pathways" className="border-y border-[#262626] bg-[#0D0D0D] scroll-mt-24">
        <div className="container mx-auto max-w-6xl px-6 py-14 md:py-20">
          <SectionHeading
            eyebrow="Learning Pathways"
            title="Choose the pathway that fits your goals."
            description="Seventeen structured pathways across digital literacy, software engineering, AI, design, infrastructure, freelancing and entrepreneurship. Availability is shown clearly on every card."
          />
          <div className="mt-8">
            <PathwayDirectory pathways={pathways} />
          </div>
        </div>
      </section>

      {/* Interactive roadmaps */}
      <section id="roadmaps" className="container mx-auto max-w-6xl scroll-mt-24 px-6 py-14 md:py-20">
        <SectionHeading
          eyebrow="Interactive Learning Roadmaps"
          title="Follow a clear sequence from beginner to professional."
          description="Explore six structured career roadmaps without registering. Expand modules, see topics, exercises and milestones, download the roadmap and track your progress in your browser."
        />
        <div className="mt-8">
          <RoadmapExplorer roadmaps={roadmaps} />
        </div>
      </section>

      {/* Free resource centre */}
      <section id="resources" className="border-y border-[#262626] bg-[#0D0D0D] scroll-mt-24">
        <div className="container mx-auto max-w-6xl px-6 py-14 md:py-20">
          <SectionHeading
            eyebrow="Free Learning Resource Centre"
            title="Start learning for free — no registration required."
            description="Search practical tutorials, coding exercises, cheat sheets, AI prompts, interview questions, portfolio guides, freelancing resources, project ideas and downloadable roadmaps by category, difficulty and technology."
          />
          <div className="mt-8">
            <ResourceCenter resources={resources} />
          </div>
          <div id="academy-resources-newsletter" className="mt-10 scroll-mt-28">
            <NewsletterForm location="academy_resources" />
          </div>
        </div>
      </section>

      {/* Interactive learning tools */}
      <section id="tools" className="container mx-auto max-w-6xl scroll-mt-24 px-6 py-14 md:py-20">
        <SectionHeading
          eyebrow="Interactive Learning Tools"
          title="Explore your path, test your knowledge and stay motivated."
          description="Functional tools for career direction, computer literacy, programming quizzes, coding challenges, tech stack exploration, personalized roadmap recommendations, project ideas, readiness checks and progress tracking."
        />
        <div className="mt-8">
          <InteractiveTools />
        </div>
      </section>

      {/* Practical project-based learning */}
      <section id="projects" className="border-y border-[#262626] bg-[#0D0D0D] scroll-mt-24">
        <div className="container mx-auto max-w-6xl px-6 py-14 md:py-20">
          <SectionHeading
            eyebrow="Project-Based Learning"
            title="Build a portfolio while you learn."
            description="Students work on practical projects that develop real skills — from personal portfolios and business websites to APIs, mobile apps, AI chatbots and full-stack SaaS products."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {academyProjects.map((project) => (
              <article key={project.slug} className="flex h-full flex-col rounded-2xl border border-[#262626] bg-[#111111] p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full border border-[#FFB800]/35 bg-[#FFB800]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FFD54A]">
                    {project.category}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#7a7a7a]">{project.level}</span>
                </div>
                <h3 className="mt-3 text-base font-extrabold tracking-tight text-[#FAFAFA]">{project.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#A3A3A3]">{project.description}</p>
                <div className="mt-4 space-y-2 border-t border-[#262626] pt-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#FFB800]">Skills developed</p>
                  <p className="text-xs leading-relaxed text-[#A3A3A3]">{project.skills.join(" · ")}</p>
                  <p className="text-xs leading-relaxed text-[#FAFAFA]">{project.technologies.join(" · ")}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8">
            <TrackedLink
              href={academyRegistrationUrl}
              event="academy_apply_click"
              eventParams={{ location: "academy_projects" }}
              className="bg-gold-metallic inline-flex h-11 items-center justify-center rounded-xl px-5 text-sm font-bold"
            >
              Apply to Build These Projects
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </TrackedLink>
          </div>
        </div>
      </section>

      {/* Admissions */}
      <section id="admissions" className="container mx-auto max-w-6xl scroll-mt-24 px-6 py-14 md:py-20">
        <SectionHeading
          eyebrow="Admissions & Upcoming Cohorts"
          title="A clear, honest admissions process."
          description="Only a limited number of students are accepted per cohort so every learner receives quality mentorship and project feedback."
        />
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border border-[#262626] bg-[#111111] p-6">
            <dl className="divide-y divide-[#262626]">
              {[
                ["Available training programs", `${availablePathways.length} pathways currently marked available — see the pathway directory above`],
                ["Upcoming cohort dates", admissionsInfo.nextCohortNote],
                ["Application deadlines", admissionsInfo.applicationDeadlineNote],
                ["Course duration", admissionsInfo.durationNote],
                ["Training fees", admissionsInfo.feesNote],
                ["Training format", admissionsInfo.formatNote],
                ["Entry requirements", admissionsInfo.entryRequirementsNote],
                ["Required equipment", admissionsInfo.equipmentNote],
                ["Available spaces", admissionsInfo.spacesNote],
              ].map(([label, value]) => (
                <div key={label} className="grid gap-1 py-3.5 sm:grid-cols-[190px_1fr] sm:gap-4">
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#FFB800]">{label}</dt>
                  <dd className="text-sm leading-relaxed text-[#A3A3A3]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-[#262626] bg-[#111111] p-6">
              <h3 className="text-lg font-extrabold tracking-tight text-[#FAFAFA]">Application process</h3>
              <ol className="mt-4 space-y-3">
                {admissionsInfo.applicationProcess.map((step, index) => (
                  <li key={step} className="flex gap-3 text-sm leading-relaxed text-[#A3A3A3]">
                    <span className="font-mono text-xs font-bold text-[#FFB800]">0{index + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
              <TrackedLink
                href={academyRegistrationUrl}
                event="academy_apply_click"
                eventParams={{ location: "academy_admissions" }}
                className="bg-gold-metallic mt-6 inline-flex h-11 items-center justify-center rounded-xl px-5 text-sm font-bold"
              >
                Apply for Next Cohort
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </TrackedLink>
            </div>

            <div className="rounded-2xl border border-[#262626] bg-[#111111] p-6">
              <h3 className="text-lg font-extrabold tracking-tight text-[#FAFAFA]">Available programs</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {availablePathways.map((pathway) => (
                  <Link
                    key={pathway.slug}
                    href={`/academy/courses/${pathway.slug}`}
                    className="rounded-full border border-[#262626] bg-[#0D0D0D] px-3 py-1.5 text-xs font-semibold text-[#A3A3A3] transition-colors hover:border-[#FFB800]/50 hover:text-[#FFD54A]"
                  >
                    {pathway.shortTitle}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Student lead generation */}
      <section id="apply" className="border-y border-[#262626] bg-[#0D0D0D] scroll-mt-24">
        <div className="container mx-auto max-w-6xl px-6 py-14 md:py-20">
          <SectionHeading
            eyebrow="Next Steps"
            title="Apply, join the waiting list or ask us anything."
            description="Choose how you want to start. Applications are collected securely through the official TISH Academy Google Form. Other requests can be submitted through the secure academy enquiry form below."
          />

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <TrackedLink
              href={academyRegistrationUrl}
              event="academy_apply_click"
              eventParams={{ location: "academy_lead_actions" }}
              className="bg-gold-metallic flex h-12 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold"
            >
              Apply for Next Cohort
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </TrackedLink>
            <Link href="#academy-lead-form" className="btn-gold-secondary flex h-12 items-center justify-center rounded-xl px-4 text-sm font-bold">
              Join the Waiting List
            </Link>
            <Link href="#academy-lead-form" className="btn-gold-secondary flex h-12 items-center justify-center rounded-xl px-4 text-sm font-bold">
              Request Course Information
            </Link>
            <Link href="#academy-lead-form" className="btn-gold-secondary flex h-12 items-center justify-center rounded-xl px-4 text-sm font-bold">
              Book a Free Career Consultation
            </Link>
            <TrackedLink
              href="/api/academy/roadmap/frontend-developer"
              event="academy_resource_download"
              eventParams={{ resource: "frontend-developer-roadmap", location: "academy_lead_actions" }}
              className="btn-gold-secondary flex h-12 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download a Free Learning Roadmap
            </TrackedLink>
            <Link href="#academy-resources-newsletter" className="btn-gold-secondary flex h-12 items-center justify-center rounded-xl px-4 text-sm font-bold">
              Subscribe to Learning Resources
            </Link>
            <Link href="#academy-lead-form" className="btn-gold-secondary flex h-12 items-center justify-center rounded-xl px-4 text-sm font-bold">
              Join the TISH Academy Community
            </Link>
            <TrackedLink
              href={whatsappUrl("Hi TISH, I'd like to ask about TISH Academy admissions.")}
              event="whatsapp_click"
              eventParams={{ location: "academy_lead_actions" }}
              className="flex h-12 items-center justify-center gap-2 rounded-xl border border-[#25D366]/40 bg-[#111111] px-4 text-sm font-bold text-[#25D366] transition-colors hover:border-[#25D366] hover:bg-[#25D366]/10"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Admission Inquiries
            </TrackedLink>
            <Link href="#academy-lead-form" className="btn-gold-secondary flex h-12 items-center justify-center rounded-xl px-4 text-sm font-bold">
              Introductory Class Interest
            </Link>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr]">
            <AcademyLeadForm />
            <div className="rounded-3xl border border-[#262626] bg-[#111111] p-6 sm:p-8">
              <div className="gold-icon-tile flex h-11 w-11 items-center justify-center rounded-xl border">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-xl font-extrabold tracking-tight text-[#FAFAFA]">
                What happens after you submit?
              </h3>
              <ol className="mt-5 space-y-4 text-sm leading-relaxed text-[#A3A3A3]">
                <li className="flex gap-3">
                  <span className="font-mono text-xs font-bold text-[#FFB800]">01</span>
                  Your enquiry is stored securely and reviewed personally by TISH.
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-xs font-bold text-[#FFB800]">02</span>
                  You receive a response about pathway fit, next cohort dates, fees and format.
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-xs font-bold text-[#FFB800]">03</span>
                  If you want to register, complete the official Google Form and complete the short consultation.
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-xs font-bold text-[#FFB800]">04</span>
                  Accepted students receive confirmed dates, fees, preparation steps and equipment guidance.
                </li>
              </ol>
              <p className="mt-5 text-xs text-[#7a7a7a]">
                Consent is required. Submissions are protected with validation, rate limiting and spam protection. See our{" "}
                <Link href="/privacy" className="text-[#FFD54A] underline underline-offset-2">
                  privacy notice
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Instructor profile */}
      <section id="instructor" className="container mx-auto max-w-6xl scroll-mt-24 px-6 py-14 md:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="relative overflow-hidden rounded-3xl border border-[#FFB800]/35 bg-[#111111] shadow-2xl shadow-[#FFB800]/10">
            <div className="relative aspect-[4/5]">
              <Image
                src="/profile.jpg"
                alt="Daniel Mutinda, founder and lead instructor at TISH Academy"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-[50%_18%]"
              />
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Your Instructor"
              title={instructorHighlights.name}
              description={instructorHighlights.title}
            />
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
              {instructorHighlights.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {instructorHighlights.expertise.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-[#FAFAFA]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FFB800]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <h3 className="mt-8 text-sm font-bold uppercase tracking-wider text-[#FFB800]">
              Real-world products built and maintained
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {instructorProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="group rounded-2xl border border-[#262626] bg-[#111111] p-4 transition-colors hover:border-[#FFB800]/45"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#262626] bg-[#0D0D0D] p-2">
                    <Image
                      src={project.logo}
                      alt={`${project.name} logo`}
                      width={40}
                      height={40}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <p className="mt-3 text-sm font-bold text-[#FAFAFA] group-hover:text-[#FFD54A]">{project.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#A3A3A3]">{project.category}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Career & monetization centre */}
      <section id="career" className="border-y border-[#262626] bg-[#0D0D0D] scroll-mt-24">
        <div className="container mx-auto max-w-6xl px-6 py-14 md:py-20">
          <SectionHeading
            eyebrow="Career & Monetization Centre"
            title="Turn skills into professional opportunities."
            description="Practical guidance on presenting your work, finding opportunities and building sustainable income paths with technology — without unrealistic promises."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {careerResources.map((item) => (
              <article key={item.title} className="rounded-2xl border border-[#262626] bg-[#111111] p-5">
                <h3 className="text-base font-extrabold tracking-tight text-[#FAFAFA]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">{item.description}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-3xl rounded-xl border border-[#262626] bg-[#111111] p-4 text-xs leading-relaxed text-[#A3A3A3]">
            <strong className="text-[#FAFAFA]">Important:</strong> TISH Academy provides education, guidance and mentorship. We do not guarantee employment, clients, promotions or any specific income. Outcomes depend on your effort, skill quality, professional communication and market conditions.
          </p>
        </div>
      </section>

      {/* Community, mentorship & verified credibility */}
      <section id="community" className="container mx-auto max-w-6xl scroll-mt-24 px-6 py-14 md:py-20">
        <SectionHeading
          eyebrow="Community & Mentorship"
          title="Learn with guidance, not alone."
          description="TISH Academy combines practical learning with mentorship, feedback and a community of learners working toward professional and entrepreneurial goals."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <article className="rounded-2xl border border-[#262626] bg-[#111111] p-5">
            <Users className="h-5 w-5 text-[#FFB800]" aria-hidden="true" />
            <h3 className="mt-4 text-base font-extrabold text-[#FAFAFA]">Mentorship opportunities</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">
              Project feedback, code reviews, career direction and practical accountability through TISH mentorship.
            </p>
          </article>
          <article className="rounded-2xl border border-[#262626] bg-[#111111] p-5">
            <MessageCircle className="h-5 w-5 text-[#FFB800]" aria-hidden="true" />
            <h3 className="mt-4 text-base font-extrabold text-[#FAFAFA]">Community activities</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">
              Join the community list to hear about upcoming learning sessions, peer practice and project challenges when available.
            </p>
          </article>
          <article className="rounded-2xl border border-[#262626] bg-[#111111] p-5">
            <Lightbulb className="h-5 w-5 text-[#FFB800]" aria-hidden="true" />
            <h3 className="mt-4 text-base font-extrabold text-[#FAFAFA]">Ask questions freely</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">
              Not sure where to start? Use the enquiry form or WhatsApp to ask about pathways, prerequisites and next cohorts.
            </p>
          </article>
        </div>
        <div className="mt-6">
          <Link href="#academy-lead-form" className="btn-gold-secondary inline-flex h-11 items-center justify-center rounded-xl px-5 text-sm font-bold">
            Join the TISH Academy Community
          </Link>
        </div>

        {academyTestimonials.length > 0 && (
          <div className="mt-14">
            <SectionHeading eyebrow="Verified Student Feedback" title="What learners say" />
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {academyTestimonials.map((item) => (
                <figure key={`${item.name}-${item.quote}`} className="rounded-2xl border border-[#262626] bg-[#111111] p-5">
                  <blockquote className="text-sm leading-relaxed text-[#FAFAFA]">“{item.quote}”</blockquote>
                  <figcaption className="mt-3 text-xs text-[#A3A3A3]">
                    {item.name} · {item.program}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {academyStudentProjects.length > 0 && (
          <div className="mt-14">
            <SectionHeading eyebrow="Student Projects" title="Built by TISH Academy learners" />
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {academyStudentProjects.map((item) => (
                <article key={item.title} className="rounded-2xl border border-[#262626] bg-[#111111] p-5">
                  <h3 className="text-base font-bold text-[#FAFAFA]">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#A3A3A3]">{item.description}</p>
                  <p className="mt-3 text-xs text-[#FFD54A]">{item.author}</p>
                </article>
              ))}
            </div>
          </div>
        )}

        {academySuccessStories.length > 0 && (
          <div className="mt-14">
            <SectionHeading eyebrow="Success Stories" title="Verified learner journeys" />
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {academySuccessStories.map((item) => (
                <article key={item.title} className="rounded-2xl border border-[#262626] bg-[#111111] p-5">
                  <h3 className="text-base font-bold text-[#FAFAFA]">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#A3A3A3]">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        )}

        {academyCommunityActivities.length > 0 && (
          <div className="mt-14">
            <SectionHeading eyebrow="Community Activities" title="Upcoming and past activities" />
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {academyCommunityActivities.map((item) => (
                <article key={item.title} className="rounded-2xl border border-[#262626] bg-[#111111] p-5">
                  <h3 className="text-base font-bold text-[#FAFAFA]">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#A3A3A3]">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* FAQ */}
      <section id="faq" className="border-y border-[#262626] bg-[#0D0D0D] scroll-mt-24">
        <div className="container mx-auto max-w-4xl px-6 py-14 md:py-20">
          <SectionHeading
            align="center"
            eyebrow="Academy FAQ"
            title="Questions before you apply?"
            description="Clear answers about eligibility, fees, format, equipment and what TISH Academy can and cannot promise."
          />
          <div className="mt-8 space-y-3">
            {academyFaqs.map((faq) => (
              <details
                key={faq.question}
                className="group overflow-hidden rounded-2xl border border-[#262626] bg-[#111111]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#FAFAFA] marker:hidden hover:bg-[#151515] sm:text-base">
                  {faq.question}
                  <span className="text-lg leading-none text-[#FFB800] transition-transform group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className="border-t border-[#262626] px-5 py-4">
                  <p className="text-sm leading-relaxed text-[#A3A3A3] sm:text-base">{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="container mx-auto max-w-6xl px-6 py-14 md:py-20">
        <div className="gold-panel flex flex-col items-start justify-between gap-6 rounded-3xl p-7 sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFB800]">
              Learn. Build. Earn.
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#FAFAFA] sm:text-3xl">
              Ready to start building your technology future?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
              Apply for the next cohort, join the waiting list or explore free resources and roadmaps at your own pace.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <TrackedLink
              href={academyRegistrationUrl}
              event="academy_apply_click"
              eventParams={{ location: "academy_final_cta" }}
              className="bg-gold-metallic inline-flex h-11 shrink-0 items-center justify-center rounded-xl px-5 text-sm font-bold"
            >
              Apply for Next Cohort
            </TrackedLink>
            <Link
              href="#pathways"
              className="btn-gold-secondary inline-flex h-11 shrink-0 items-center justify-center rounded-xl px-5 text-sm font-bold"
            >
              Explore Pathways
            </Link>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(organizationSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(courseListSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema)} />
    </div>
  );
}
