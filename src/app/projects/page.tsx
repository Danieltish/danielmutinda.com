import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import ProjectsExplorer from "@/components/ProjectsExplorer";
import TrackedLink from "@/components/TrackedLink";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { defaultOgImage, jsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Explore projects built by TISH (Daniel Mutinda): CallHub360, SabbyAI, FarmMall, Dacafovy, Mseewa ServiceNow and Kahustle — with technology stacks, contributions and live links.",
  keywords: [
    "Daniel Mutinda projects",
    "TISH portfolio",
    "CallHub360",
    "SabbyAI",
    "FarmMall",
    "Dacafovy",
    "Mseewa ServiceNow",
    "Kahustle",
    "software engineer Kenya portfolio",
    "telecom VoIP platform Kenya",
  ],
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects & Case Studies | TISH · BuildByMutinda",
    description:
      "Real platforms across telecom, AI, agritech, professional services and community marketplaces.",
    url: `${siteConfig.url}/projects`,
    type: "website",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects & Case Studies | TISH · BuildByMutinda",
    description: "Real platforms across telecom, AI, agritech, professional services and marketplaces.",
    images: ["/og-image.png"],
  },
};

export default function ProjectsPage() {
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "TISH Projects & Case Studies",
    url: `${siteConfig.url}/projects`,
    description: "Projects, case studies and live product links by TISH (Daniel Mutinda).",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.name,
        url: `${siteConfig.url}/projects/${project.slug}`,
      })),
    },
  };

  return (
    <div className="flex flex-col">
      <section className="border-b border-[#262626] bg-[radial-gradient(circle_at_top_right,rgba(232,166,0,0.13),transparent_55%)]">
        <div className="container mx-auto max-w-6xl px-6 py-14 md:py-20">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-gold-400">
            Portfolio
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-[-0.045em] text-white sm:text-5xl">
            Products and platforms built for real use.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A3A3A3] sm:text-lg">
            Each project below is a live product or platform I built and maintain. Explore the
            technology stack, my specific contribution and the business context behind each build.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <TrackedLink
              href="/?intent=start-project#contact"
              event="cta_click"
              eventParams={{ cta: "start_a_project", location: "projects_page_hero" }}
 className="inline-flex h-11 items-center justify-center rounded-xl bg-gold-metallic px-5 text-sm font-bold text-white transition-colors "
            >
              Start a Project
            </TrackedLink>
            <TrackedLink
              href="/?intent=book-consultation#contact"
              event="cta_click"
              eventParams={{ cta: "book_consultation", location: "projects_page_hero" }}
              className="btn-gold-secondary inline-flex h-11 items-center justify-center rounded-xl border border-[#262626] px-5 text-sm font-bold text-white transition-colors hover:border-gold-500/50 hover:bg-[#151515]"
            >
              Book a Free Consultation
            </TrackedLink>
          </div>
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-6 py-12 md:py-16">
        <SectionHeading
          eyebrow="Case Studies"
          title="Browse by project category"
          description="Filter the portfolio to see relevant work across telecom, AI, web platforms, marketplaces and community products."
        />
        <div className="mt-8">
          <ProjectsExplorer projects={projects} />
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-6 pb-16 md:pb-20">
        <div className="flex flex-col items-start justify-between gap-6 gold-panel rounded-3xl p-7 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Have a product idea or platform to build?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
              Let&apos;s discuss your goals, scope and timeline in a free consultation.
            </p>
          </div>
          <TrackedLink
            href="/?intent=request-quote#contact"
            event="cta_click"
            eventParams={{ cta: "request_quote", location: "projects_page_cta" }}
 className="inline-flex h-11 shrink-0 items-center justify-center rounded-xl bg-gold-metallic px-5 text-sm font-bold text-white transition-colors "
          >
            Request a Quote
          </TrackedLink>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(collectionSchema)} />
    </div>
  );
}
