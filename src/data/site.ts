const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.buildbymutinda.co.ke";
const normalizedSiteUrl = configuredSiteUrl
  .replace(/^https?:\/\/buildbymutinda\.co\.ke/i, "https://www.buildbymutinda.co.ke")
  .replace(/\/$/, "");

export const siteConfig = {
  name: "TISH",
  legalName: "Daniel Mutinda",
  brands: ["TISH", "BuildByMutinda", "TISH Academy"],
  alternateNames: ["TISH", "BuildByMutinda", "Daniel Mutinda (TISH)"],
  role: "Software Engineer, Product Builder & Technology Consultant",
  url: normalizedSiteUrl,
  email: "danieltmutinda@gmail.com",
  phoneDisplay: "+254 717 376 964",
  phoneHref: "+254717376964",
  whatsappNumber: "254717376964",
  location: "Nairobi, Kenya",
  availability: "Available for projects, consulting and training",
  title: "Daniel Mutinda (TISH) — BuildByMutinda | Software Engineer & Technology Consultant",
  description:
    "Daniel Mutinda — known as TISH — is a full-stack software engineer, product builder, technology consultant and founder of BuildByMutinda and TISH Academy. Based in Nairobi, Kenya, working with startups, SMEs and organizations in Kenya, Africa and internationally to build reliable websites, mobile apps, AI automation, design, cloud systems and practical tech training.",
  socials: {
    github: "https://github.com/Danieltish",
    linkedin: "https://linkedin.com/in/daniel-titus-684186401",
    facebook: "https://web.facebook.com/buildbymutinda",
    instagram: "https://www.instagram.com/danielmutindadev/",
    tiktok: "https://www.tiktok.com/@danielmutinda288",
  },
};

export const academyRegistrationUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSfQuHqOsoVHmqfBOs0u2I1hk2ERQKmLAtSBUtYGqLoGSk2bxg/viewform?usp=sharing&ouid=102786945764318277170";

export const whatsappBaseUrl = `https://wa.me/${siteConfig.whatsappNumber}`;

export function whatsappUrl(message = "Hi TISH, I'd like to discuss a technology project.") {
  return `${whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function mailtoUrl(subject: string, body = "") {
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}${
    body ? `&body=${encodeURIComponent(body)}` : ""
  }`;
}

export const principalCapabilities = [
  "Web & Web Applications",
  "Android, iOS & Cross-Platform Apps",
  "AI & Business Automation",
  "UI/UX & Product Design",
  "Cloud, Hosting & Support",
  "Consulting & Training",
];

export const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "FastAPI",
  "Go",
  "Flutter",
  "Tailwind CSS",
  "Supabase",
  "PostgreSQL",
  "Docker",
  "WebRTC",
  "FreePBX",
  "DigitalOcean",
  "Vercel",
  "WordPress",
];

export const industries = [
  {
    name: "Telecommunications & VoIP",
    description: "Call termination platforms, voice infrastructure, communication tools and WebRTC integration.",
  },
  {
    name: "Agriculture & Agritech",
    description: "Farm management platforms, cost tracking, production records and digital tools for producers.",
  },
  {
    name: "Startups & SaaS",
    description: "MVPs, product architecture, subscription platforms and scalable software foundations.",
  },
  {
    name: "SMEs & Local Businesses",
    description: "Websites, business systems, e-commerce, automation and practical technology support.",
  },
  {
    name: "Professional Services",
    description: "Web presence, enquiry management, networking, security and service-based businesses.",
  },
  {
    name: "Education & Training",
    description: "TISH Academy programs, team upskilling, mentorship and digital skills development.",
  },
  {
    name: "Community & Marketplaces",
    description: "Service discovery platforms, community hubs and digital marketplaces.",
  },
  {
    name: "Non-Profits & Organizations",
    description: "Digital transformation, internal systems, hosting, maintenance and technical support.",
  },
];

