import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import NewsletterForm from "@/components/NewsletterForm";
import TrackedLink from "@/components/TrackedLink";
import { formatPostDate, getPost, posts } from "@/data/posts";
import { siteConfig } from "@/data/site";
import { jsonLd, defaultOgImage } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    keywords: [...post.tags, "Daniel Mutinda", "TISH", "BuildByMutinda", "TISH Academy"],
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `${siteConfig.url}/blog/${post.slug}`,
      publishedTime: post.date,
      authors: [siteConfig.legalName],
      tags: post.tags,
      images: [defaultOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: ["/og-image.png"],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,
      name: siteConfig.legalName,
      alternateName: siteConfig.name,
      url: `${siteConfig.url}/about`,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: "BuildByMutinda",
      logo: { "@type": "ImageObject", url: `${siteConfig.url}/icon-512.png` },
    },
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
    keywords: post.tags.join(", "),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${siteConfig.url}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: `${siteConfig.url}/blog/${post.slug}` },
    ],
  };

  return (
    <div className="flex flex-col">
      <article className="container mx-auto max-w-3xl px-6 py-12 md:py-16">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A3A3A3] transition-colors hover:text-gold-400"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All articles
        </Link>

        <div className="mt-8 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-[#262626] bg-[#0D0D0D] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="mt-5 text-3xl font-extrabold leading-[1.1] tracking-[-0.035em] text-white sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#A3A3A3] sm:text-lg">{post.excerpt}</p>
        <p className="mt-5 border-b border-[#262626] pb-6 text-xs font-medium uppercase tracking-wider text-zinc-500">
          By{" "}
          <Link href="/about" className="text-[#FFD54A] hover:text-[#FFF0A3]">
            {siteConfig.legalName} (TISH)
          </Link>{" "}
          · {formatPostDate(post.date)} · {post.readTime}
        </p>

        <div className="mt-8 space-y-8">
          {post.sections.map((section, index) => (
            <section key={index}>
              {section.heading && (
                <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {section.heading}
                </h2>
              )}
              <div className="mt-3 space-y-4">
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="text-base leading-relaxed text-zinc-300">
                    {paragraph}
                  </p>
                ))}
              </div>
              {section.bullets && (
                <ul className="mt-4 space-y-2.5">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                      <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-gold-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {post.relatedLinks && post.relatedLinks.length > 0 && (
          <div className="mt-10 rounded-2xl border border-[#262626] bg-[#111111] p-5">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#FFB800]">Related services & resources</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {post.relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full border border-[#262626] bg-[#0D0D0D] px-3 py-1.5 text-xs font-semibold text-[#FAFAFA] transition-colors hover:border-[#FFB800]/50 hover:text-[#FFD54A]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-12 gold-panel rounded-3xl p-7 sm:p-9">
          <h2 className="text-2xl font-extrabold tracking-tight text-white">
            Have a project this applies to?
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
            Let&apos;s talk about your idea or challenge in a free consultation.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <TrackedLink
              href="/?intent=book-consultation#contact"
              event="cta_click"
              eventParams={{ cta: "book_consultation", location: "blog_article", post: post.slug }}
 className="inline-flex h-11 items-center justify-center rounded-xl bg-gold-metallic px-5 text-sm font-bold text-white transition-colors "
            >
              Book a Free Consultation
            </TrackedLink>
            <TrackedLink
              href="/?intent=start-project#contact"
              event="cta_click"
              eventParams={{ cta: "start_a_project", location: "blog_article", post: post.slug }}
              className="btn-gold-secondary inline-flex h-11 items-center justify-center rounded-xl border border-[#262626] px-5 text-sm font-bold text-white transition-colors hover:border-gold-500/50 hover:bg-[#151515]"
            >
              Start a Project
            </TrackedLink>
          </div>
        </div>
      </article>

      <section className="container mx-auto max-w-3xl px-6 pb-16">
        <NewsletterForm />
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(articleSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema)} />
    </div>
  );
}
