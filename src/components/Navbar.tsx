"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import ContactActions from "@/components/ContactActions";
import { navLinks, siteConfig } from "@/data/site";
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

  const handleCall = () => {
    trackEvent("phone_call_click", { location: "navbar" });
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-[#262626] bg-[#050505]/90 backdrop-blur-xl">
        <nav
          aria-label="Main navigation"
          className="container mx-auto flex h-16 max-w-6xl items-center justify-between px-6"
        >
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2"
            aria-label="TISH home"
          >
            <span className="text-gold-metallic inline-block text-lg font-extrabold tracking-[-0.04em]">
              TISH.
            </span>
          </Link>

          <div className="hidden items-center gap-5 lg:flex xl:gap-7">
            {navLinks.map((link) => {
              const active = isLinkActive(link);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative text-sm transition-colors ${
                    active
                      ? "font-semibold text-white after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:bg-[#FFB800]"
                      : "font-medium text-[#A3A3A3] hover:text-zinc-100"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${siteConfig.phoneHref}`}
              onClick={handleCall}
              aria-label={`Call TISH at ${siteConfig.phoneDisplay}`}
              className="btn-gold-secondary inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#262626] bg-[#0D0D0D] px-2.5 text-[11px] font-bold text-white transition-colors hover:border-gold-500/50 hover:bg-gold-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:px-3 sm:text-xs"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-gold-400" aria-hidden="true" />
              <span className="whitespace-nowrap">{siteConfig.phoneDisplay}</span>
            </a>
            <Link
              href="/?intent=start-project#contact"
              onClick={handleStartProject}
 className="hidden h-10 items-center rounded-lg bg-gold-metallic px-4 text-sm font-bold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black lg:inline-flex"
            >
              Start a Project
            </Link>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#262626] bg-[#0D0D0D] text-[#FAFAFA] transition-colors hover:border-[#FFB800]/60 hover:bg-[#111111] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB800] lg:hidden"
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
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-[#262626] bg-black px-6 py-7 text-zinc-100 lg:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              aria-current={pathname === "/" ? "page" : undefined}
              className={`flex items-center justify-between border-b border-[#1c1c1c] py-4 text-xl font-bold tracking-tight transition-colors ${
                pathname === "/" ? "text-gold-400" : "text-white hover:text-gold-400"
              }`}
            >
              Home
            </Link>
            {navLinks.map((link) => {
              const active = isLinkActive(link);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between border-b border-[#1c1c1c] py-4 text-xl font-bold tracking-tight transition-colors ${
                    active ? "text-gold-400" : "text-white hover:text-gold-400"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <div className="mt-6">
              <ContactActions
                variant="panel"
                location="mobile_nav"
                onAction={() => setIsOpen(false)}
              />
            </div>

            <div className="mt-4 flex flex-col gap-3">
              <Link
                href="/?intent=start-project#contact"
                onClick={() => {
                  handleStartProject();
                  setIsOpen(false);
                }}
 className="inline-flex h-12 items-center justify-center rounded-xl bg-gold-metallic px-6 text-sm font-bold text-white"
              >
                Start a Project
              </Link>
              <Link
                href="/?intent=book-consultation#contact"
                onClick={() => setIsOpen(false)}
                className="btn-gold-secondary inline-flex h-12 items-center justify-center rounded-xl border border-[#262626] px-6 text-sm font-bold text-white"
              >
                Book a Free Consultation
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
