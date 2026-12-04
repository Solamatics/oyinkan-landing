"use client";

import { useEffect, useSyncExternalStore } from "react";
import {
  getConsentState,
  getServerConsentState,
  subscribeConsent,
  trackRegistration,
} from "@/lib/tracking";

export function TrackRegistration() {
  const state = useSyncExternalStore(
    subscribeConsent,
    getConsentState,
    getServerConsentState
  );

  useEffect(() => {
    if (state !== "granted") return;
    try {
      if (sessionStorage.getItem("oyinkan_tracked")) return;
      sessionStorage.setItem("oyinkan_tracked", "1");
    } catch {
      /* fine: worst case the event fires twice */
    }
    trackRegistration();
  }, [state]);

  return null;
}