import {
  daysUntil,
  isHappeningNow,
  inThisWeek,
  isPast,
  isTodayOrLater,
  nowSg,
  toSg,
} from "@/lib/date";
import type {
  ClassItem,
  ClassStatus,
  EventItem,
  EventStatus,
  ManualOverride,
} from "@/types";
import { isAfter, isBefore, parseISO } from "date-fns";

function applyManual(override: ManualOverride): ClassStatus | EventStatus | null {
  if (override === "cancelled") return "Cancelled";
  if (override === "postponed") return "Postponed";
  return null;
}

export function getClassStatuses(item: ClassItem, from: Date = new Date()): ClassStatus[] {
  const manual = applyManual(item.manualOverride);
  if (manual) return [manual as ClassStatus];

  const statuses: ClassStatus[] = [];
  const now = nowSg(from);

  if (isPast(item.endDate, from)) {
    return ["Completed"];
  }

  const regOpen = toSg(item.registrationOpenDate);
  const regClose = toSg(item.registrationDeadline);
  const start = toSg(item.startDate);

  const registrationOpen =
    !isBefore(now, regOpen) && !isAfter(now, regClose);

  if (isAfter(now, regClose) && isBefore(now, start)) {
    statuses.push("Registration Closed");
  } else if (registrationOpen) {
    const daysToDeadline = daysUntil(item.registrationDeadline, from);
    if (daysToDeadline <= 7) {
      statuses.push("Registration Closing Soon");
    } else {
      statuses.push("Registration Open");
    }
    if (item.availableSeats <= 5 && item.availableSeats > 0) {
      statuses.push("Few Seats Remaining");
    }
    if (item.availableSeats <= 0 && item.waitlistEnabled) {
      statuses.push("Waitlist Available");
    }
  }

  if (!isBefore(now, start) && !isPast(item.endDate, from)) {
    statuses.push("Class Started");
  } else if (daysUntil(item.startDate, from) <= 7 && daysUntil(item.startDate, from) >= 0) {
    statuses.push("Class Starting Soon");
  }

  if (statuses.length === 0) {
    if (isTodayOrLater(item.startDate, from)) {
      statuses.push("Registration Closed");
    } else {
      statuses.push("Completed");
    }
  }

  return statuses;
}

export function getPrimaryClassStatus(item: ClassItem, from?: Date): ClassStatus {
  return getClassStatuses(item, from)[0];
}

export function isUpcomingClass(item: ClassItem, from: Date = new Date()): boolean {
  if (item.manualOverride === "cancelled") return false;
  if (isPast(item.endDate, from)) return false;
  const now = nowSg(from);
  const regOpen =
    !isBefore(now, toSg(item.registrationOpenDate)) &&
    !isAfter(now, toSg(item.registrationDeadline));
  const startsTodayOrLater = isTodayOrLater(item.startDate, from);
  return regOpen || startsTodayOrLater;
}

export function getEventStatuses(item: EventItem, from: Date = new Date()): EventStatus[] {
  const manual = applyManual(item.manualOverride);
  if (manual) return [manual as EventStatus];

  const statuses: EventStatus[] = [];
  const now = nowSg(from);

  if (isPast(item.endDate, from)) {
    return ["Completed"];
  }

  if (isHappeningNow(item.startDate, item.endDate, from)) {
    statuses.push("Happening Today");
  } else if (inThisWeek(item.startDate, from) && daysUntil(item.startDate, from) > 0) {
    statuses.push("Happening This Week");
  } else if (daysUntil(item.startDate, from) > 0) {
    statuses.push("Upcoming");
  }

  const regOpen =
    !isBefore(now, toSg(item.registrationOpenDate)) &&
    !isAfter(now, toSg(item.registrationDeadline));

  if (isAfter(now, toSg(item.registrationDeadline))) {
    if (!statuses.includes("Happening Today")) {
      statuses.push("Registration Closed");
    }
  } else if (regOpen) {
    const daysToDeadline = daysUntil(item.registrationDeadline, from);
    if (daysToDeadline <= 7) {
      statuses.push("Registration Closing Soon");
    } else {
      statuses.push("Registration Open");
    }
    if (item.availableSeats <= 5 && item.availableSeats > 0) {
      statuses.push("Few Seats Remaining");
    }
  }

  return statuses.length ? statuses : ["Upcoming"];
}

export function getPrimaryEventStatus(item: EventItem, from?: Date): EventStatus {
  return getEventStatuses(item, from)[0];
}

export function isUpcomingEvent(item: EventItem, from: Date = new Date()): boolean {
  if (item.manualOverride === "cancelled") return false;
  return isTodayOrLater(item.endDate, from);
}

export function canRegisterForClass(item: ClassItem, from: Date = new Date()): boolean {
  if (item.manualOverride === "cancelled" || item.manualOverride === "postponed") return false;
  if (isPast(item.registrationDeadline, from)) return false;
  const now = nowSg(from);
  if (isBefore(now, toSg(item.registrationOpenDate))) return false;
  return item.availableSeats > 0 || item.waitlistEnabled;
}

export function canRegisterForEvent(item: EventItem, from: Date = new Date()): boolean {
  if (item.manualOverride === "cancelled" || item.manualOverride === "postponed") return false;
  if (isPast(item.registrationDeadline, from)) return false;
  const now = nowSg(from);
  if (isBefore(now, toSg(item.registrationOpenDate))) return false;
  return item.availableSeats > 0 || item.waitlistEnabled;
}

export function statusBadgeVariant(
  status: string,
): "default" | "success" | "warning" | "danger" | "info" | "muted" {
  if (
    status.includes("Open") ||
    status === "Upcoming" ||
    status === "Happening Today" ||
    status === "Happening This Week"
  )
    return "success";
  if (
    status.includes("Closing Soon") ||
    status.includes("Few Seats") ||
    status.includes("Starting Soon") ||
    status === "Waitlist Available"
  )
    return "warning";
  if (status === "Cancelled" || status.includes("Closed")) return "danger";
  if (status === "Postponed" || status === "Class Started") return "info";
  if (status === "Completed") return "muted";
  return "default";
}
