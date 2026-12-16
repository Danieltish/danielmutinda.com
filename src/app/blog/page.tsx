import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import NewsletterForm from "@/components/NewsletterForm";
import { formatPostDate, posts } from "@/data/posts";
import { siteConfig } from "@/data/site";
import { defaultOgImage, jsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Blog, Insights & Educational Resources",
  description:
    "Practical insights on software development, AI, startups, product design, architecture and digital growth from TISH (Daniel Mutinda).",
  alternates: { canonical: "/blog" },
  keywords: ["software development blog Kenya", "web development costs Kenya", "AI automation Kenya", "programming education Kenya", "technology entrepreneurship Kenya", "Daniel Mutinda blog"],
  openGraph: {
    title: "Blog & Insights | TISH · BuildByMutinda",
    description:
      "Practical lessons on software, AI, startups, product development and digital growth.",
    url: `${siteConfig.url}/blog`,
    type: "website",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog & Insights | TISH · BuildByMutinda",
    description: "Practical lessons on software, AI, startups and digital growth.",
    images: ["/og-image.png"],
  },
};

export default function BlogPage() {
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "TISH Insights",
    url: `${siteConfig.url}/blog`,
    description: "Articles on software development, AI, startups, design and digital growth.",
    author: { "@type": "Person", "@id": `${siteConfig.url}/#person`, name: siteConfig.legalName, alternateName: siteConfig.name, url: `${siteConfig.url}/about` },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      url: `${siteConfig.url}/blog/${post.slug}`,
    })),
  };

  return (
    <div className="flex flex-col">
      <section className="border-b border-[#262626] bg-[radial-gradient(circle_at_top_right,rgba(232,166,0,0.13),transparent_55%)]">
        <div className="container mx-auto max-w-6xl px-6 py-14 md:py-20">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-gold-400">
            Insights &amp; Resources
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-[-0.045em] text-white sm:text-5xl">
            Practical ideas for building better digital products.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A3A3A3] sm:text-lg">
            Notes from building and maintaining software products, applying AI in real work, and
            helping people and organizations grow with technology.
          </p>
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div className="grid gap-5">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="group rounded-2xl border border-[#262626] bg-[#111111] p-6 transition-all duration-300 hover:border-gold-500/30 sm:p-8"
            >
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#262626] bg-black/30 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#A3A3A3]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white transition-colors group-hover:text-gold-400">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
                {post.excerpt}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                  {formatPostDate(post.date)} · {post.readTime}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-gold-400 transition-colors hover:text-gold-300"
                >
                  Read article
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <NewsletterForm />
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(blogSchema)} />
    </div>
  );
}
