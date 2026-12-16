"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { trackEvent } from "@/lib/analytics";

type TrackedLinkProps = ComponentProps<typeof Link> & {
  event?: string;
  eventParams?: Record<string, string | number | boolean | undefined>;
};

export default function TrackedLink({
  event,
  eventParams,
  onClick,
  href,
  ...props
}: TrackedLinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (event) trackEvent(event, eventParams);
    onClick?.(e);
  };

  const hrefString = typeof href === "string" ? href : href.toString();
  const isExternal =
    hrefString.startsWith("http") ||
    hrefString.startsWith("mailto:") ||
    hrefString.startsWith("tel:");
  const isPlainAnchor = hrefString.startsWith("/api/");

  if (isExternal || isPlainAnchor) {
    return (
      <a
        href={hrefString}
        target={hrefString.startsWith("http") ? "_blank" : undefined}
        rel={hrefString.startsWith("http") ? "noopener noreferrer" : undefined}
        onClick={handleClick}
        {...(props as ComponentProps<"a">)}
      />
    );
  }

  return <Link href={href} onClick={handleClick} {...props} />;
}
