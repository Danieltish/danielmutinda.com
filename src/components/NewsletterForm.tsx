"use client";

import { FormEvent, useState } from "react";
import { Loader2, Send } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

type Status = "idle" | "submitting" | "success" | "fallback" | "error";

export default function NewsletterForm({ location = "blog_section" }: { location?: string }) {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setStatus("success");
        setMessage("You're subscribed. Watch your inbox for practical insights and resources.");
        setEmail("");
        trackEvent("newsletter_subscribe", { location });
        return;
      }

      if (res.status === 503 && data.mailtoUrl) {
        trackEvent("newsletter_fallback_email", { location });
        window.location.href = data.mailtoUrl;
        setStatus("fallback");
        setMessage("Opening your email app to complete your subscription.");
        return;
      }

      setStatus("error");
      setMessage(data.error || "Subscription could not be completed. Please try again.");
    } catch {
      setStatus("error");
      setMessage("Network error. Please check your connection and try again.");
    }
  }

  return (
    <div className="rounded-2xl border border-[#262626] bg-[#111111] p-6">
      <h3 className="text-lg font-bold tracking-tight text-white">Get practical insights</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-[#A3A3A3]">
        Occasional notes on software, AI, product development and digital growth. No spam.
      </p>
      <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          className="h-11 flex-1 rounded-xl border border-[#262626] bg-[#0D0D0D] px-4 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-gold-500"
        />
        <input
          type="text"
          name="website"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        <button
          type="submit"
          disabled={status === "submitting"}
 className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gold-metallic px-5 text-sm font-bold text-white transition-colors disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="h-4 w-4" aria-hidden="true" />
          )}
          Subscribe
        </button>
      </form>
      {message && (
        <p
          role="status"
          className={`mt-3 text-sm ${
            status === "success" ? "text-emerald-400" : status === "error" ? "text-red-400" : "text-[#A3A3A3]"
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
