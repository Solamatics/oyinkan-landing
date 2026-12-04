export interface UtmData {
  source?: string;
  medium?: string;
  campaign?: string;
  content?: string;
  term?: string;
}

const KEY = "oyinkan_utm";

function normaliseSource(s: string) {
  const v = s.toLowerCase().trim();
  if (["ig", "insta", "instagram"].includes(v)) return "instagram";
  if (["tt", "tiktok"].includes(v)) return "tiktok";
  if (["fb", "facebook", "meta"].includes(v)) return "facebook";
  return v.slice(0, 100);
}

function sourceFromReferrer(ref: string): string | null {
  try {
    const host = new URL(ref).hostname;
    if (host.includes("instagram.com")) return "instagram";
    if (host.includes("tiktok.com")) return "tiktok";
    if (host.includes("facebook.com") || host.includes("fb.com")) return "facebook";
    if (host === window.location.hostname) return null;
    return host.replace(/^www\./, "").slice(0, 100);
  } catch {
    return null;
  }
}

/** Call once on page load. Safe to call repeatedly. */
export function captureUtm(): void {
  if (typeof window === "undefined") return;
  try {
    const p = new URLSearchParams(window.location.search);
    const fromUrl: UtmData = {
      source: p.get("utm_source") ? normaliseSource(p.get("utm_source")!) : undefined,
      medium: p.get("utm_medium")?.slice(0, 100) || undefined,
      campaign: p.get("utm_campaign")?.slice(0, 100) || undefined,
      content: p.get("utm_content")?.slice(0, 100) || undefined,
      term: p.get("utm_term")?.slice(0, 100) || undefined,
    };

    if (Object.values(fromUrl).some(Boolean)) {
      sessionStorage.setItem(KEY, JSON.stringify(fromUrl));
      return;
    }

    if (sessionStorage.getItem(KEY)) return;

    const ref = document.referrer ? sourceFromReferrer(document.referrer) : null;
    sessionStorage.setItem(
      KEY,
      JSON.stringify(ref ? { source: ref, medium: "referral" } : { source: "direct" })
    );
  } catch {
    /* storage can be blocked in in-app browsers; tracking is optional */
  }
}

export function getUtm(): UtmData {
  if (typeof window === "undefined") return {};
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as UtmData) : {};
  } catch {
    return {};
  }
}


// ?utm_source=tiktok, ?utm_source=instagram and ?utm_source=facebook