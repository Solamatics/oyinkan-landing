"use client";

import { useEffect, useSyncExternalStore } from "react";
import {
  getConsentState,
  getServerConsentState,
  loadPixels,
  setConsent,
  subscribeConsent,
  trackingConfigured,
} from "@/lib/tracking";

export function ConsentBanner() {
  const state = useSyncExternalStore(
    subscribeConsent,
    getConsentState,
    getServerConsentState
  );

  useEffect(() => {
    if (state === "granted") loadPixels();
  }, [state]);

  if (!trackingConfigured() || state !== "none") return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed inset-x-4 bottom-24 z-[60] rounded-2xl bg-white p-5 shadow-[0_20px_60px_-15px_rgba(23,61,43,0.5)] ring-1 ring-forest/10 md:right-auto md:bottom-6 md:left-6 md:max-w-sm"
    >
      <p className="text-sm leading-relaxed text-forest/85">
        We use Meta and TikTok cookies to measure how our ads perform. They only
        record that someone registered. They never receive your name, number or
        any health information.
      </p>
      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={() => setConsent("granted")}
          className="min-h-11 flex-1 rounded-full bg-forest px-4 text-sm font-semibold text-ivory hover:bg-leaf"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => setConsent("denied")}
          className="min-h-11 flex-1 rounded-full border border-forest/30 px-4 text-sm font-semibold text-forest hover:bg-forest/5"
        >
          Decline
        </button>
      </div>
    </div>
  );
}