"use client";

import { FormEvent, Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Loader2, Send } from "lucide-react";
import { budgetOptions, leadIntents, timelineOptions } from "@/data/site";
import { services } from "@/data/services";
import { trackEvent } from "@/lib/analytics";

type Status = "idle" | "submitting" | "success" | "fallback" | "error";

const initialFields = {
  intent: "start-project",
  fullName: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  budget: budgetOptions[budgetOptions.length - 1],
  timeline: timelineOptions[timelineOptions.length - 1],
  message: "",
  consent: false,
};

const inputClass =
  "flex h-11 w-full rounded-lg border border-white/15 bg-black/40 px-3.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500";

const labelClass = "text-xs font-semibold uppercase tracking-wider text-zinc-300";

const submitLabels: Record<string, string> = {
  "start-project": "Send Project Inquiry",
  "request-quote": "Request a Quote",
  "book-consultation": "Request Free Consultation",
  "academy-inquiry": "Send Academy Inquiry",
  "general-inquiry": "Send Message",
};

function applySearchParams(
  current: typeof initialFields,
  intentParam: string | null,
  serviceParam: string | null
) {
  const next = { ...current };
  const normalizedIntent = intentParam === "academy-registration" ? "academy-inquiry" : intentParam;
  if (normalizedIntent && leadIntents.some((intent) => intent.value === normalizedIntent)) {
    next.intent = normalizedIntent;
  }
  if (serviceParam && services.some((service) => service.slug === serviceParam)) {
    next.service = serviceParam;
  } else if (normalizedIntent === "academy-inquiry") {
    next.service = "programming-ai-digital-skills-training";
  }
  return next;
}

function QuerySync({
  onChange,
}: {
  onChange: (intent: string | null, service: string | null) => void;
}) {
  const searchParams = useSearchParams();
  const intent = searchParams.get("intent");
  const service = searchParams.get("service");

  useEffect(() => {
    onChange(intent, service);
  }, [intent, service, onChange]);

  return null;
}

