import { NextRequest, NextResponse } from "next/server";
import { images } from "@/config/images";
import type { EventCategory, EventItem, ManualOverride } from "@/types";
import { requireAdmin } from "@/lib/require-admin";
import {
  getAllEventsAdmin,
  getPublishedEvents,
  readEventsManifest,
  slugifyTitle,
  uniqueSlug,
  writeEventsManifest,
} from "@/lib/events-server";

export const runtime = "nodejs";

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

function parseDateInput(value: unknown, fallbackHours = 10): string {
  if (!value) return new Date().toISOString();
  const raw = String(value);
  if (raw.includes("T")) return new Date(raw).toISOString();
  // date-only from <input type="date">
  const d = new Date(`${raw}T${String(fallbackHours).padStart(2, "0")}:00:00`);
  return Number.isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString();
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const all = searchParams.get("all") === "1";
    const slug = searchParams.get("slug");

    if (slug) {
      const events = await getPublishedEvents();
      const event = events.find((e) => e.slug === slug);
      if (!event) return NextResponse.json({ error: "Not found" }, { status: 404 });
      return NextResponse.json({ event });
    }

    if (all) {
      const denied = requireAdmin(req);
      if (denied) return denied;
      const events = await getAllEventsAdmin();
      return NextResponse.json({ events });
    }

    const events = await getPublishedEvents();
    return NextResponse.json({ events });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to load events" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  try {
    const body = await req.json();
    const title = String(body.title || "").trim();
    if (!title) {
      return NextResponse.json({ error: "Event title is required" }, { status: 400 });
    }

    const category = (CATEGORIES.includes(body.category) ? body.category : "Community gatherings") as EventCategory;
    const startDate = parseDateInput(body.startDate, 10);
    const endDate = parseDateInput(body.endDate || body.startDate, 16);
    const registrationOpenDate = parseDateInput(
      body.registrationOpenDate || new Date().toISOString().slice(0, 10),
      0,
    );
    const registrationDeadline = parseDateInput(
      body.registrationDeadline || body.startDate,
      23,
    );

    const totalSeats = Math.max(0, Number(body.totalSeats) || 50);
    const availableSeats = Math.min(
      totalSeats,
      Math.max(0, Number(body.availableSeats ?? totalSeats)),
    );

    const manifest = await readEventsManifest();
    const baseSlug = slugifyTitle(title);
    const slug = uniqueSlug(baseSlug, manifest.events);

    const event: EventItem = {
      id: `evt-${Date.now().toString(36)}`,
      slug,
      title,
      category,
      image: String(body.image || images.education.community),
      shortDescription: String(body.shortDescription || "").trim() || title,
      description:
        String(body.description || "").trim() ||
        String(body.shortDescription || "").trim() ||
        title,
      startDate,
      endDate,
      startTime: String(body.startTime || "10:00 AM"),
      endTime: String(body.endTime || "12:00 PM"),
      venue: String(body.venue || "MLES Singapore").trim(),
      nearestMrt: String(body.nearestMrt || "TBC").trim(),
      locationId: body.locationId || undefined,
      targetAudience: String(body.targetAudience || "All welcome").trim(),
      ageGroup: String(body.ageGroup || "All ages").trim(),
      registrationOpenDate,
      registrationDeadline,
      totalSeats,
      availableSeats,
      waitlistEnabled: body.waitlistEnabled !== false,
      fees: Math.max(0, Number(body.fees) || 0),
      manualOverride: (body.manualOverride as ManualOverride) || "none",
      featured: Boolean(body.featured),
      published: body.published !== false,
    };

    manifest.events.unshift(event);
    await writeEventsManifest(manifest);

    return NextResponse.json({ event }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to create event" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  try {
    const body = await req.json();
    const id = String(body.id || "");
    if (!id) return NextResponse.json({ error: "Event id required" }, { status: 400 });

    const manifest = await readEventsManifest();
    const idx = manifest.events.findIndex((e) => e.id === id);
    if (idx < 0) return NextResponse.json({ error: "Event not found" }, { status: 404 });

    const current = manifest.events[idx];
    const nextTitle =
      body.title !== undefined ? String(body.title).trim() : current.title;
    let nextSlug = current.slug;
    if (body.title !== undefined && nextTitle !== current.title) {
      nextSlug = uniqueSlug(slugifyTitle(nextTitle), manifest.events, id);
    }

    const updated: EventItem = {
      ...current,
      title: nextTitle,
      slug: nextSlug,
      category:
        body.category && CATEGORIES.includes(body.category)
          ? body.category
          : current.category,
      image: body.image !== undefined ? String(body.image) : current.image,
      shortDescription:
        body.shortDescription !== undefined
          ? String(body.shortDescription).trim()
          : current.shortDescription,
      description:
        body.description !== undefined
          ? String(body.description).trim()
          : current.description,
      startDate: body.startDate ? parseDateInput(body.startDate, 10) : current.startDate,
      endDate: body.endDate ? parseDateInput(body.endDate, 16) : current.endDate,
      startTime: body.startTime !== undefined ? String(body.startTime) : current.startTime,
      endTime: body.endTime !== undefined ? String(body.endTime) : current.endTime,
      venue: body.venue !== undefined ? String(body.venue).trim() : current.venue,
      nearestMrt:
        body.nearestMrt !== undefined ? String(body.nearestMrt).trim() : current.nearestMrt,
      targetAudience:
        body.targetAudience !== undefined
          ? String(body.targetAudience).trim()
          : current.targetAudience,
      ageGroup: body.ageGroup !== undefined ? String(body.ageGroup).trim() : current.ageGroup,
      registrationOpenDate: body.registrationOpenDate
        ? parseDateInput(body.registrationOpenDate, 0)
        : current.registrationOpenDate,
      registrationDeadline: body.registrationDeadline
        ? parseDateInput(body.registrationDeadline, 23)
        : current.registrationDeadline,
      totalSeats:
        body.totalSeats !== undefined
          ? Math.max(0, Number(body.totalSeats) || 0)
          : current.totalSeats,
      availableSeats:
        body.availableSeats !== undefined
          ? Math.max(0, Number(body.availableSeats) || 0)
          : current.availableSeats,
      waitlistEnabled:
        body.waitlistEnabled !== undefined
          ? Boolean(body.waitlistEnabled)
          : current.waitlistEnabled,
      fees: body.fees !== undefined ? Math.max(0, Number(body.fees) || 0) : current.fees,
      manualOverride:
        body.manualOverride !== undefined
          ? (body.manualOverride as ManualOverride)
          : current.manualOverride,
      featured: body.featured !== undefined ? Boolean(body.featured) : current.featured,
      published: body.published !== undefined ? Boolean(body.published) : current.published,
    };

    manifest.events[idx] = updated;
    await writeEventsManifest(manifest);
    return NextResponse.json({ event: updated });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to update event" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Event id required" }, { status: 400 });

    const manifest = await readEventsManifest();
    manifest.events = manifest.events.filter((e) => e.id !== id);
    await writeEventsManifest(manifest);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to delete event" }, { status: 500 });
  }
}
