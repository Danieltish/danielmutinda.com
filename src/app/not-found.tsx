import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container mx-auto flex max-w-2xl flex-col items-start px-6 py-24">
      <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-gold-400">404</p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.04em] text-white sm:text-5xl">
        Page not found.
      </h1>
      <p className="mt-4 text-base leading-relaxed text-[#A3A3A3]">
        The page you&apos;re looking for doesn&apos;t exist or may have moved. Explore services,
        projects or get in touch instead.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
 className="inline-flex h-11 items-center rounded-xl bg-gold-metallic px-5 text-sm font-bold text-white transition-colors "
        >
          Back to Home
        </Link>
        <Link
          href="/services"
          className="btn-gold-secondary inline-flex h-11 items-center rounded-xl border border-[#262626] px-5 text-sm font-bold text-white transition-colors hover:border-gold-500/50"
        >
          Explore Services
        </Link>
      </div>
    </div>
  );
}
