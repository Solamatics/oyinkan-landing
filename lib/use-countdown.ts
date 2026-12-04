"use client";

import { useSyncExternalStore } from "react";

export interface Countdown {
  ready: boolean;
  expired: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/**
 * One shared 1-second clock for every countdown on the page
 * (announcement bar, hero, final CTA), instead of one interval each.
 * The snapshot is 0 until the client subscribes, which matches the
 * server render, so there is no hydration mismatch.
 */
let snapshot = 0;
const listeners = new Set<() => void>();
let intervalId: ReturnType<typeof setInterval> | null = null;

function subscribe(listener: () => void) {
  listeners.add(listener);

  if (listeners.size === 1) {
    snapshot = Date.now();
    intervalId = setInterval(() => {
      snapshot = Date.now();
      listeners.forEach((l) => l());
    }, 1000);
  }

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && intervalId) {
      clearInterval(intervalId);
      intervalId = null;
      snapshot = 0;
    }
  };
}

const getSnapshot = () => snapshot;
const getServerSnapshot = () => 0;

export function useCountdown(targetMs: number): Countdown {
  const now = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (now === 0) {
    return { ready: false, expired: false, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const diff = Math.max(0, targetMs - now);
  const totalSeconds = Math.floor(diff / 1000);

  return {
    ready: true,
    expired: diff === 0,
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}