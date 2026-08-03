import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, MapPin, Train, Users, DollarSign, Calendar } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EventCalendarActions } from "@/components/events/event-calendar-actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  getEventBySlugFromStore,
  getPublishedEvents,
} from "@/lib/events-server";
import { formatSg } from "@/lib/date";
import {
  canRegisterForEvent,
  getEventStatuses,
  statusBadgeVariant,
} from "@/lib/statuses";
import { formatCurrency } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  try {
    const events = await getPublishedEvents();
    return events.map((e) => ({ slug: e.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlugFromStore(slug);
  return {
    title: event?.title || "Event",
    description: event?.shortDescription,
  };
}

export default async function EventDetailPage({ params }: Props) {
  const { slug } = await params;
  const event = await getEventBySlugFromStore(slug);
  if (!event) notFound();

  const statuses = getEventStatuses(event);
  const canRegister = canRegisterForEvent(event);

  return (
    <div className="section-pad">
      <div className="container-mles">
        <Breadcrumbs
          items={[
            { label: "Events", href: "/events" },
            { label: event.title },
          ]}
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="relative min-h-[280px] overflow-hidden rounded-2xl bg-mles-cream">
            <Image
              src={event.image}
              alt={event.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width:1024px) 100vw, 50vw"
            />
          </div>

          <div>
            <div className="mb-3 flex flex-wrap gap-2">
              <Badge variant="gold">{event.category}</Badge>
              {statuses.slice(0, 2).map((s) => (
                <Badge key={s} variant={statusBadgeVariant(s)}>
                  {s}
                </Badge>
              ))}
            </div>
            <h1 className="font-display text-4xl font-bold text-mles-green-dark">
              {event.title}
            </h1>
            <p className="mt-3 text-mles-muted">{event.shortDescription}</p>

            <div className="mt-6 space-y-3 text-sm text-mles-muted">
              <p className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-mles-green" />
                {formatSg(event.startDate)}
                {event.endDate !== event.startDate ? ` – ${formatSg(event.endDate)}` : ""}
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-mles-green" />
                {event.startTime} – {event.endTime}
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-mles-green" />
                {event.venue}
              </p>
              <p className="flex items-center gap-2">
                <Train className="h-4 w-4 text-mles-green" />
                {event.nearestMrt}
              </p>
              <p className="flex items-center gap-2">
                <Users className="h-4 w-4 text-mles-green" />
                {event.targetAudience} · {event.ageGroup}
              </p>
              <p className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-mles-green" />
                {event.fees > 0 ? formatCurrency(event.fees) : "Free"} ·{" "}
                {event.availableSeats} seats left
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="gold" disabled={!canRegister}>
                <Link href={`/register?type=event&event=${event.slug}`}>
                  {canRegister ? "Register" : "Registration closed"}
                </Link>
              </Button>
              <EventCalendarActions event={event} />
            </div>
          </div>
        </div>

        <Card className="mt-10">
          <CardContent className="p-6 prose-mles">
            <h2 className="font-display text-2xl font-semibold text-mles-green-dark">
              About this event
            </h2>
            <p className="mt-3 whitespace-pre-wrap text-mles-muted">{event.description}</p>
            <p className="mt-4 text-sm text-mles-muted">
              Registration deadline: {formatSg(event.registrationDeadline)}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
