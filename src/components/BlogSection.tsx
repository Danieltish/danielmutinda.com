import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import NewsletterForm from "@/components/NewsletterForm";
import { formatPostDate, posts } from "@/data/posts";

export default function BlogSection() {
  return (
    <section id="blog" className="border-y border-white/10 bg-white/[0.015] scroll-mt-24">
      <div className="container mx-auto max-w-6xl px-6 py-14 md:py-20">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Insights & Resources"
            title="Notes on software, AI, products and digital growth."
            description="Practical lessons from building and maintaining real software products and training others."
          />
          <Link
            href="/blog"
            className="inline-flex shrink-0 items-center text-sm font-bold text-gold-400 transition-colors hover:text-gold-300"
          >
            View all articles →
          </Link>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col rounded-2xl border border-white/10 bg-zinc-950/60 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-500/30"
            >
              <div className="flex flex-wrap gap-1.5">
                {post.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="mt-4 text-lg font-bold leading-snug tracking-tight text-white transition-colors group-hover:text-gold-400">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">{post.excerpt}</p>
              <p className="mt-5 text-xs font-medium uppercase tracking-wider text-zinc-500">
                {formatPostDate(post.date)} · {post.readTime}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}
