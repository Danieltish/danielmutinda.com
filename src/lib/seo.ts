import { siteConfig } from "@/data/site";

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}

export function jsonLd(data: unknown) {
  return {
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  };
}

export const defaultOgImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Daniel Mutinda (TISH) — BuildByMutinda | Software Engineer & Technology Consultant",
};

export const defaultOgImages = [defaultOgImage];

export function personId() {
  return `${siteConfig.url}/#person`;
}

export function organizationId() {
  return `${siteConfig.url}/#organization`;
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId(),
    name: siteConfig.legalName,
    alternateName: siteConfig.alternateNames,
    url: siteConfig.url,
    mainEntityOfPage: `${siteConfig.url}/about`,
    image: absoluteUrl("/profile.jpg"),
    jobTitle: [
      "Full-Stack Software Engineer",
      "Product Builder",
      "Technology Consultant",
      "Founder of BuildByMutinda",
      "Founder & Lead Instructor at TISH Academy",
    ],
    description: siteConfig.description,
    email: siteConfig.email,
    telephone: siteConfig.phoneHref,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nairobi",
      addressRegion: "Nairobi",
      addressCountry: "KE",
    },
    worksFor: {
      "@type": "Organization",
      "@id": organizationId(),
      name: "BuildByMutinda",
      alternateName: "TISH",
    },
    knowsAbout: [
      "Web Development",
      "Web Application Development",
      "Mobile App Development",
      "AI and Business Automation",
      "UI/UX and Product Design",
      "Startup MVP Development",
      "Telecommunications and VoIP",
      "Cloud Infrastructure and Hosting",
      "Software Architecture",
      "Technology Consulting",
      "Programming Training",
      "Digital Skills Training",
    ],
    sameAs: Object.values(siteConfig.socials),
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId(),
    name: "BuildByMutinda",
    alternateName: ["TISH", "TISH — Daniel Mutinda", "Daniel Mutinda (TISH)"],
    legalName: "BuildByMutinda",
    url: siteConfig.url,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/icon-512.png"),
      width: 512,
      height: 512,
    },
    image: absoluteUrl("/og-image.png"),
    description: siteConfig.description,
    founder: {
      "@type": "Person",
      "@id": personId(),
      name: siteConfig.legalName,
      alternateName: "TISH",
    },
    email: siteConfig.email,
    telephone: siteConfig.phoneHref,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nairobi",
      addressCountry: "KE",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: siteConfig.phoneHref,
      email: siteConfig.email,
      areaServed: ["KE", "Africa", "Worldwide"],
      availableLanguage: ["English"],
    },
    brand: {
      "@type": "Brand",
      name: "TISH",
      alternateName: "BuildByMutinda",
    },
    owns: {
      "@type": "EducationalOrganization",
      name: "TISH Academy",
      url: absoluteUrl("/academy"),
    },
    sameAs: Object.values(siteConfig.socials),
  };
}

export function professionalServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteConfig.url}/#professional-service`,
    name: "TISH — Daniel Mutinda | BuildByMutinda",
    alternateName: ["BuildByMutinda", "TISH Technology Services"],
    url: siteConfig.url,
    image: absoluteUrl("/og-image.png"),
    logo: absoluteUrl("/icon-512.png"),
    description: siteConfig.description,
    founder: {
      "@type": "Person",
      "@id": personId(),
      name: siteConfig.legalName,
      alternateName: "TISH",
    },
    parentOrganization: {
      "@type": "Organization",
      "@id": organizationId(),
      name: "BuildByMutinda",
    },
    email: siteConfig.email,
    telephone: siteConfig.phoneHref,
    areaServed: ["Nairobi", "Kenya", "East Africa", "Africa", "Worldwide"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nairobi",
      addressRegion: "Nairobi",
      addressCountry: "KE",
    },
    priceRange: "$$",
    knowsAbout: [
      "Website Development",
      "Web Application Development",
      "Mobile App Development",
      "AI Business Automation",
      "UI/UX Design",
      "Cloud Hosting and Technical Support",
      "Technology Consulting",
      "Programming Training",
    ],
    sameAs: Object.values(siteConfig.socials),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: "BuildByMutinda — TISH",
    alternateName: ["TISH", "Daniel Mutinda (TISH)"],
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: "en",
    publisher: {
      "@type": "Organization",
      "@id": organizationId(),
      name: "BuildByMutinda",
    },
  };
}
