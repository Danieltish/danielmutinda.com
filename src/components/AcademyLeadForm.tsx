"use client";

import { FormEvent, useState } from "react";
import { Loader2, Send } from "lucide-react";
import {
  academyLeadInterests,
  computerLiteracyLevels,
  educationBackgrounds,
  pathways,
} from "@/data/academy";
import { trackEvent } from "@/lib/analytics";

type Status = "idle" | "submitting" | "success" | "fallback" | "error";

const inputClass =
  "h-11 w-full rounded-lg border border-[#262626] bg-[#0D0D0D] px-3.5 text-sm text-[#FAFAFA] placeholder:text-[#7a7a7a] transition-colors focus:outline-none focus:ring-2 focus:ring-[#FFB800]";
const labelClass = "text-xs font-semibold uppercase tracking-wider text-[#A3A3A3]";

export default function AcademyLeadForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState("waiting-list");
  const [pathway, setPathway] = useState("");
  const [literacy, setLiteracy] = useState("");
  const [education, setEducation] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/academy-leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          interest,
          pathway,
          literacy,
          education,
          message,
          consent,
          website: honeypot,
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setStatus("success");
        setFeedback(
          "Thank you — your details have been received securely. TISH will review your application or request and contact you with the next steps. If you chose an application, also complete the official Google registration form using the Apply button so your registration is recorded."
        );
        trackEvent("academy_lead_submit", { interest, pathway: pathway || "undecided" });
        if (interest === "waiting-list") trackEvent("academy_waiting_list", { pathway: pathway || "undecided" });
        if (interest === "career-consultation") trackEvent("academy_consultation_request", { pathway: pathway || "undecided" });
        if (interest === "apply-next-cohort") trackEvent("academy_application_interest", { pathway: pathway || "undecided" });
        setMessage("");
        setConsent(false);
        return;
      }

      if (res.status === 503 && data.whatsappUrl) {
        trackEvent("whatsapp_click", { location: "academy_lead_form_fallback" });
        window.open(data.whatsappUrl, "_blank", "noopener,noreferrer");
        setStatus("fallback");
        setFeedback(
          "Online form delivery is being configured. I've opened WhatsApp with your details so you can send them right away."
        );
        return;
      }

      setStatus("error");
      setFeedback(data.error || "Your request could not be sent. Please try WhatsApp or email.");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please check your connection and try again.");
    }
  }

  return (
    <div id="academy-lead-form" className="gold-panel scroll-mt-28 rounded-3xl p-6 sm:p-8">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFB800]">
        Admissions &amp; Enquiries
      </p>
      <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-[#FAFAFA]">
        Apply, Join the Waiting List or Ask a Question
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">
        Tell us what you want to learn. For official cohort registration, use the{" "}
        <strong className="text-[#FAFAFA]">Apply for Next Cohort</strong> button to open the
        TISH Academy Google Form.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="space-y-2">
          <label htmlFor="academy-interest" className={labelClass}>
            I would like to *
          </label>
          <select
            id="academy-interest"
            required
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className={inputClass}
          >
            {academyLeadInterests.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="academy-name" className={labelClass}>
              Full name *
            </label>
            <input
              id="academy-name"
              type="text"
              required
              minLength={2}
              maxLength={120}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className={inputClass}
              placeholder="Your full name"
              autoComplete="name"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="academy-email" className={labelClass}>
              Email *
            </label>
            <input
              id="academy-email"
              type="email"
              required
              maxLength={160}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
              placeholder="you@example.com"
              autoComplete="email"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="academy-phone" className={labelClass}>
              Phone / WhatsApp
            </label>
            <input
              id="academy-phone"
              type="tel"
              maxLength={40}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={inputClass}
              placeholder="+254 7XX XXX XXX"
              autoComplete="tel"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="academy-pathway" className={labelClass}>
              Pathway of interest
            </label>
            <select
              id="academy-pathway"
              value={pathway}
              onChange={(e) => setPathway(e.target.value)}
              className={inputClass}
            >
              <option value="">Not sure yet / advice needed</option>
              {pathways.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="academy-literacy" className={labelClass}>
              Computer literacy level
            </label>
            <select
              id="academy-literacy"
              value={literacy}
              onChange={(e) => setLiteracy(e.target.value)}
              className={inputClass}
            >
              <option value="">Select level</option>
              {computerLiteracyLevels.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <label htmlFor="academy-education" className={labelClass}>
              Education background
            </label>
            <select
              id="academy-education"
              value={education}
              onChange={(e) => setEducation(e.target.value)}
              className={inputClass}
            >
              <option value="">Select background</option>
              {educationBackgrounds.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="academy-message" className={labelClass}>
            Goals or questions
          </label>
          <textarea
            id="academy-message"
            rows={4}
            maxLength={2000}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex w-full resize-y rounded-lg border border-[#262626] bg-[#0D0D0D] px-3.5 py-3 text-sm text-[#FAFAFA] placeholder:text-[#7a7a7a] transition-colors focus:outline-none focus:ring-2 focus:ring-[#FFB800]"
            placeholder="Tell us your current experience and what you want to achieve..."
          />
        </div>

        <input
          type="text"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        <label className="flex items-start gap-3 text-xs leading-relaxed text-[#A3A3A3]">
          <input
            type="checkbox"
            required
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#262626] bg-[#0D0D0D] accent-[#FFB800]"
          />
          <span>
            I consent to TISH Academy using these details to respond to my enquiry and manage
            related admissions communication, as described in the{" "}
            <a href="/privacy" className="font-semibold text-[#FFD54A] underline underline-offset-2">
              privacy notice
            </a>
            . *
          </span>
        </label>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="bg-gold-metallic inline-flex h-12 w-full items-center justify-center gap-2 px-7 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="h-4 w-4" aria-hidden="true" />
          )}
          Submit Academy Request
        </button>

        {feedback && (
          <p
            role="status"
            aria-live="polite"
            className={`rounded-xl border px-4 py-3 text-sm leading-relaxed ${
              status === "success"
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                : status === "error"
                  ? "border-red-500/30 bg-red-500/10 text-red-300"
                  : "border-[#FFB800]/30 bg-[#FFB800]/10 text-[#FFF0A3]"
            }`}
          >
            {feedback}
          </p>
        )}
      </form>
    </div>
  );
}
