import { siteConfig } from "@/data/site";

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}

export function jsonLd(data: unknown) {
  return {
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.legalName,
    alternateName: siteConfig.name,
    url: siteConfig.url,
    image: absoluteUrl("/profile.jpg"),
    jobTitle: [
      "Full-Stack Software Engineer",
      "Product Builder",
      "Technology Consultant",
      "Educator",
    ],
    description: siteConfig.description,
    email: siteConfig.email,
    telephone: siteConfig.phoneHref,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nairobi",
      addressCountry: "KE",
    },
    knowsAbout: [
      "Web Development",
      "Mobile App Development",
      "AI and Business Automation",
      "UI/UX and Product Design",
      "Telecommunications and VoIP",
      "Cloud Infrastructure and Hosting",
      "Software Architecture",
      "Technology Consulting",
      "Programming Training",
    ],
    sameAs: Object.values(siteConfig.socials),
  };
}

export function professionalServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "TISH — Daniel Mutinda",
    url: siteConfig.url,
    image: absoluteUrl("/profile.jpg"),
    description: siteConfig.description,
    founder: {
      "@type": "Person",
      name: siteConfig.legalName,
    },
    email: siteConfig.email,
    telephone: siteConfig.phoneHref,
    areaServed: ["Kenya", "Worldwide"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nairobi",
      addressCountry: "KE",
    },
    priceRange: "$$",
    sameAs: Object.values(siteConfig.socials),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "TISH",
    url: siteConfig.url,
    description: siteConfig.description,
    publisher: {
      "@type": "Person",
      name: siteConfig.legalName,
    },
  };
}
