import { NextRequest, NextResponse } from "next/server";
import { images } from "@/config/images";
import { courses, locations, teachers } from "@/data/mock/classes";
import { requireAdmin } from "@/lib/require-admin";
import {
  getAllClassesAdmin,
  getClassBySlugFromStore,
  getPublishedClasses,
  getUpcomingPublishedClasses,
  readClassesManifest,
  slugifyClassName,
  uniqueClassSlug,
  writeClassesManifest,
} from "@/lib/classes-server";
import type {
  AudienceType,
  ClassFormat,
  ClassItem,
  ManualOverride,
  ProficiencyLevel,
} from "@/types";

export const runtime = "nodejs";

function parseDateInput(value: unknown, fallbackHours = 10): string {
  if (!value) return new Date().toISOString();
  const raw = String(value);
  if (raw.includes("T")) return new Date(raw).toISOString();
  const d = new Date(`${raw}T${String(fallbackHours).padStart(2, "0")}:00:00`);
  return Number.isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString();
}

function resolveFromLookups(body: Record<string, unknown>) {
  const course = courses.find((c) => c.id === body.courseId) || courses[0];
  const location =
    locations.find((l) => l.id === body.locationId) ||
    locations.find((l) => l.isOnline) ||
    locations[0];
  const teacher = teachers.find((t) => t.id === body.teacherId) || teachers[0];

  const format = (body.format as ClassFormat) || course.format;
  return {
    courseId: course.id,
    courseName: String(body.courseName || course.name).trim() || course.name,
    image: String(body.image || course.image) || course.image,
    shortDescription:
      String(body.shortDescription || course.shortDescription).trim() ||
      course.shortDescription,
    ageGroup: String(body.ageGroup || course.ageGroup).trim() || course.ageGroup,
    audience: (body.audience as AudienceType) || course.audience,
    level: (body.level as ProficiencyLevel) || course.level,
    levelLabel: String(body.levelLabel || course.levelLabel).trim() || course.levelLabel,
    duration: String(body.duration || course.duration).trim() || course.duration,
    format,
    fees: Math.max(0, Number(body.fees ?? course.fees) || 0),
    locationId: location.id,
    locationName: String(body.locationName || location.name).trim() || location.name,
    nearestMrt: String(body.nearestMrt || location.nearestMrt).trim() || location.nearestMrt,
    teacherId: teacher.id,
    teacherName: String(body.teacherName || teacher.name).trim() || teacher.name,
  };
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const all = searchParams.get("all") === "1";
    const slug = searchParams.get("slug");
    const upcoming = searchParams.get("upcoming") === "1";
    const limit = searchParams.get("limit");

    if (slug) {
      const classItem = await getClassBySlugFromStore(slug);
      if (!classItem) return NextResponse.json({ error: "Not found" }, { status: 404 });
      return NextResponse.json({ class: classItem });
    }

    if (all) {
      const denied = requireAdmin(req);
      if (denied) return denied;
      const classes = await getAllClassesAdmin();
      return NextResponse.json({
        classes,
        meta: { courses, locations, teachers },
      });
    }

    if (upcoming) {
      const n = limit ? Math.max(1, Number(limit) || 6) : undefined;
      const classes = await getUpcomingPublishedClasses(new Date(), n);
      return NextResponse.json({ classes });
    }

    const classes = await getPublishedClasses();
    return NextResponse.json({ classes });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to load classes" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  try {
    const body = await req.json();
    const resolved = resolveFromLookups(body);
    const courseName = resolved.courseName;
    if (!courseName) {
      return NextResponse.json({ error: "Course name is required" }, { status: 400 });
    }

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

    const totalSeats = Math.max(0, Number(body.totalSeats) || 20);
    const availableSeats = Math.min(
      totalSeats,
      Math.max(0, Number(body.availableSeats ?? totalSeats)),
    );

    const manifest = await readClassesManifest();
    const baseSlug = body.slug
      ? slugifyClassName(String(body.slug))
      : slugifyClassName(`${courseName}-${resolved.locationName}-${body.classDay || "class"}`);
    const slug = uniqueClassSlug(baseSlug, manifest.classes);

    const classItem: ClassItem = {
      id: `cl-${Date.now().toString(36)}`,
      slug,
      ...resolved,
      startDate,
      endDate,
      classDay: String(body.classDay || "Saturday").trim(),
      classTime: String(body.classTime || "10:00 AM – 12:00 PM").trim(),
      totalSeats,
      availableSeats,
      registrationOpenDate,
      registrationDeadline,
      waitlistEnabled: body.waitlistEnabled !== false,
      manualOverride: (body.manualOverride as ManualOverride) || "none",
      featured: Boolean(body.featured),
      published: body.published !== false,
      image: resolved.image || images.education.classroom,
    };

    manifest.classes.unshift(classItem);
    await writeClassesManifest(manifest);
    return NextResponse.json({ class: classItem }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to create class" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  try {
    const body = await req.json();
    const id = String(body.id || "");
    if (!id) return NextResponse.json({ error: "Class id required" }, { status: 400 });

    const manifest = await readClassesManifest();
    const idx = manifest.classes.findIndex((c) => c.id === id);
    if (idx < 0) return NextResponse.json({ error: "Class not found" }, { status: 404 });

    const current = manifest.classes[idx];
    const mergedBody = { ...current, ...body };
    const resolved = resolveFromLookups(mergedBody);

    let nextSlug = current.slug;
    if (body.slug !== undefined) {
      nextSlug = uniqueClassSlug(slugifyClassName(String(body.slug)), manifest.classes, id);
    } else if (body.courseName !== undefined && resolved.courseName !== current.courseName) {
      nextSlug = uniqueClassSlug(
        slugifyClassName(
          `${resolved.courseName}-${resolved.locationName}-${body.classDay || current.classDay}`,
        ),
        manifest.classes,
        id,
      );
    }

    const updated: ClassItem = {
      ...current,
      ...resolved,
      slug: nextSlug,
      startDate: body.startDate ? parseDateInput(body.startDate, 10) : current.startDate,
      endDate: body.endDate ? parseDateInput(body.endDate, 16) : current.endDate,
      classDay:
        body.classDay !== undefined ? String(body.classDay).trim() : current.classDay,
      classTime:
        body.classTime !== undefined ? String(body.classTime).trim() : current.classTime,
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
      manualOverride:
        body.manualOverride !== undefined
          ? (body.manualOverride as ManualOverride)
          : current.manualOverride,
      featured: body.featured !== undefined ? Boolean(body.featured) : current.featured,
      published: body.published !== undefined ? Boolean(body.published) : current.published,
    };

    manifest.classes[idx] = updated;
    await writeClassesManifest(manifest);
    return NextResponse.json({ class: updated });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to update class" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Class id required" }, { status: 400 });

    const manifest = await readClassesManifest();
    manifest.classes = manifest.classes.filter((c) => c.id !== id);
    await writeClassesManifest(manifest);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to delete class" }, { status: 500 });
  }
}
