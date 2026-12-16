"use client";

import { useState } from "react";
import { Share2, Link2 } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { trackEvent } from "@/lib/analytics";

export default function ShareButtons({
  title,
  url,
  compact = false,
}: {
  title: string;
  url: string;
  compact?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const links = [
    {
      name: "WhatsApp",
      href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
      icon: <WhatsAppIcon className="h-4 w-4" />,
    },
    {
      name: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      icon: <span className="text-xs font-black">in</span>,
    },
    {
      name: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      icon: <span className="text-xs font-black">f</span>,
    },
    {
      name: "X",
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      icon: <span className="text-xs font-black">X</span>,
    },
  ];

  async function nativeShare() {
    trackEvent("share_click", { method: "native", title });
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        return;
      }
    }
    await copyLink();
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      trackEvent("share_click", { method: "copy_link", title });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className={`flex flex-wrap items-center gap-2 ${compact ? "" : "mt-6"}`}>
      {links.map((link) => (
        <a
          key={link.name}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("share_click", { method: link.name, title })}
          aria-label={`Share on ${link.name}`}
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#262626] bg-[#111111] px-3 text-xs font-bold text-[#FAFAFA] transition-colors hover:border-[#FFB800]/60 hover:text-[#FFD54A]"
        >
          {link.icon}
          {link.name}
        </a>
      ))}
      <button
        type="button"
        onClick={nativeShare}
        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#FFB800]/45 bg-[#0D0D0D] px-3 text-xs font-bold text-[#FFD54A] transition-colors hover:border-[#FFB800] hover:bg-[#111111]"
      >
        <Share2 className="h-4 w-4" aria-hidden="true" />
        Share
      </button>
      <button
        type="button"
        onClick={copyLink}
        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#262626] bg-[#111111] px-3 text-xs font-bold text-[#FAFAFA] transition-colors hover:border-[#FFB800]/60 hover:text-[#FFD54A]"
      >
        <Link2 className="h-4 w-4" aria-hidden="true" />
        {copied ? "Copied" : "Copy link"}
      </button>
    </div>
  );
}
