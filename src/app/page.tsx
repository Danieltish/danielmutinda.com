import HeroSection from "@/components/HeroSection";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import ProjectsSection from "@/components/ProjectsSection";
import ServicesSection from "@/components/ServicesSection";
import IndustriesSection from "@/components/IndustriesSection";
import WhyTishSection from "@/components/WhyTishSection";
import ProcessSection from "@/components/ProcessSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import AboutSection from "@/components/AboutSection";
import AcademySection from "@/components/AcademySection";
import BlogSection from "@/components/BlogSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { jsonLd, personJsonLd, professionalServiceJsonLd, websiteJsonLd } from "@/lib/seo";

export default function Home() {
  return (
    <div className="flex w-full flex-col">
      <HeroSection />
      <CapabilitiesSection />
      <ProjectsSection />
      <ServicesSection />
      <IndustriesSection />
      <WhyTishSection />
      <ProcessSection />
      <TestimonialsSection />
      <AboutSection />
      <AcademySection />
      <BlogSection />
      <FAQSection />
      <ContactSection />
      <Footer />

      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(personJsonLd())} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(professionalServiceJsonLd())} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(websiteJsonLd())} />
    </div>
  );
}
