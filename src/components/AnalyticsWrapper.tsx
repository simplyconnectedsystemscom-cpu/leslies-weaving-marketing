"use client";

import { useEffect } from "react";

export default function AnalyticsWrapper() {
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === "GA4_CUSTOM_EVENT") {
        const { eventName, params } = event.data;
        if (typeof window !== "undefined" && typeof (window as any).gtag === "function") {
          (window as any).gtag("event", eventName, params);
        }
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  return null;
}
