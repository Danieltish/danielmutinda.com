"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

export default function TrackPageView({
  event,
  params = {},
}: {
  event: string;
  params?: Record<string, string>;
}) {
  useEffect(() => {
    trackEvent(event, params);
  }, [event, params]);

  return null;
}
