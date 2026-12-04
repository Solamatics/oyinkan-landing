"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { siteConfig } from "@/config/site";
import { deadlineMs, type ClosedReason } from "@/lib/registration-status";
import { useCountdown } from "@/lib/use-countdown";
import { captureUtm } from "./utm";

interface ServerState {
  loaded: boolean;
  configured: boolean;
  closedReason: ClosedReason | null;
  seatsLeft: number | null;
}

interface RegistrationContextValue {
  open: boolean;
  closedReason: ClosedReason | null;
  /** Real seats left from the database. Null when unknown or not shown. */
  seatsLeft: number | null;
  capacityEnforced: boolean;
  capacityMax: number;
  /** False when the backend (database) is not connected. */
  configured: boolean;
  loaded: boolean;
  /** Call when the API reports registration closed, so the whole page updates. */
  markClosed: (reason: ClosedReason) => void;
}

const RegistrationContext = createContext<RegistrationContextValue | null>(null);

const POLL_MS = 60_000;

export function RegistrationProvider({ children }: { children: React.ReactNode }) {
  const { capacity } = siteConfig.registration;
  const { expired } = useCountdown(deadlineMs());

  const [server, setServer] = useState<ServerState>({
    loaded: false,
    configured: true,
    closedReason: null,
    seatsLeft: null,
  });
  const [forced, setForced] = useState<ClosedReason | null>(null);

  useEffect(() => {
    captureUtm();
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch("/api/seats", { cache: "no-store" });
        if (!res.ok) throw new Error("bad response");
        const data = await res.json();
        if (cancelled) return;
        setServer({
          loaded: true,
          configured: Boolean(data.configured),
          closedReason: data.closedReason ?? null,
          seatsLeft: typeof data.seatsLeft === "number" ? data.seatsLeft : null,
        });
      } catch {
        if (!cancelled) setServer((s) => ({ ...s, loaded: true }));
      }
    }

    load();
    const id = setInterval(load, POLL_MS);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  const markClosed = useCallback((reason: ClosedReason) => setForced(reason), []);

  const value = useMemo<RegistrationContextValue>(() => {
    const closedReason: ClosedReason | null = expired
      ? "deadline"
      : (forced ?? server.closedReason);

    return {
      open: closedReason === null,
      closedReason,
      seatsLeft: closedReason === "capacity" ? 0 : server.seatsLeft,
      capacityEnforced: capacity.enforce,
      capacityMax: capacity.max,
      configured: server.configured,
      loaded: server.loaded,
      markClosed,
    };
  }, [expired, forced, server, capacity.enforce, capacity.max, markClosed]);

  return (
    <RegistrationContext.Provider value={value}>
      {children}
    </RegistrationContext.Provider>
  );
}

export function useRegistration() {
  const ctx = useContext(RegistrationContext);
  if (!ctx) {
    throw new Error("useRegistration must be used inside <RegistrationProvider>");
  }
  return ctx;
}