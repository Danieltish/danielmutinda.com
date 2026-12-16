import { Phone, MessageSquare } from "lucide-react";
import TrackedLink from "@/components/TrackedLink";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { siteConfig, whatsappUrl } from "@/data/site";

const callHref = `tel:${siteConfig.phoneHref}`;
const smsHref = `sms:${siteConfig.phoneHref}`;
const whatsappHref = whatsappUrl("Hi TISH, I'd like to discuss a project.");

interface ContactActionsProps {
  location: string;
  variant?: "inline" | "panel";
  className?: string;
  onAction?: () => void;
}

export default function ContactActions({
  location,
  variant = "inline",
  className = "",
  onAction,
}: ContactActionsProps) {
  if (variant === "panel") {
    return (
      <div
        className={`rounded-2xl border border-[#25D366]/25 bg-[#25D366]/[0.06] p-5 ${className}`}
      >
        <p className="text-xs font-bold uppercase tracking-wider text-[#A3A3A3]">
          Call, Text (SMS) or WhatsApp
        </p>
        <TrackedLink
          href={callHref}
          event="phone_call_click"
          eventParams={{ location }}
          onClick={onAction}
          className="mt-2 inline-flex items-center gap-2 text-2xl font-extrabold tracking-tight text-white transition-colors hover:text-gold-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded"
        >
          <Phone className="h-5 w-5 text-gold-400" aria-hidden="true" />
          {siteConfig.phoneDisplay}
        </TrackedLink>
        <p className="mt-1 text-xs text-[#A3A3A3]">
          Talk to TISH directly about your project or training.
        </p>
        <div className="mt-4 grid grid-cols-3 gap-2">
          <TrackedLink
            href={callHref}
            event="phone_call_click"
            eventParams={{ location }}
            onClick={onAction}
 className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-gold-metallic px-2 text-xs font-bold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            aria-label={`Call TISH at ${siteConfig.phoneDisplay}`}
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            Call
          </TrackedLink>
          <TrackedLink
            href={smsHref}
            event="sms_click"
            eventParams={{ location }}
            onClick={onAction}
            className="btn-gold-secondary inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-[#262626] bg-[#0D0D0D] px-2 text-xs font-bold text-white transition-colors hover:border-gold-500/50 hover:bg-[#181818] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            aria-label={`Text TISH by SMS at ${siteConfig.phoneDisplay}`}
          >
            <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
            SMS
          </TrackedLink>
          <TrackedLink
            href={whatsappHref}
            event="whatsapp_click"
            eventParams={{ location }}
            onClick={onAction}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#25D366] px-2 text-xs font-bold text-black transition-colors hover:bg-[#20bd5a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            aria-label="Chat with TISH on WhatsApp"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            WhatsApp
          </TrackedLink>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <TrackedLink
        href={callHref}
        event="phone_call_click"
        eventParams={{ location }}
        onClick={onAction}
        className="btn-gold-secondary inline-flex h-9 items-center gap-1.5 rounded-full border border-[#262626] bg-[#151515] px-3 text-xs font-bold text-white transition-colors hover:border-gold-500/50 hover:bg-gold-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        aria-label={`Call TISH at ${siteConfig.phoneDisplay}`}
      >
        <Phone className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
        {siteConfig.phoneDisplay}
      </TrackedLink>
      <TrackedLink
        href={smsHref}
        event="sms_click"
        eventParams={{ location }}
        onClick={onAction}
        className="btn-gold-secondary inline-flex h-9 items-center gap-1.5 rounded-full border border-[#262626] bg-[#151515] px-3 text-xs font-bold text-white transition-colors hover:border-gold-500/50 hover:bg-gold-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        aria-label={`Text TISH by SMS at ${siteConfig.phoneDisplay}`}
      >
        <MessageSquare className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
        Text (SMS)
      </TrackedLink>
      <TrackedLink
        href={whatsappHref}
        event="whatsapp_click"
        eventParams={{ location }}
        onClick={onAction}
        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#25D366]/30 bg-[#25D366]/10 px-3 text-xs font-bold text-[#25D366] transition-colors hover:border-[#25D366]/60 hover:bg-[#25D366]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        aria-label="Chat with TISH on WhatsApp"
      >
        <WhatsAppIcon className="h-3.5 w-3.5" />
        WhatsApp
      </TrackedLink>
    </div>
  );
}