export const whyTish = [
  {
    title: "Engineering meets business",
    description:
      "I combine software engineering with finance and business understanding, so the technology I build serves real commercial goals.",
  },
  {
    title: "End-to-end ownership",
    description:
      "From discovery and design to architecture, development, deployment and support, I take products from idea to production.",
  },
  {
    title: "Direct, founder-level communication",
    description:
      "You work directly with me — no layers of account managers, vague estimates or hand-offs that lose the vision.",
  },
  {
    title: "Built for scale and reliability",
    description:
      "I design maintainable systems with clean data boundaries, secure integrations and infrastructure that can grow with you.",
  },
  {
    title: "Practical, thoughtful design",
    description:
      "Interfaces are clean, fast and intuitive. The goal is clarity for users and measurable value for the business.",
  },
  {
    title: "Long-term partnership",
    description:
      "Beyond launch, I provide hosting guidance, troubleshooting, maintenance and ongoing improvement for the products I build.",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Discovery & Consultation",
    description:
      "We discuss your goals, users, current tools, constraints and what success looks like. The first consultation is free.",
  },
  {
    step: "02",
    title: "Scope & Proposal",
    description:
      "I define the project scope, features, deliverables, timeline and investment so you have a clear plan before work begins.",
  },
  {
    step: "03",
    title: "Design & Architecture",
    description:
      "We shape the user experience, interface direction, data model and technical architecture around your requirements.",
  },
  {
    step: "04",
    title: "Build & Iterate",
    description:
      "I develop the product in focused milestones, keeping you updated and gathering feedback as the platform takes shape.",
  },
  {
    step: "05",
    title: "Test & Launch",
    description:
      "I test across devices and browsers, configure deployment, domains and hosting, and launch the product with you.",
  },
  {
    step: "06",
    title: "Support & Growth",
    description:
      "After launch, I stay available for maintenance, training, troubleshooting and improvements as your needs evolve.",
  },
];

export const testimonials: {
  quote: string;
  name: string;
  role: string;
}[] = [];

export const leadIntents = [
  { value: "start-project", label: "Start a Project" },
  { value: "request-quote", label: "Request a Quote" },
  { value: "book-consultation", label: "Book a Free Consultation" },
  { value: "academy-inquiry", label: "TISH Academy Inquiry" },
  { value: "general-inquiry", label: "General Inquiry" },
];

export const budgetOptions = [
  "Under KES 50,000",
  "KES 50,000 – 150,000",
  "KES 150,000 – 500,000",
  "KES 500,000+",
  "Not sure yet",
];

export const timelineOptions = [
  "As soon as possible",
  "1 – 3 months",
  "3 – 6 months",
  "Flexible / ongoing",
];

export const faqs = [
  {
    question: "What does TISH do?",
    answer:
      "TISH is the personal brand of Daniel Mutinda, a software engineer, product builder, technology consultant and educator. I build websites, web and mobile applications, AI automation, design digital products, manage hosting and infrastructure, and train individuals and teams through TISH Academy.",
  },
  {
    question: "What services do you offer?",
    answer:
      "I offer website and web application development, Android/iOS and cross-platform mobile apps, AI and business automation, UI/UX and product design, startup MVP development, APIs and integrations, backend and database architecture, telecom and VoIP systems, cloud infrastructure and hosting, maintenance and technical support, technology consulting, e-commerce, business systems, training and mentorship.",
  },
  {
    question: "How do I start a project with TISH?",
    answer:
      "Use the project inquiry form on this website, message me on WhatsApp, or choose Start a Project. We begin with a free consultation to understand your goals, then I prepare a clear scope and proposal before any development starts.",
  },
  {
    question: "Do you work with clients outside Kenya?",
    answer:
      "Yes. I am based in Nairobi, Kenya and work remotely with startups, SMEs and organizations in Kenya and internationally. Communication can happen over WhatsApp, email and video calls.",
  },
  {
    question: "How is pricing structured?",
    answer:
      "Every project is quoted based on scope, complexity, timeline and ongoing support needs. After the initial consultation, you receive a transparent proposal outlining deliverables and costs. You can request a quote directly through the inquiry form.",
  },
  {
    question: "Do you provide support after launch?",
    answer:
      "Yes. I offer deployment, hosting, domain setup, maintenance, troubleshooting, security updates and ongoing technical support. Support can be arranged as a one-off engagement or an ongoing arrangement.",
  },
  {
    question: "What is TISH Academy?",
    answer:
      "TISH Academy is the training arm of TISH. It offers practical programming, AI and digital skills training for individuals, students, career changers, entrepreneurs and teams. Programs are hands-on and project-based.",
  },
  {
    question: "How do I register for TISH Academy?",
    answer:
      "Use the Register for TISH Academy button on the Academy page to open the official Google registration form and share your experience level and learning goals. For general questions before registering, you can use the inquiry form.",
  },
  {
    question: "Can you build mobile apps?",
    answer:
      "Yes. I build Android, iOS and cross-platform mobile applications using Flutter and modern app development workflows, including backend APIs and integrations where needed.",
  },
  {
    question: "How is my information handled?",
    answer:
      "Information you submit through inquiry and newsletter forms is used only to respond to your request and manage your inquiry. Consent is required before submission. You can request correction or deletion at any time via the contact details on this website.",
  },
];

export const navLinks = [
  { label: "Services", href: "/services", match: "/services" },
  { label: "Projects", href: "/projects", match: "/projects" },
  { label: "Academy", href: "/academy", match: "/academy" },
  { label: "About", href: "/about", match: "/about" },
  { label: "Blog", href: "/blog", match: "/blog" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];
