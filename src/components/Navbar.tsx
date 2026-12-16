"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { navLinks, whatsappUrl } from "@/data/site";
import { trackEvent } from "@/lib/analytics";

const anchorIds = ["about", "faq", "contact"];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (pathname !== "/") return;

    const handleScroll = () => {
      let current = "";
      for (const section of anchorIds) {
        const element = document.getElementById(section);
        if (element && element.getBoundingClientRect().top <= 120) {
          current = section;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const isLinkActive = (link: (typeof navLinks)[number]) => {
    if ("match" in link && link.match) {
      return pathname === link.match || pathname.startsWith(`${link.match}/`);
    }
    if (pathname === "/" && link.href.startsWith("/#")) {
      return activeSection === link.href.slice(2);
    }
    return false;
  };

  const handleStartProject = () => {
    trackEvent("cta_click", { cta: "start_a_project", location: "navbar" });
  };

  const handleWhatsApp = () => {
    trackEvent("whatsapp_click", { location: "mobile_nav" });
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/85 backdrop-blur-xl">
        <nav
          aria-label="Main navigation"
          className="container mx-auto flex h-16 max-w-6xl items-center justify-between px-6"
        >
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2 text-lg font-extrabold tracking-[-0.04em] text-white"
            aria-label="TISH home"
          >
            TISH<span className="text-blue-500">.</span>
          </Link>

          <div className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => {
              const active = isLinkActive(link);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative text-sm transition-colors ${
                    active
                      ? "font-semibold text-white after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:bg-blue-500"
                      : "font-medium text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/?intent=start-project#contact"
              onClick={handleStartProject}
              className="hidden h-10 items-center rounded-lg bg-blue-600 px-4 text-sm font-bold text-white transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black lg:inline-flex"
            >
              Start a Project
            </Link>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-zinc-100 transition-colors hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 lg:hidden"
              onClick={() => setIsOpen((open) => !open)}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </header>

      {isOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-white/10 bg-black px-6 py-7 text-zinc-100 lg:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {navLinks.map((link) => {
              const active = isLinkActive(link);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between border-b border-white/5 py-4 text-xl font-bold tracking-tight transition-colors ${
                    active ? "text-blue-400" : "text-white hover:text-blue-400"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <div className="mt-6 flex flex-col gap-3">
              <Link
                href="/?intent=start-project#contact"
                onClick={() => {
                  handleStartProject();
                  setIsOpen(false);
                }}
                className="inline-flex h-12 items-center justify-center rounded-xl bg-blue-600 px-6 text-sm font-bold text-white"
              >
                Start a Project
              </Link>
              <Link
                href="/?intent=book-consultation#contact"
                onClick={() => setIsOpen(false)}
                className="inline-flex h-12 items-center justify-center rounded-xl border border-white/15 px-6 text-sm font-bold text-white"
              >
                Book a Free Consultation
              </Link>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  handleWhatsApp();
                  setIsOpen(false);
                }}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#25D366]/30 bg-[#25D366]/10 px-6 text-sm font-bold text-[#25D366]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
