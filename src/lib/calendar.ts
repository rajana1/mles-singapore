import type { EventItem } from "@/types";

function toCalendarStamp(iso: string) {
  return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

export function buildGoogleCalendarUrl(event: EventItem) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    details: event.shortDescription,
    location: event.venue,
    dates: `${toCalendarStamp(event.startDate)}/${toCalendarStamp(event.endDate)}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function buildOutlookCalendarUrl(event: EventItem) {
  const params = new URLSearchParams({
    path: "/calendar/action/compose",
    rru: "addevent",
    subject: event.title,
    body: event.shortDescription,
    location: event.venue,
    startdt: event.startDate,
    enddt: event.endDate,
  });
  return `https://outlook.live.com/calendar/0/deeplink/compose?${params.toString()}`;
}

export function buildIcsContent(event: EventItem) {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//MLES Singapore//EN",
    "BEGIN:VEVENT",
    `UID:${event.id}@mles.sg`,
    `DTSTAMP:${toCalendarStamp(new Date().toISOString())}`,
    `DTSTART:${toCalendarStamp(event.startDate)}`,
    `DTEND:${toCalendarStamp(event.endDate)}`,
    `SUMMARY:${event.title}`,
    `DESCRIPTION:${event.shortDescription.replace(/\n/g, "\\n")}`,
    `LOCATION:${event.venue}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function downloadIcs(event: EventItem) {
  if (typeof window === "undefined") return;
  const blob = new Blob([buildIcsContent(event)], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${event.slug}.ics`;
  a.click();
  URL.revokeObjectURL(url);
}
