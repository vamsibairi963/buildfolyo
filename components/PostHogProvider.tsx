"use client";

import posthog from "posthog-js";
import { PostHogProvider } from "posthog-js/react";

if (typeof window !== "undefined") {
  const phKey = process.env.NEXT_PUBLIC_POSTHOG_KEY?.replace(/['"]/g, '').trim();
  const phHost = (process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com").replace(/['"]/g, '').trim();
  
  if (phKey) {
    posthog.init(phKey, {
      api_host: phHost,
      // 👇 This stops the dashboard spam!
      capture_pageview: false,
      autocapture: false,      // 👇 NEW: This stops it from tracking every click and typing event!
    });
  }
}

export function CSPostHogProvider({ children }: { children: React.ReactNode }) {
  return (
    <PostHogProvider client={posthog}>
      {children}
    </PostHogProvider>
  );
}