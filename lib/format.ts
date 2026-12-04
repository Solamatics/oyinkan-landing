const TZ = "Africa/Lagos";

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-NG", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: TZ,
  }).format(new Date(iso));
}

export function formatShortDate(iso: string) {
  return new Intl.DateTimeFormat("en-NG", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: TZ,
  }).format(new Date(iso));
}

export function formatTimeWAT(iso: string) {
  const t = new Intl.DateTimeFormat("en-NG", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: TZ,
  }).format(new Date(iso));
  return `${t.toUpperCase()} WAT`;
}

export function formatDeadline(iso: string) {
  return `${formatShortDate(iso)}, ${formatTimeWAT(iso)}`;
}