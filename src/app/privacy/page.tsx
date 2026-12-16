import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description:
    "How TISH (Daniel Mutinda) and BuildByMutinda collect, use and protect information submitted through inquiry, consultation, newsletter and TISH Academy forms.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Notice | TISH · BuildByMutinda",
    description: "How TISH and BuildByMutinda collect, use and protect information submitted through website forms.",
    url: "https://www.buildbymutinda.co.ke/privacy",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "TISH — BuildByMutinda Privacy Notice" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Notice | TISH · BuildByMutinda",
    description: "How TISH and BuildByMutinda collect, use and protect information submitted through website forms.",
    images: ["/og-image.png"],
  },
};

export default function PrivacyPage() {
  return (
    <div className="container mx-auto max-w-3xl px-6 py-14 md:py-20">
      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-gold-400">Legal</p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.04em] text-white sm:text-5xl">
        Privacy Notice
      </h1>
      <p className="mt-4 text-sm text-zinc-500">
        How TISH handles information you share through this website.
      </p>

      <div className="mt-10 space-y-8 text-base leading-relaxed text-zinc-300">
        <section>
          <h2 className="text-xl font-bold text-white">Who we are</h2>
          <p className="mt-2 text-[#A3A3A3]">
            This website is operated by Daniel Mutinda, professionally known as TISH, based in{" "}
            {siteConfig.location}. You can contact us at{" "}
            <a href={`mailto:${siteConfig.email}`} className="text-gold-400 hover:text-gold-300">
              {siteConfig.email}
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white">Information we collect</h2>
          <p className="mt-2 text-[#A3A3A3]">
            When you submit a project inquiry, consultation request, quote request or newsletter
            subscription, we collect the details you choose to provide:
            name, email address, phone or WhatsApp number, company name, selected service, budget
            range, timeline and your project or learning requirements.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white">How we use it</h2>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-[#A3A3A3]">
            <li>To respond to your inquiry and manage related communication.</li>
            <li>To prepare proposals, quotes or consultation follow-ups you request.</li>
            <li>To manage TISH Academy inquiry follow-ups. Academy registrations are collected through the official Google Form linked on the Academy page and are subject to Google&apos;s privacy terms.</li>
            <li>To send the newsletter if you explicitly subscribe to it.</li>
            <li>To understand website conversion performance through aggregated analytics.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white">Consent and storage</h2>
          <p className="mt-2 text-[#A3A3A3]">
            Inquiry forms require your explicit consent before submission. Submitted information is
            transmitted securely and stored in access-controlled business tools used by TISH (such
            as an authenticated Notion workspace or a secured automation webhook). We do not sell or
            rent your personal information.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white">Your rights</h2>
          <p className="mt-2 text-[#A3A3A3]">
            You may request access, correction, or deletion of your information at any time by
            emailing{" "}
            <a href={`mailto:${siteConfig.email}`} className="text-gold-400 hover:text-gold-300">
              {siteConfig.email}
            </a>
            . You can unsubscribe from the newsletter by replying to any newsletter email.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white">Analytics</h2>
          <p className="mt-2 text-[#A3A3A3]">
            If analytics is enabled, this website may use privacy-conscious website analytics to
            measure page visits and calls to action such as WhatsApp clicks, inquiry submissions,
            consultation requests and student registration interest. No form content is sent to
            analytics tools.
          </p>
        </section>
      </div>
    </div>
  );
}
