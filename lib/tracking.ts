import { siteConfig } from "@/config/site";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    ttq?: { track: (event: string, params?: Record<string, unknown>) => void };
  }
}

const CONSENT_KEY = "oyinkan_tracking_consent";
const SAFE_ID = /^[A-Za-z0-9]+$/;

export type ConsentState = "granted" | "denied" | "none" | "unknown";

const listeners = new Set<() => void>();

export function trackingConfigured() {
  const { metaPixelId, tiktokPixelId } = siteConfig.tracking;
  return Boolean(metaPixelId || tiktokPixelId);
}

export function subscribeConsent(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

export function getConsentState(): ConsentState {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : "none";
  } catch {
    return "none";
  }
}

/** Server render and hydration: unknown, so nothing flashes. */
export const getServerConsentState = (): ConsentState => "unknown";

export function setConsent(value: "granted" | "denied") {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* storage blocked; choice lasts for this page view only */
  }
  if (value === "granted") loadPixels();
  listeners.forEach((l) => l());
}

const metaSnippet = (id: string) => `
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('set','autoConfig',false,'${id}');
fbq('init','${id}');
fbq('track','PageView');
`;

const tiktokSnippet = (id: string) => `
!function (w, d, t) {
  w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};n=document.createElement("script");n.type="text/javascript",n.async=!0,n.src=r+"?sdkid="+e+"&lib="+t;e=document.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};
  ttq.load('${id}');
  ttq.page();
}(window, document, 'ttq');
`;

function inject(code: string) {
  const s = document.createElement("script");
  s.text = code;
  document.head.appendChild(s);
}

let loaded = false;

/** Safe to call many times. Only ever called after consent. */
export function loadPixels() {
  if (typeof window === "undefined" || loaded) return;
  loaded = true;
  const { metaPixelId, tiktokPixelId } = siteConfig.tracking;
  if (metaPixelId && SAFE_ID.test(metaPixelId)) inject(metaSnippet(metaPixelId));
  if (tiktokPixelId && SAFE_ID.test(tiktokPixelId)) inject(tiktokSnippet(tiktokPixelId));
}

/** Generic registration event. No personal or health data is attached. */
export function trackRegistration() {
  if (getConsentState() !== "granted") return;
  loadPixels();
  window.fbq?.("track", "CompleteRegistration");
  window.ttq?.track("CompleteRegistration");
}