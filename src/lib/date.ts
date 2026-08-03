import {
  addDays,
  addHours,
  differenceInCalendarDays,
  endOfDay,
  endOfMonth,
  endOfWeek,
  format,
  isAfter,
  isBefore,
  isSameDay,
  isWithinInterval,
  parseISO,
  startOfDay,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import { toZonedTime, fromZonedTime } from "date-fns-tz";
import { siteConfig } from "@/config/site";

const TZ = siteConfig.timezone;

/** Current moment in Singapore timezone */
export function nowSg(date: Date = new Date()): Date {
  return toZonedTime(date, TZ);
}

/** Start of today in Singapore */
export function todaySg(date: Date = new Date()): Date {
  return startOfDay(nowSg(date));
}

export function toSg(date: Date | string): Date {
  const d = typeof date === "string" ? parseISO(date) : date;
  return toZonedTime(d, TZ);
}

export function formatSg(
  date: Date | string,
  pattern = "d MMM yyyy",
): string {
  return format(toSg(date), pattern);
}

export function formatSgTime(date: Date | string, pattern = "h:mm a"): string {
  return format(toSg(date), pattern);
}

export function formatSgDateTime(date: Date | string): string {
  return format(toSg(date), "d MMM yyyy, h:mm a");
}

/** Relative day helpers from a UTC ISO string or Date, evaluated in SG */
export function daysUntil(date: Date | string, from: Date = new Date()): number {
  return differenceInCalendarDays(startOfDay(toSg(date)), todaySg(from));
}

export function isTodayOrLater(date: Date | string, from: Date = new Date()): boolean {
  return !isBefore(startOfDay(toSg(date)), todaySg(from));
}

export function isPast(date: Date | string, from: Date = new Date()): boolean {
  return isBefore(endOfDay(toSg(date)), todaySg(from));
}

export function isHappeningNow(
  start: Date | string,
  end: Date | string,
  from: Date = new Date(),
): boolean {
  const current = todaySg(from);
  return isWithinInterval(current, {
    start: startOfDay(toSg(start)),
    end: endOfDay(toSg(end)),
  });
}

export function isWithinDays(
  date: Date | string,
  days: number,
  from: Date = new Date(),
): boolean {
  const d = daysUntil(date, from);
  return d >= 0 && d <= days;
}

export function getDayLabel(date: Date | string, from: Date = new Date()): string {
  const d = daysUntil(date, from);
  if (d === 0) return "Happening Today";
  if (d === 1) return "Happening Tomorrow";
  if (d > 1 && d <= 14) return `In ${d} Days`;
  return formatSg(date);
}

export function getDeadlineLabel(
  deadline: Date | string,
  from: Date = new Date(),
): string | null {
  const d = daysUntil(deadline, from);
  if (d < 0) return null;
  if (d === 0) return "Registration Closes Today";
  if (d === 1) return "Registration Closes Tomorrow";
  if (d <= 7) return `Registration Closes in ${d} Days`;
  return null;
}

export function inThisWeek(date: Date | string, from: Date = new Date()): boolean {
  const sg = nowSg(from);
  const start = startOfWeek(sg, { weekStartsOn: 1 });
  const end = endOfWeek(sg, { weekStartsOn: 1 });
  const target = toSg(date);
  return isWithinInterval(target, { start, end });
}

export function inThisMonth(date: Date | string, from: Date = new Date()): boolean {
  const sg = nowSg(from);
  const target = toSg(date);
  return isWithinInterval(target, {
    start: startOfMonth(sg),
    end: endOfMonth(sg),
  });
}

export function isSameSgDay(a: Date | string, b: Date | string): boolean {
  return isSameDay(toSg(a), toSg(b));
}

/** Build relative ISO dates from "today" for seed data that never goes stale */
export function relativeDate(daysFromToday: number, hour = 10, minute = 0): string {
  const base = todaySg();
  const d = addDays(base, daysFromToday);
  d.setHours(hour, minute, 0, 0);
  return fromZonedTime(d, TZ).toISOString();
}

export function relativeDateRange(
  startDays: number,
  endDays: number,
  startHour = 9,
  endHour = 12,
) {
  return {
    start: relativeDate(startDays, startHour, 0),
    end: relativeDate(endDays, endHour, 0),
  };
}

export function addHoursIso(iso: string, hours: number): string {
  return addHours(parseISO(iso), hours).toISOString();
}

export { isAfter, isBefore, isWithinInterval, addDays, parseISO, format };
