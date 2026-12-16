import SectionHeading from "@/components/SectionHeading";
import FAQAccordion from "@/components/FAQAccordion";
import { faqs } from "@/data/site";
import { jsonLd } from "@/lib/seo";

export default function FAQSection() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section id="faq" className="container mx-auto max-w-5xl scroll-mt-24 px-6 py-14 md:py-20">
      <SectionHeading
        align="center"
        eyebrow="Frequently Asked Questions"
        title="Answers before you reach out."
        description="Common questions about services, projects, pricing, support and TISH Academy."
      />
      <FAQAccordion />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(faqSchema)}
      />
    </section>
  );
}
