"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  CalendarPlus,
  ExternalLink,
  Eye,
  EyeOff,
  Loader2,
  Pencil,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { images } from "@/config/images";
import { formatSg } from "@/lib/date";
import type { EventCategory, EventItem } from "@/types";

const CATEGORIES: EventCategory[] = [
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

const COVER_OPTIONS = [
  { label: "Community", url: images.education.community },
  { label: "Competition", url: images.education.competition },
  { label: "Celebration", url: images.education.celebration },
  { label: "Workshop", url: images.education.workshop },
  { label: "Performance", url: images.education.performance },
  { label: "Marina Bay", url: images.singapore.marinaBaySands },
  { label: "Gardens by the Bay", url: images.singapore.gardensByTheBay },
];

function todayInput() {
  return new Date().toISOString().slice(0, 10);
}

function toDateInput(iso: string) {
  try {
    return new Date(iso).toISOString().slice(0, 10);
  } catch {
    return todayInput();
  }
}

type FormState = {
  title: string;
  category: EventCategory;
  shortDescription: string;
  description: string;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  venue: string;
  nearestMrt: string;
  targetAudience: string;
  ageGroup: string;
  registrationOpenDate: string;
  registrationDeadline: string;
  totalSeats: string;
  availableSeats: string;
  fees: string;
  image: string;
  featured: boolean;
  published: boolean;
  waitlistEnabled: boolean;
};

const emptyForm = (): FormState => ({
  title: "",
  category: "Community gatherings",
  shortDescription: "",
  description: "",
  startDate: todayInput(),
  endDate: todayInput(),
  startTime: "10:00 AM",
  endTime: "12:00 PM",
  venue: "",
  nearestMrt: "",
  targetAudience: "All welcome",
  ageGroup: "All ages",
  registrationOpenDate: todayInput(),
  registrationDeadline: todayInput(),
  totalSeats: "50",
  availableSeats: "50",
  fees: "0",
  image: images.education.community,
  featured: false,
  published: true,
  waitlistEnabled: true,
});

function formFromEvent(e: EventItem): FormState {
  return {
    title: e.title,
    category: e.category,
    shortDescription: e.shortDescription,
    description: e.description,
    startDate: toDateInput(e.startDate),
    endDate: toDateInput(e.endDate),
    startTime: e.startTime,
    endTime: e.endTime,
    venue: e.venue,
    nearestMrt: e.nearestMrt,
    targetAudience: e.targetAudience,
    ageGroup: e.ageGroup,
    registrationOpenDate: toDateInput(e.registrationOpenDate),
    registrationDeadline: toDateInput(e.registrationDeadline),
    totalSeats: String(e.totalSeats),
    availableSeats: String(e.availableSeats),
    fees: String(e.fees),
    image: e.image,
    featured: e.featured,
    published: e.published !== false,
    waitlistEnabled: e.waitlistEnabled,
  };
}

export function EventManager() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/events?all=1&t=" + Date.now(), { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load");
      setEvents(data.events || []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not load events");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const publishedCount = useMemo(
    () => events.filter((e) => e.published !== false).length,
    [events],
  );

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm());
  }

  async function saveEvent(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim()) {
      toast.error("Please enter an event title");
      return;
    }
    if (!form.venue.trim()) {
      toast.error("Please enter a venue");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        id: editingId || undefined,
        title: form.title.trim(),
        category: form.category,
        shortDescription: form.shortDescription.trim(),
        description: form.description.trim() || form.shortDescription.trim(),
        startDate: form.startDate,
        endDate: form.endDate || form.startDate,
        startTime: form.startTime,
        endTime: form.endTime,
        venue: form.venue.trim(),
        nearestMrt: form.nearestMrt.trim() || "TBC",
        targetAudience: form.targetAudience.trim(),
        ageGroup: form.ageGroup.trim(),
        registrationOpenDate: form.registrationOpenDate || form.startDate,
        registrationDeadline: form.registrationDeadline || form.startDate,
        totalSeats: Number(form.totalSeats) || 0,
        availableSeats: Number(form.availableSeats) || 0,
        fees: Number(form.fees) || 0,
        image: form.image,
        featured: form.featured,
        published: form.published,
        waitlistEnabled: form.waitlistEnabled,
      };

      const res = await fetch("/api/events", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");

      toast.success(
        editingId
          ? form.published
            ? "Event updated and published"
            : "Event updated (draft)"
          : form.published
            ? "Event created and published — live on Events page"
            : "Event created as draft",
      );
      resetForm();
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save event");
    } finally {
      setSaving(false);
    }
  }

  async function togglePublished(event: EventItem) {
    const res = await fetch("/api/events", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: event.id,
        published: event.published === false,
      }),
    });
    if (!res.ok) {
      toast.error("Could not update publish status");
      return;
    }
    toast.success(
      event.published === false ? "Event published" : "Event unpublished (hidden from public)",
    );
    await load();
  }

  async function deleteEvent(event: EventItem) {
    if (!confirm(`Delete “${event.title}”?`)) return;
    const res = await fetch(`/api/events?id=${encodeURIComponent(event.id)}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      toast.error("Could not delete event");
      return;
    }
    toast.success("Event deleted");
    if (editingId === event.id) resetForm();
    await load();
  }

  if (loading && !events.length) {
    return (
      <div className="flex items-center justify-center gap-2 py-16 text-mles-muted">
        <Loader2 className="h-5 w-5 animate-spin" /> Loading events…
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-semibold text-mles-green-dark">
            Manage Events
          </h2>
          <p className="mt-1 text-sm text-mles-muted">
            Create an event, set the date and venue, then publish it to the public Events page.
            {` ${publishedCount} published · ${events.length} total.`}
          </p>
        </div>
        <Button asChild variant="outline" size="sm">
          <Link href="/events" target="_blank">
            <ExternalLink className="h-4 w-4" /> View public Events
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <CalendarPlus className="h-4 w-4" />
            {editingId ? "Edit event" : "Add new event"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={saveEvent} className="space-y-4">
            <div className="grid gap-3 md:grid-cols-2">
              <div className="md:col-span-2">
                <Label htmlFor="title">Event title</Label>
                <Input
                  id="title"
                  value={form.title}
                  onChange={(e) => updateField("title", e.target.value)}
                  placeholder="e.g. Malayalam Speech Competition 2026"
                  required
                />
              </div>
              <div>
                <Label>Category</Label>
                <Select
                  value={form.category}
                  onValueChange={(v) => updateField("category", v as EventCategory)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Cover image</Label>
                <Select value={form.image} onValueChange={(v) => updateField("image", v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {COVER_OPTIONS.map((o) => (
                      <SelectItem key={o.url} value={o.url}>
                        {o.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="short">Short description</Label>
                <Input
                  id="short"
                  value={form.shortDescription}
                  onChange={(e) => updateField("shortDescription", e.target.value)}
                  placeholder="One-line summary for event cards"
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="desc">Full description</Label>
                <Textarea
                  id="desc"
                  rows={3}
                  value={form.description}
                  onChange={(e) => updateField("description", e.target.value)}
                  placeholder="Details shown on the event page"
                />
              </div>
              <div>
                <Label>Start date</Label>
                <Input
                  type="date"
                  value={form.startDate}
                  onChange={(e) => {
                    updateField("startDate", e.target.value);
                    if (!form.endDate || form.endDate < e.target.value) {
                      updateField("endDate", e.target.value);
                    }
                  }}
                  required
                />
              </div>
              <div>
                <Label>End date</Label>
                <Input
                  type="date"
                  value={form.endDate}
                  onChange={(e) => updateField("endDate", e.target.value)}
                  required
                />
              </div>
              <div>
                <Label>Start time</Label>
                <Input
                  value={form.startTime}
                  onChange={(e) => updateField("startTime", e.target.value)}
                  placeholder="10:00 AM"
                />
              </div>
              <div>
                <Label>End time</Label>
                <Input
                  value={form.endTime}
                  onChange={(e) => updateField("endTime", e.target.value)}
                  placeholder="12:00 PM"
                />
              </div>
              <div>
                <Label>Venue</Label>
                <Input
                  value={form.venue}
                  onChange={(e) => updateField("venue", e.target.value)}
                  placeholder="Tampines Cultural Centre"
                  required
                />
              </div>
              <div>
                <Label>Nearest MRT</Label>
                <Input
                  value={form.nearestMrt}
                  onChange={(e) => updateField("nearestMrt", e.target.value)}
                  placeholder="Tampines MRT"
                />
              </div>
              <div>
                <Label>Target audience</Label>
                <Input
                  value={form.targetAudience}
                  onChange={(e) => updateField("targetAudience", e.target.value)}
                />
              </div>
              <div>
                <Label>Age group</Label>
                <Input
                  value={form.ageGroup}
                  onChange={(e) => updateField("ageGroup", e.target.value)}
                />
              </div>
              <div>
                <Label>Registration opens</Label>
                <Input
                  type="date"
                  value={form.registrationOpenDate}
                  onChange={(e) => updateField("registrationOpenDate", e.target.value)}
                />
              </div>
              <div>
                <Label>Registration deadline</Label>
                <Input
                  type="date"
                  value={form.registrationDeadline}
                  onChange={(e) => updateField("registrationDeadline", e.target.value)}
                />
              </div>
              <div>
                <Label>Total seats</Label>
                <Input
                  type="number"
                  min={0}
                  value={form.totalSeats}
                  onChange={(e) => updateField("totalSeats", e.target.value)}
                />
              </div>
              <div>
                <Label>Available seats</Label>
                <Input
                  type="number"
                  min={0}
                  value={form.availableSeats}
                  onChange={(e) => updateField("availableSeats", e.target.value)}
                />
              </div>
              <div>
                <Label>Fees (SGD)</Label>
                <Input
                  type="number"
                  min={0}
                  value={form.fees}
                  onChange={(e) => updateField("fees", e.target.value)}
                />
              </div>
              <div className="relative hidden h-24 overflow-hidden rounded-xl md:block">
                <Image src={form.image} alt="" fill className="object-cover" sizes="200px" />
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <label className="flex items-center gap-2 text-sm">
                <Checkbox
                  checked={form.published}
                  onCheckedChange={(v) => updateField("published", v === true)}
                />
                Publish now (show on public Events page)
              </label>
              <label className="flex items-center gap-2 text-sm">
                <Checkbox
                  checked={form.featured}
                  onCheckedChange={(v) => updateField("featured", v === true)}
                />
                Featured
              </label>
              <label className="flex items-center gap-2 text-sm">
                <Checkbox
                  checked={form.waitlistEnabled}
                  onCheckedChange={(v) => updateField("waitlistEnabled", v === true)}
                />
                Allow waitlist
              </label>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button type="submit" variant="gold" disabled={saving}>
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <CalendarPlus className="h-4 w-4" />}
                {editingId
                  ? form.published
                    ? "Save & publish"
                    : "Save draft"
                  : form.published
                    ? "Create & publish event"
                    : "Create draft event"}
              </Button>
              {editingId && (
                <Button type="button" variant="outline" onClick={resetForm}>
                  Cancel edit
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">All events</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {events.length === 0 && (
            <p className="text-sm text-mles-muted">No events yet — create one above.</p>
          )}
          {events.map((event) => (
            <div
              key={event.id}
              className="flex flex-col gap-3 rounded-xl border border-mles-green/10 p-3 sm:flex-row sm:items-center"
            >
              <div className="relative h-16 w-full shrink-0 overflow-hidden rounded-lg bg-mles-cream sm:h-14 sm:w-20">
                <Image src={event.image} alt="" fill className="object-cover" sizes="80px" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-mles-green-dark">{event.title}</p>
                <p className="text-xs text-mles-muted">
                  {formatSg(event.startDate)} · {event.venue} · {event.category}
                </p>
              </div>
              <Badge variant={event.published !== false ? "success" : "muted"}>
                {event.published !== false ? "Published" : "Draft"}
              </Badge>
              <div className="flex flex-wrap gap-1">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setEditingId(event.id);
                    setForm(formFromEvent(event));
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                >
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => void togglePublished(event)}
                >
                  {event.published !== false ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" /> Unpublish
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" /> Publish
                    </>
                  )}
                </Button>
                {event.published !== false && (
                  <Button asChild size="sm" variant="ghost">
                    <Link href={`/events/${event.slug}`} target="_blank">
                      View
                    </Link>
                  </Button>
                )}
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="text-mles-red"
                  onClick={() => void deleteEvent(event)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
