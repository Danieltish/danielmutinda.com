import TrackedLink from "@/components/TrackedLink";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { whatsappUrl } from "@/data/site";

export default function FloatingWhatsApp() {
  return (
    <TrackedLink
      href={whatsappUrl("Hi TISH, I'd like to discuss a project.")}
      event="whatsapp_click"
      eventParams={{ location: "floating_button" }}
      aria-label="Chat with TISH on WhatsApp"
      className="fixed bottom-5 right-4 z-30 hidden h-12 items-center gap-2 rounded-full border border-black/10 bg-[#25D366] px-4 text-sm font-extrabold text-black shadow-xl shadow-[#25D366]/25 transition-all duration-300 hover:scale-105 hover:bg-[#20bd5a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:bottom-6 sm:right-6 sm:px-5 md:inline-flex"
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span>WhatsApp</span>
    </TrackedLink>
  );
}
