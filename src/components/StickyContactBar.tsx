import { Phone, MessageSquare } from "lucide-react";
import TrackedLink from "@/components/TrackedLink";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { siteConfig, whatsappUrl } from "@/data/site";

const callHref = `tel:${siteConfig.phoneHref}`;
const smsHref = `sms:${siteConfig.phoneHref}`;
const whatsappHref = whatsappUrl("Hi TISH, I'd like to discuss a project.");

export default function StickyContactBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-black/95 px-3 pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-12px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl md:hidden"
      aria-label="Quick contact with TISH"
    >
      <div className="mx-auto max-w-lg">
        <div className="mb-2 flex items-center justify-center gap-2 text-xs">
          <TrackedLink
            href={callHref}
            event="phone_call_click"
            eventParams={{ location: "sticky_mobile_bar_number" }}
            className="inline-flex items-center gap-1.5 font-bold text-white transition-colors hover:text-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
            aria-label={`Call TISH at ${siteConfig.phoneDisplay}`}
          >
            <Phone className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
            {siteConfig.phoneDisplay}
          </TrackedLink>
          <span aria-hidden="true" className="text-zinc-600">·</span>
          <TrackedLink
            href={smsHref}
            event="sms_click"
            eventParams={{ location: "sticky_mobile_bar_number" }}
            className="font-semibold text-zinc-300 underline decoration-zinc-600 underline-offset-2 transition-colors hover:text-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
            aria-label={`Text TISH by SMS at ${siteConfig.phoneDisplay}`}
          >
            Text (SMS)
          </TrackedLink>
        </div>

        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-1.5 sm:gap-2">
          <TrackedLink
            href={callHref}
            event="phone_call_click"
            eventParams={{ location: "sticky_mobile_bar" }}
            aria-label={`Call TISH at ${siteConfig.phoneDisplay}`}
            className="inline-flex h-12 touch-manipulation select-none items-center justify-center gap-1 whitespace-nowrap rounded-xl bg-blue-600 px-1.5 text-[11px] font-extrabold text-white shadow-lg shadow-blue-500/25 transition-all duration-200 hover:bg-blue-500 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:gap-2 sm:px-3 sm:text-sm"
          >
            <Phone className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
            Call Me
          </TrackedLink>

          <TrackedLink
            href={smsHref}
            event="sms_click"
            eventParams={{ location: "sticky_mobile_bar" }}
            aria-label={`Text TISH by SMS at ${siteConfig.phoneDisplay}`}
            className="inline-flex h-12 w-10 touch-manipulation select-none items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] sm:w-12 text-white transition-all duration-200 hover:border-blue-500/50 hover:bg-blue-500/10 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <MessageSquare className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            <span className="sr-only">Text (SMS)</span>
          </TrackedLink>

          <TrackedLink
            href={whatsappHref}
            event="whatsapp_click"
            eventParams={{ location: "sticky_mobile_bar" }}
            aria-label="Chat with TISH on WhatsApp"
            className="inline-flex h-12 touch-manipulation select-none items-center justify-center gap-1 whitespace-nowrap rounded-xl bg-[#25D366] px-1.5 text-[11px] font-extrabold text-black shadow-lg shadow-[#25D366]/25 transition-all duration-200 hover:bg-[#20bd5a] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:gap-2 sm:px-3 sm:text-sm"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
            WhatsApp Me
          </TrackedLink>
        </div>
      </div>
    </div>
  );
}
