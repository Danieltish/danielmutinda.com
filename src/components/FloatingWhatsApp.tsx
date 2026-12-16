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
      title="WhatsApp TISH"
      className="fixed bottom-5 right-4 z-30 inline-flex h-14 w-14 items-center justify-center rounded-full border border-black/10 bg-[#25D366] text-black shadow-xl shadow-[#25D366]/30 transition-all duration-300 hover:scale-105 hover:bg-[#20bd5a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon className="h-7 w-7" />
      <span className="sr-only">WhatsApp TISH</span>
    </TrackedLink>
  );
}
