import { siteConfig } from "@/config/site";

export type ClosedReason = "deadline" | "capacity";

export interface RegistrationState {
  open: boolean;
  closedReason: ClosedReason | null;
  /** Real seats left, or null when capacity is not enforced or the count is unknown. */
  seatsLeft: number | null;
}

export const deadlineMs = () =>
  new Date(siteConfig.registration.deadlineISO).getTime();

export function getRegistrationState(
  registeredCount: number | null,
  now: number = Date.now()
): RegistrationState {
  const { capacity } = siteConfig.registration;
  const known = registeredCount !== null;

  const seatsLeft =
    capacity.enforce && capacity.showSeatsLeft && known
      ? Math.max(0, capacity.max - registeredCount)
      : null;

  if (now >= deadlineMs()) {
    return { open: false, closedReason: "deadline", seatsLeft };
  }

  if (capacity.enforce && known && registeredCount >= capacity.max) {
    return { open: false, closedReason: "capacity", seatsLeft: 0 };
  }

  return { open: true, closedReason: null, seatsLeft };
}