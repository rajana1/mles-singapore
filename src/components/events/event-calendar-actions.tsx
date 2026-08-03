"use client";

import { CalendarPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  buildGoogleCalendarUrl,
  buildOutlookCalendarUrl,
  downloadIcs,
} from "@/lib/calendar";
import type { EventItem } from "@/types";

export function EventCalendarActions({ event }: { event: EventItem }) {
  return (
    <div className="flex flex-wrap gap-2">
      <Button asChild size="sm" variant="outline">
        <a href={buildGoogleCalendarUrl(event)} target="_blank" rel="noreferrer">
          <CalendarPlus className="mr-1 h-4 w-4" /> Google Calendar
        </a>
      </Button>
      <Button asChild size="sm" variant="outline">
        <a href={buildOutlookCalendarUrl(event)} target="_blank" rel="noreferrer">
          Outlook Calendar
        </a>
      </Button>
      <Button size="sm" variant="outline" type="button" onClick={() => downloadIcs(event)}>
        Download ICS
      </Button>
    </div>
  );
}
