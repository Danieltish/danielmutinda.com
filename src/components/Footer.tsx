import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import ContactActions from "@/components/ContactActions";
import { academyRegistrationUrl, siteConfig, whatsappUrl } from "@/data/site";

const socialLinks = [
  {
    name: "GitHub",
    url: siteConfig.socials.github,
    path: (
      <>
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </>
    ),
  },
  {
    name: "LinkedIn",
    url: siteConfig.socials.linkedin,
    path: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
  {
    name: "Facebook",
    url: siteConfig.socials.facebook,
    path: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  },
  {
    name: "Instagram",
    url: siteConfig.socials.instagram,
    path: (
      <>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </>
    ),
  },
  {
    name: "TikTok",
    url: siteConfig.socials.tiktok,
    path: <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />,
  },
];

const primaryServices = [
  { name: "Website & Web App Development", href: "/services/website-web-application-development" },
  { name: "Mobile App Development", href: "/services/mobile-app-development" },
  { name: "AI & Business Automation", href: "/services/ai-business-automation" },
  { name: "UI/UX & Product Design", href: "/services/ui-ux-product-design" },
  { name: "Hosting & Technical Support", href: "/services/maintenance-troubleshooting-technical-support" },
  { name: "TISH Academy Training", href: "/services/programming-ai-digital-skills-training" },
];

const quickLinks = [
  { name: "All Services", href: "/services" },
  { name: "Projects & Case Studies", href: "/projects" },
  { name: "TISH Academy", href: "/academy" },
  { name: "Insights & Blog", href: "/blog" },
  { name: "About TISH", href: "/#about" },
  { name: "FAQ", href: "/#faq" },
  { name: "Privacy Notice", href: "/privacy" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-0 w-full border-t border-white/10 bg-black pb-10 pt-14 text-zinc-100">
      <div className="container mx-auto max-w-6xl px-6">
        <div className="grid gap-10 border-b border-white/10 pb-10 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-baseline text-2xl font-extrabold tracking-[-0.04em] text-white">
              TISH<span className="text-blue-500">.</span>
            </Link>
            <p className="mt-1 text-sm font-medium text-zinc-400">
              Daniel Mutinda · Software Engineer, Product Builder &amp; Technology Consultant
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-500">
              Building reliable websites, apps, automation and infrastructure — and training the next
              generation of digital talent through TISH Academy.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link
                href="/?intent=start-project#contact"
                className="inline-flex h-10 items-center rounded-lg bg-blue-600 px-4 text-xs font-bold text-white transition-colors hover:bg-blue-500"
              >
                Start a Project
              </Link>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/15 px-4 text-xs font-bold text-white transition-colors hover:border-[#25D366]/50 hover:bg-[#25D366]/10"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-400">Services</h3>
            <ul className="mt-4 space-y-2.5">
              {primaryServices.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-sm text-zinc-400 transition-colors hover:text-blue-400"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-400">Explore</h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-400 transition-colors hover:text-blue-400"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={academyRegistrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-zinc-400 transition-colors hover:text-blue-400"
                >
                  TISH Academy Registration
                </a>
              </li>
              <li>
                <a
                  href="/tish-company-profile.pdf"
                  download
                  className="text-sm text-zinc-400 transition-colors hover:text-blue-400"
                >
                  Company Profile (PDF)
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-400">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-400">
              <li>
                <a href={`mailto:${siteConfig.email}`} className="flex items-start gap-2.5 transition-colors hover:text-blue-400">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                  <span className="break-all">{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Call, text (SMS) or WhatsApp
                    </span>
                    <ContactActions location="footer" className="mt-2" />
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                <span>{siteConfig.location} · Remote worldwide</span>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/40 hover:text-white"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {link.path}
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>© {currentYear} TISH · Daniel Mutinda. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/privacy" className="transition-colors hover:text-zinc-300">
              Privacy Notice
            </Link>
            <Link href="/#contact" className="transition-colors hover:text-zinc-300">
              Book a Consultation
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
