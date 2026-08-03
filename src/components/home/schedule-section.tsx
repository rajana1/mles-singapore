"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { format } from "date-fns";
import { CalendarDays, Clock3 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  getAllUpcomingClasses,
  getUpcomingEvents,
} from "@/data/mock";
import {
  daysUntil,
  formatSg,
  inThisMonth,
  inThisWeek,
  isSameSgDay,
  nowSg,
  todaySg,
} from "@/lib/date";

type Scope = "today" | "week" | "month";

export function ScheduleSection() {
  const [scope, setScope] = useState<Scope>("week");
  const classes = getAllUpcomingClasses();
  const events = getUpcomingEvents(new Date(), 20);
  const today = todaySg();

  const filtered = useMemo(() => {
    const match = (date: string) => {
      if (scope === "today") return isSameSgDay(date, today);
      if (scope === "week") return inThisWeek(date);
      return inThisMonth(date);
    };

    const startingSoon = classes
      .filter((c) => daysUntil(c.startDate) <= 14 && match(c.startDate))
      .slice(0, 5);
    const weekEvents = events.filter((e) => match(e.startDate) || match(e.endDate)).slice(0, 5);
    const deadlines = [
      ...classes.map((c) => ({
        id: c.id,
        title: `${c.courseName} registration deadline`,
        date: c.registrationDeadline,
        type: "deadline" as const,
      })),
      ...events.map((e) => ({
        id: e.id,
        title: `${e.title} registration deadline`,
        date: e.registrationDeadline,
        type: "deadline" as const,
      })),
    ]
      .filter((d) => daysUntil(d.date) >= 0 && daysUntil(d.date) <= 14)
      .sort((a, b) => daysUntil(a.date) - daysUntil(b.date))
      .slice(0, 5);

    return { startingSoon, weekEvents, deadlines };
  }, [scope, classes, events, today]);

  const calendarDays = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    return d;
  });

  return (
    <section className="section-pad pattern-malayalam">
      <div className="container-mles">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-mles-gold-dark">
              Plan ahead
            </p>
            <h2 className="font-display text-3xl font-bold text-mles-green-dark md:text-4xl">
              Class and Event Schedule
            </h2>
            <p className="mt-2 text-mles-muted">
              Classes starting soon, events this week, and registration deadlines — based on Asia/Singapore time ({format(nowSg(), "d MMM yyyy")}).
            </p>
          </div>
          <Tabs value={scope} onValueChange={(v) => setScope(v as Scope)}>
            <TabsList>
              <TabsTrigger value="today">Today</TabsTrigger>
              <TabsTrigger value="week">This Week</TabsTrigger>
              <TabsTrigger value="month">This Month</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card>
            <CardContent className="space-y-3 p-5">
              <h3 className="font-display text-lg font-semibold text-mles-green-dark">
                Classes starting soon
              </h3>
              {filtered.startingSoon.length === 0 && (
                <p className="text-sm text-mles-muted">No classes in this range.</p>
              )}
              {filtered.startingSoon.map((c) => (
                <Link
                  key={c.id}
                  href={`/classes/${c.slug}`}
                  className="block rounded-xl border border-mles-green/10 p-3 hover:bg-mles-green/5"
                >
                  <p className="font-medium text-mles-green-dark">{c.courseName}</p>
                  <p className="text-xs text-mles-muted">
                    {formatSg(c.startDate)} · {c.classDay} · {c.classTime}
                  </p>
                </Link>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-3 p-5">
              <h3 className="font-display text-lg font-semibold text-mles-green-dark">
                Events happening
              </h3>
              {filtered.weekEvents.length === 0 && (
                <p className="text-sm text-mles-muted">No events in this range.</p>
              )}
              {filtered.weekEvents.map((e) => (
                <Link
                  key={e.id}
                  href={`/events/${e.slug}`}
                  className="block rounded-xl border border-mles-green/10 p-3 hover:bg-mles-green/5"
                >
                  <p className="font-medium text-mles-green-dark">{e.title}</p>
                  <p className="text-xs text-mles-muted">
                    {formatSg(e.startDate)} · {e.venue}
                  </p>
                </Link>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-3 p-5">
              <h3 className="font-display text-lg font-semibold text-mles-green-dark">
                Registration deadlines
              </h3>
              {filtered.deadlines.map((d) => (
                <div
                  key={`${d.type}-${d.id}`}
                  className="rounded-xl border border-mles-green/10 p-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium text-mles-green-dark">{d.title}</p>
                    <Badge variant="warning">{daysUntil(d.date)}d</Badge>
                  </div>
                  <p className="mt-1 flex items-center gap-1 text-xs text-mles-muted">
                    <Clock3 className="h-3.5 w-3.5" />
                    {formatSg(d.date)}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6">
          <CardContent className="p-5">
            <div className="mb-4 flex items-center gap-2">
              <CalendarDays className="h-5 w-5 text-mles-green" />
              <h3 className="font-display text-lg font-semibold text-mles-green-dark">
                Compact calendar (next 14 days)
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-7">
              {calendarDays.map((day) => {
                const hasClass = classes.some((c) => isSameSgDay(c.startDate, day));
                const hasEvent = events.some(
                  (e) => isSameSgDay(e.startDate, day) || isSameSgDay(e.endDate, day),
                );
                return (
                  <div
                    key={day.toISOString()}
                    className={`rounded-xl border p-3 text-center ${
                      isSameSgDay(day, today)
                        ? "border-mles-gold bg-mles-gold/15"
                        : "border-mles-green/10"
                    }`}
                  >
                    <p className="text-xs text-mles-muted">{format(day, "EEE")}</p>
                    <p className="font-display text-lg font-semibold text-mles-green-dark">
                      {format(day, "d")}
                    </p>
                    <div className="mt-1 flex justify-center gap-1">
                      {hasClass && <span className="h-1.5 w-1.5 rounded-full bg-mles-green" />}
                      {hasEvent && <span className="h-1.5 w-1.5 rounded-full bg-mles-red" />}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
