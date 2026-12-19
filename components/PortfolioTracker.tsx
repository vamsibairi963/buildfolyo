"use client";

import { useEffect, useRef } from "react";
import posthog from "posthog-js";

export default function PortfolioTracker({ ownerId }: { ownerId: string }) {
  const lastOwner = useRef<string | null>(null);
  useEffect(() => {
    // When the component loads in the browser, send the event to PostHog
    if (ownerId && lastOwner.current !== ownerId && process.env.NEXT_PUBLIC_POSTHOG_KEY) {
      lastOwner.current = ownerId;
      posthog.capture("portfolio_viewed", { 
        owner_id: ownerId 
      });
    }
  }, [ownerId]);

  // This component renders absolutely nothing on the screen!
  return null; 
}