export default function LeadForm() {
  const [fields, setFields] = useState(initialFields);
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  const handleQueryChange = useCallback((intent: string | null, service: string | null) => {
    setFields((prev) => applySearchParams(prev, intent, service));
  }, []);

  function updateField<K extends keyof typeof initialFields>(
    name: K,
    value: (typeof initialFields)[K]
  ) {
    setFields((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setMessage("");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, website: honeypot }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setStatus("success");
        setMessage(
          "Thank you — your inquiry has been received. I review every message personally and will get back to you."
        );
        trackEvent("generate_lead", {
          intent: fields.intent,
          service: fields.service,
          budget: fields.budget,
          timeline: fields.timeline,
        });
        if (fields.intent === "book-consultation") {
          trackEvent("consultation_request", { service: fields.service });
        }
        if (fields.intent === "academy-inquiry") {
          trackEvent("academy_inquiry", { service: fields.service });
        }
        setFields({ ...initialFields, intent: fields.intent });
        setHoneypot("");
        return;
      }

      if (res.status === 503 && data.whatsappUrl) {
        trackEvent("whatsapp_click", { location: "lead_form_fallback" });
        window.open(data.whatsappUrl, "_blank", "noopener,noreferrer");
        setStatus("fallback");
        setMessage(
          "Direct form delivery is being configured. I've opened WhatsApp with your inquiry details so you can send it right away."
        );
        return;
      }

      setStatus("error");
      setMessage(data.error || "Your inquiry could not be sent. Please try WhatsApp or email instead.");
    } catch {
      setStatus("error");
      setMessage("Network error. Please check your connection or reach out on WhatsApp.");
    }
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-zinc-950/70 p-6 sm:p-8">
      <Suspense fallback={null}>
        <QuerySync onChange={handleQueryChange} />
      </Suspense>
      <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
        Project Inquiry &amp; Consultation
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
        Tell me what you are building or what you need help with. First consultation is free.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate={false}>
        <div className="space-y-2">
          <label htmlFor="lead-intent" className={labelClass}>
            I&apos;m reaching out to
          </label>
          <select
            id="lead-intent"
            name="intent"
            required
            value={fields.intent}
            onChange={(e) => updateField("intent", e.target.value)}
            className={inputClass}
          >
            {leadIntents.map((intent) => (
              <option key={intent.value} value={intent.value}>
                {intent.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="lead-name" className={labelClass}>
              Full name *
            </label>
            <input
              id="lead-name"
              name="fullName"
              type="text"
              required
              minLength={2}
              maxLength={120}
              value={fields.fullName}
              onChange={(e) => updateField("fullName", e.target.value)}
              className={inputClass}
              placeholder="Your full name"
              autoComplete="name"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="lead-email" className={labelClass}>
              Email *
            </label>
            <input
              id="lead-email"
              name="email"
              type="email"
              required
              maxLength={160}
              value={fields.email}
              onChange={(e) => updateField("email", e.target.value)}
              className={inputClass}
              placeholder="you@example.com"
              autoComplete="email"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="lead-phone" className={labelClass}>
              Phone / WhatsApp
            </label>
            <input
              id="lead-phone"
              name="phone"
              type="tel"
              maxLength={40}
              value={fields.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              className={inputClass}
              placeholder="+254 7XX XXX XXX"
              autoComplete="tel"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="lead-company" className={labelClass}>
              Company / Organization
            </label>
            <input
              id="lead-company"
              name="company"
              type="text"
              maxLength={120}
              value={fields.company}
              onChange={(e) => updateField("company", e.target.value)}
              className={inputClass}
              placeholder="Optional"
              autoComplete="organization"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="lead-service" className={labelClass}>
            Service or interest *
          </label>
          <select
            id="lead-service"
            name="service"
            required
            value={fields.service}
            onChange={(e) => updateField("service", e.target.value)}
            className={inputClass}
          >
            <option value="" disabled>
              Select a service
            </option>
            {services.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.name}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="lead-budget" className={labelClass}>
              Budget range
            </label>
            <select
              id="lead-budget"
              name="budget"
              value={fields.budget}
              onChange={(e) => updateField("budget", e.target.value)}
              className={inputClass}
            >
              {budgetOptions.map((budget) => (
                <option key={budget} value={budget}>
                  {budget}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <label htmlFor="lead-timeline" className={labelClass}>
              Timeline
            </label>
            <select
              id="lead-timeline"
              name="timeline"
              value={fields.timeline}
              onChange={(e) => updateField("timeline", e.target.value)}
              className={inputClass}
            >
              {timelineOptions.map((timeline) => (
                <option key={timeline} value={timeline}>
                  {timeline}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="lead-message" className={labelClass}>
            Project requirements *
          </label>
          <textarea
            id="lead-message"
            name="message"
            required
            minLength={10}
            maxLength={4000}
            rows={5}
            value={fields.message}
            onChange={(e) => updateField("message", e.target.value)}
            className="flex w-full resize-y rounded-lg border border-white/15 bg-black/40 px-3.5 py-3 text-sm text-white placeholder:text-zinc-500 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Describe your idea, current challenge, must-have features or training goals..."
          />
        </div>

        <input
          type="text"
          name="website"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        <label className="flex items-start gap-3 text-xs leading-relaxed text-zinc-400">
          <input
            type="checkbox"
            name="consent"
            required
            checked={fields.consent}
            onChange={(e) => updateField("consent", e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/20 bg-black accent-blue-600"
          />
          <span>
            I consent to TISH using the details above to respond to my inquiry and manage related
            communication, as described in the{" "}
            <Link href="/privacy" className="font-semibold text-blue-400 underline-offset-2 hover:underline">
              privacy notice
            </Link>
            . *
          </span>
        </label>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:scale-[1.01] hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="h-4 w-4" aria-hidden="true" />
          )}
          {submitLabels[fields.intent] || "Send Inquiry"}
        </button>

        {message && (
          <p
            role="status"
            aria-live="polite"
            className={`rounded-xl border px-4 py-3 text-sm leading-relaxed ${
              status === "success"
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                : status === "error"
                  ? "border-red-500/30 bg-red-500/10 text-red-300"
                  : "border-blue-500/30 bg-blue-500/10 text-blue-200"
            }`}
          >
            {message}
          </p>
        )}
      </form>
    </div>
  );
}
