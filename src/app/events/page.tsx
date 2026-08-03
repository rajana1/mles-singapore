"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CalendarDays, LayoutGrid } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SectionHeading } from "@/components/layout/section-heading";
import { EventCard } from "@/components/events/event-card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { locations } from "@/data/mock";
import { images } from "@/config/images";
import { format, inThisMonth, isSameSgDay, nowSg, toSg } from "@/lib/date";
import { getPrimaryEventStatus, isUpcomingEvent } from "@/lib/statuses";
import type { EventCategory, EventItem } from "@/types";
import { eachDayOfInterval, endOfMonth, startOfMonth } from "date-fns";

const EVENT_CATEGORIES: EventCategory[] = [
  "Malayalam competitions",
  "Cultural celebrations",
  "Student performances",
  "Malayalam workshops",
  "Reading programmes",
  "Teacher training",
  "Community gatherings",
  "Annual day",
  "Holiday programmes",
  "Youth activities",
];

const EMPTY_MESSAGE =
  "No upcoming events are currently scheduled. Please check back soon for the latest MLES programmes and activities.";

function MonthCalendar({ items }: { items: EventItem[] }) {
  const sg = nowSg();
  const monthStart = startOfMonth(sg);
  const monthEnd = endOfMonth(sg);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
  const startPad = (monthStart.getDay() + 6) % 7;

  return (
    <div className="overflow-hidden rounded-2xl border border-mles-green/10 bg-white shadow-soft">
      <div className="border-b border-mles-green/10 bg-mles-cream/50 px-4 py-3">
        <p className="font-display text-lg font-semibold text-mles-green-dark">
          {format(sg, "MMMM yyyy")}
        </p>
      </div>
      <div className="grid grid-cols-7 gap-px bg-mles-green/10 p-px">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
          <div
            key={d}
            className="bg-mles-cream/60 px-1 py-2 text-center text-xs font-semibold text-mles-muted"
          >
            {d}
          </div>
        ))}
        {Array.from({ length: startPad }).map((_, i) => (
          <div key={`pad-${i}`} className="min-h-[80px] bg-white" />
        ))}
        {days.map((day) => {
          const dayEvents = items.filter((e) => isSameSgDay(e.startDate, day));
          return (
            <div
              key={day.toISOString()}
              className="min-h-[80px] bg-white p-1.5 text-xs"
            >
              <p className="font-semibold text-mles-green-dark">{format(day, "d")}</p>
              <div className="mt-1 space-y-0.5">
                {dayEvents.slice(0, 2).map((e) => (
                  <p
                    key={e.id}
                    className="truncate rounded bg-mles-green-light px-1 py-0.5 text-[10px] text-mles-green-dark"
                    title={e.title}
                  >
                    {e.title}
                  </p>
                ))}
                {dayEvents.length > 2 && (
                  <p className="text-[10px] text-mles-muted">+{dayEvents.length - 2} more</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function EventsContent() {
  const [allEvents, setAllEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("upcoming");
  const [view, setView] = useState<"cards" | "calendar">("cards");
  const [month, setMonth] = useState("all");
  const [category, setCategory] = useState("all");
  const [location, setLocation] = useState("all");
  const [regStatus, setRegStatus] = useState("all");
  const [ageGroup, setAgeGroup] = useState("all");
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/events?t=" + Date.now(), { cache: "no-store" });
        const data = await res.json();
        if (!cancelled) setAllEvents(data.events || []);
      } catch {
        if (!cancelled) setAllEvents([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const upcoming = useMemo(
    () =>
      allEvents
        .filter((e) => isUpcomingEvent(e))
        .sort((a, b) => toSg(a.startDate).getTime() - toSg(b.startDate).getTime()),
    [allEvents],
  );

  const thisMonth = useMemo(
    () => upcoming.filter((e) => inThisMonth(e.startDate)),
    [upcoming],
  );

  const past = useMemo(
    () =>
      allEvents
        .filter((e) => !isUpcomingEvent(e))
        .sort((a, b) => toSg(b.endDate).getTime() - toSg(a.endDate).getTime()),
    [allEvents],
  );

  const baseList = tab === "upcoming" ? upcoming : tab === "this-month" ? thisMonth : past;

  const filtered = useMemo(() => {
    return baseList.filter((e) => {
      if (month !== "all") {
        const m = toSg(e.startDate).getMonth();
        if (m !== Number(month)) return false;
      }
      if (category !== "all" && e.category !== category) return false;
      if (location !== "all" && e.locationId !== location) return false;
      if (regStatus !== "all") {
        const status = getPrimaryEventStatus(e).toLowerCase();
        if (!status.includes(regStatus.toLowerCase())) return false;
      }
      if (ageGroup !== "all" && !e.ageGroup.toLowerCase().includes(ageGroup.toLowerCase()))
        return false;
      return true;
    });
  }, [baseList, month, category, location, regStatus, ageGroup]);

  const monthOptions = useMemo(() => {
    const months = new Set(allEvents.map((e) => toSg(e.startDate).getMonth()));
    return Array.from(months).sort((a, b) => a - b);
  }, [allEvents]);

  if (loading) {
    return (
      <div className="container-mles flex min-h-[40vh] items-center justify-center text-mles-muted">
        Loading events…
      </div>
    );
  }

  return (
    <div>
      <section
        className="relative overflow-hidden py-14"
        style={{
          backgroundImage: `linear-gradient(rgba(8,61,117,.88), rgba(8,61,117,.88)), url(${images.singapore.esplanade})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container-mles text-white">
          <Breadcrumbs items={[{ label: "Events" }]} />
          <h1 className="font-display text-4xl font-bold">MLES Events</h1>
          <p className="mt-2 max-w-2xl text-white/80">
            Competitions, cultural celebrations, workshops and community programmes across Singapore.
          </p>
          <Button asChild variant="gold" className="mt-5">
            <Link href="/events/photos">Recent event photos</Link>
          </Button>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-mles">
          <Tabs value={tab} onValueChange={setTab}>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <TabsList>
                <TabsTrigger value="upcoming">Upcoming Events</TabsTrigger>
                <TabsTrigger value="this-month">This Month</TabsTrigger>
                <TabsTrigger value="past">Past Events</TabsTrigger>
              </TabsList>
              <div className="flex gap-2">
                <Button
                  variant={view === "cards" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setView("cards")}
                >
                  <LayoutGrid className="mr-1 h-4 w-4" /> Cards
                </Button>
                <Button
                  variant={view === "calendar" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setView("calendar")}
                >
                  <CalendarDays className="mr-1 h-4 w-4" /> Calendar
                </Button>
              </div>
            </div>

            <div className="mb-6 flex items-center justify-between gap-3">
              <SectionHeading
                title={
                  tab === "upcoming"
                    ? "Upcoming events"
                    : tab === "this-month"
                      ? "Events this month"
                      : "Past events"
                }
                description={`${filtered.length} event${filtered.length === 1 ? "" : "s"}`}
                className="mb-0"
              />
              <Button
                variant="outline"
                className="md:hidden"
                onClick={() => setFiltersOpen((v) => !v)}
              >
                Filters
              </Button>
            </div>

            <div
              className={`mb-8 grid gap-3 rounded-2xl border border-mles-green/10 bg-white p-4 shadow-soft md:grid-cols-3 lg:grid-cols-5 ${filtersOpen ? "grid" : "hidden md:grid"}`}
            >
              <div>
                <Label>Month</Label>
                <Select value={month} onValueChange={setMonth}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All months</SelectItem>
                    {monthOptions.map((m) => (
                      <SelectItem key={m} value={String(m)}>
                        {format(new Date(nowSg().getFullYear(), m, 1), "MMMM")}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Event type</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All types</SelectItem>
                    {EVENT_CATEGORIES.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Location</Label>
                <Select value={location} onValueChange={setLocation}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All locations</SelectItem>
                    {locations.map((l) => (
                      <SelectItem key={l.id} value={l.id}>
                        {l.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Registration status</Label>
                <Select value={regStatus} onValueChange={setRegStatus}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="open">Registration Open</SelectItem>
                    <SelectItem value="closing">Closing Soon</SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Age group</Label>
                <Select value={ageGroup} onValueChange={setAgeGroup}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All ages</SelectItem>
                    <SelectItem value="children">Children</SelectItem>
                    <SelectItem value="youth">Youth</SelectItem>
                    <SelectItem value="adult">Adults</SelectItem>
                    <SelectItem value="all ages">All ages</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <TabsContent value={tab}>
              {filtered.length === 0 ? (
                <p className="rounded-2xl bg-mles-cream p-8 text-center text-mles-muted">
                  {tab === "past"
                    ? "No past events match your filters."
                    : EMPTY_MESSAGE}
                </p>
              ) : view === "calendar" && tab !== "past" ? (
                <MonthCalendar items={filtered} />
              ) : (
<div className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {filtered.map((item) => (
                      <EventCard key={item.id} item={item} />
                    ))}
                  </div>
              )}
            </TabsContent>
          </Tabs>

          {tab === "upcoming" && filtered.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {EVENT_CATEGORIES.slice(0, 5).map((c) => (
                <Badge key={c} variant="muted">
                  {c}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default function EventsPage() {
  return (
    <Suspense fallback={<div className="container-mles py-20">Loading events...</div>}>
      <EventsContent />
    </Suspense>
  );
}
