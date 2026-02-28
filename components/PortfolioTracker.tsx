"use client";

import { useEffect } from "react";
import posthog from "posthog-js";

export default function PortfolioTracker({ ownerId }: { ownerId: string }) {
  useEffect(() => {
    // When the component loads in the browser, send the event to PostHog
    if (ownerId) {
      posthog.capture("portfolio_viewed", { 
        owner_id: ownerId 
      });
    }
  }, [ownerId]);

  // This component renders absolutely nothing on the screen!
  return null; 
}