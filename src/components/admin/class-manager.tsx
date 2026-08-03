"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  BookOpen,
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
import { formatSg } from "@/lib/date";
import type {
  AudienceType,
  ClassFormat,
  ClassItem,
  Course,
  Location,
  ManualOverride,
  ProficiencyLevel,
  Teacher,
} from "@/types";

type FormState = {
  courseId: string;
  courseName: string;
  shortDescription: string;
  ageGroup: string;
  audience: AudienceType;
  level: ProficiencyLevel;
  levelLabel: string;
  format: ClassFormat;
  duration: string;
  fees: string;
  startDate: string;
  endDate: string;
  classDay: string;
  classTime: string;
  locationId: string;
  teacherId: string;
  registrationOpenDate: string;
  registrationDeadline: string;
  totalSeats: string;
  availableSeats: string;
  featured: boolean;
  published: boolean;
  waitlistEnabled: boolean;
  manualOverride: ManualOverride;
};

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

const emptyForm = (courses: Course[], locations: Location[], teachers: Teacher[]): FormState => {
  const course = courses[0];
  const location = locations[0];
  return {
    courseId: course?.id || "",
    courseName: course?.name || "",
    shortDescription: course?.shortDescription || "",
    ageGroup: course?.ageGroup || "",
    audience: course?.audience || "children",
    level: course?.level || "beginner",
    levelLabel: course?.levelLabel || "Beginner",
    format: course?.format || "physical",
    duration: course?.duration || "12 weeks",
    fees: String(course?.fees ?? 0),
    startDate: todayInput(),
    endDate: todayInput(),
    classDay: "Saturday",
    classTime: "10:00 AM – 12:00 PM",
    locationId: location?.id || "",
    teacherId: teachers[0]?.id || "",
    registrationOpenDate: todayInput(),
    registrationDeadline: todayInput(),
    totalSeats: "20",
    availableSeats: "20",
    featured: false,
    published: true,
    waitlistEnabled: true,
    manualOverride: "none",
  };
};

function formFromClass(c: ClassItem): FormState {
  return {
    courseId: c.courseId,
    courseName: c.courseName,
    shortDescription: c.shortDescription,
    ageGroup: c.ageGroup,
    audience: c.audience,
    level: c.level,
    levelLabel: c.levelLabel,
    format: c.format,
    duration: c.duration,
    fees: String(c.fees),
    startDate: toDateInput(c.startDate),
    endDate: toDateInput(c.endDate),
    classDay: c.classDay,
    classTime: c.classTime,
    locationId: c.locationId,
    teacherId: c.teacherId,
    registrationOpenDate: toDateInput(c.registrationOpenDate),
    registrationDeadline: toDateInput(c.registrationDeadline),
    totalSeats: String(c.totalSeats),
    availableSeats: String(c.availableSeats),
    featured: c.featured,
    published: c.published !== false,
    waitlistEnabled: c.waitlistEnabled,
    manualOverride: c.manualOverride,
  };
}

export function ClassManager() {
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [locations, setLocations] = useState<Location[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<FormState | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/classes?all=1&t=" + Date.now(), { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load");
      const nextCourses: Course[] = data.meta?.courses || [];
      const nextLocations: Location[] = data.meta?.locations || [];
      const nextTeachers: Teacher[] = data.meta?.teachers || [];
      setClasses(data.classes || []);
      setCourses(nextCourses);
      setLocations(nextLocations);
      setTeachers(nextTeachers);
      setForm((prev) => prev || emptyForm(nextCourses, nextLocations, nextTeachers));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not load classes");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const publishedCount = useMemo(
    () => classes.filter((c) => c.published !== false).length,
    [classes],
  );

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => (prev ? { ...prev, [key]: value } : prev));
  }

  function applyCourse(courseId: string) {
    const course = courses.find((c) => c.id === courseId);
    if (!course || !form) return;
    setForm({
      ...form,
      courseId: course.id,
      courseName: course.name,
      shortDescription: course.shortDescription,
      ageGroup: course.ageGroup,
      audience: course.audience,
      level: course.level,
      levelLabel: course.levelLabel,
      format: course.format,
      duration: course.duration,
      fees: String(course.fees),
    });
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm(courses, locations, teachers));
  }

  async function saveClass(e: React.FormEvent) {
    e.preventDefault();
    if (!form) return;
    if (!form.courseName.trim()) {
      toast.error("Please enter a course / class name");
      return;
    }
    if (!form.locationId || !form.teacherId) {
      toast.error("Please select a location and teacher");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        id: editingId || undefined,
        ...form,
        fees: Number(form.fees) || 0,
        totalSeats: Number(form.totalSeats) || 0,
        availableSeats: Number(form.availableSeats) || 0,
      };

      const res = await fetch("/api/classes", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");

      toast.success(
        editingId
          ? form.published
            ? "Class updated and published"
            : "Class updated (draft)"
          : form.published
            ? "Class created and published — live on Classes page"
            : "Class created as draft",
      );
      resetForm();
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save class");
    } finally {
      setSaving(false);
    }
  }

  async function togglePublished(item: ClassItem) {
    const res = await fetch("/api/classes", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item.id, published: item.published === false }),
    });
    if (!res.ok) {
      toast.error("Could not update publish status");
      return;
    }
    toast.success(
      item.published === false ? "Class published" : "Class unpublished (hidden from public)",
    );
    await load();
  }

  async function deleteClass(item: ClassItem) {
    if (!confirm(`Delete “${item.courseName}”?`)) return;
    const res = await fetch(`/api/classes?id=${encodeURIComponent(item.id)}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      toast.error("Could not delete class");
      return;
    }
    toast.success("Class deleted");
    if (editingId === item.id) resetForm();
    await load();
  }

  if (loading && !classes.length) {
    return (
      <div className="flex items-center justify-center gap-2 py-16 text-mles-muted">
        <Loader2 className="h-5 w-5 animate-spin" /> Loading classes…
      </div>
    );
  }

  if (!form) return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-semibold text-mles-green-dark">
            Manage Classes
          </h2>
          <p className="mt-1 text-sm text-mles-muted">
            Add intakes, set schedule and seats, then publish to the public Classes page.
            {` ${publishedCount} published · ${classes.length} total.`}
          </p>
        </div>
        <Button asChild variant="outline" size="sm">
          <Link href="/classes" target="_blank">
            <ExternalLink className="h-4 w-4" /> View public Classes
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <BookOpen className="h-4 w-4" />
            {editingId ? "Edit class" : "Add new class"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={saveClass} className="space-y-4">
            <div className="grid gap-3 md:grid-cols-2">
              <div>
                <Label>Course template</Label>
                <Select value={form.courseId} onValueChange={applyCourse}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select course" />
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map((c) => (
                      <SelectItem key={c.id} value={c.id}>
                        {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="courseName">Display name</Label>
                <Input
                  id="courseName"
                  value={form.courseName}
                  onChange={(e) => updateField("courseName", e.target.value)}
                  required
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="shortDescription">Short description</Label>
                <Textarea
                  id="shortDescription"
                  className="min-h-[72px]"
                  value={form.shortDescription}
                  onChange={(e) => updateField("shortDescription", e.target.value)}
                />
              </div>
              <div>
                <Label>Location</Label>
                <Select
                  value={form.locationId}
                  onValueChange={(v) => updateField("locationId", v)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {locations.map((l) => (
                      <SelectItem key={l.id} value={l.id}>
                        {l.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Teacher</Label>
                <Select
                  value={form.teacherId}
                  onValueChange={(v) => updateField("teacherId", v)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {teachers.map((t) => (
                      <SelectItem key={t.id} value={t.id}>
                        {t.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Format</Label>
                <Select
                  value={form.format}
                  onValueChange={(v) => updateField("format", v as ClassFormat)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="physical">Physical</SelectItem>
                    <SelectItem value="online">Online</SelectItem>
                    <SelectItem value="hybrid">Hybrid</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Audience</Label>
                <Select
                  value={form.audience}
                  onValueChange={(v) => updateField("audience", v as AudienceType)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="children">Children</SelectItem>
                    <SelectItem value="youth">Youth</SelectItem>
                    <SelectItem value="adults">Adults</SelectItem>
                    <SelectItem value="all">All</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="classDay">Class day</Label>
                <Input
                  id="classDay"
                  value={form.classDay}
                  onChange={(e) => updateField("classDay", e.target.value)}
                  placeholder="Saturday"
                />
              </div>
              <div>
                <Label htmlFor="classTime">Class time</Label>
                <Input
                  id="classTime"
                  value={form.classTime}
                  onChange={(e) => updateField("classTime", e.target.value)}
                  placeholder="10:00 AM – 12:00 PM"
                />
              </div>
              <div>
                <Label htmlFor="startDate">Start date</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={form.startDate}
                  onChange={(e) => updateField("startDate", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="endDate">End date</Label>
                <Input
                  id="endDate"
                  type="date"
                  value={form.endDate}
                  onChange={(e) => updateField("endDate", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="regOpen">Registration opens</Label>
                <Input
                  id="regOpen"
                  type="date"
                  value={form.registrationOpenDate}
                  onChange={(e) => updateField("registrationOpenDate", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="regClose">Registration deadline</Label>
                <Input
                  id="regClose"
                  type="date"
                  value={form.registrationDeadline}
                  onChange={(e) => updateField("registrationDeadline", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="totalSeats">Total seats</Label>
                <Input
                  id="totalSeats"
                  type="number"
                  min={0}
                  value={form.totalSeats}
                  onChange={(e) => updateField("totalSeats", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="availableSeats">Available seats</Label>
                <Input
                  id="availableSeats"
                  type="number"
                  min={0}
                  value={form.availableSeats}
                  onChange={(e) => updateField("availableSeats", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="fees">Fees (SGD)</Label>
                <Input
                  id="fees"
                  type="number"
                  min={0}
                  value={form.fees}
                  onChange={(e) => updateField("fees", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="ageGroup">Age group</Label>
                <Input
                  id="ageGroup"
                  value={form.ageGroup}
                  onChange={(e) => updateField("ageGroup", e.target.value)}
                />
              </div>
              <div>
                <Label>Status override</Label>
                <Select
                  value={form.manualOverride}
                  onValueChange={(v) => updateField("manualOverride", v as ManualOverride)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">None (auto)</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                    <SelectItem value="postponed">Postponed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <label className="flex items-center gap-2 text-sm">
                <Checkbox
                  checked={form.published}
                  onCheckedChange={(v) => updateField("published", v === true)}
                />
                Publish to website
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
                Waitlist enabled
              </label>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button type="submit" disabled={saving}>
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                {editingId ? "Save changes" : "Create class"}
              </Button>
              {editingId ? (
                <Button type="button" variant="outline" onClick={resetForm}>
                  Cancel edit
                </Button>
              ) : null}
            </div>
          </form>
        </CardContent>
      </Card>

      <div>
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-mles-muted">
          All classes ({classes.length})
        </h3>
        <ul className="space-y-3">
          {classes.map((item) => (
            <li
              key={item.id}
              className="flex flex-col gap-3 rounded-xl border border-mles-green/10 bg-white p-3 sm:flex-row sm:items-center"
            >
              <div className="relative h-24 w-full shrink-0 overflow-hidden rounded-lg sm:h-20 sm:w-32">
                <Image
                  src={item.image}
                  alt={item.courseName}
                  fill
                  className="object-cover"
                  sizes="128px"
                  unoptimized={!item.image.startsWith("http")}
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold text-mles-green-dark">{item.courseName}</p>
                  <Badge variant={item.published !== false ? "default" : "muted"}>
                    {item.published !== false ? "Live" : "Draft"}
                  </Badge>
                  {item.featured ? <Badge variant="gold">Featured</Badge> : null}
                </div>
                <p className="mt-1 text-sm text-mles-muted">
                  {item.classDay} · {item.classTime} · {item.locationName}
                </p>
                <p className="text-xs text-mles-muted">
                  {formatSg(item.startDate)} → {formatSg(item.endDate)} · Seats{" "}
                  {item.availableSeats}/{item.totalSeats} · {item.teacherName}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setEditingId(item.id);
                    setForm(formFromClass(item));
                  }}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => void togglePublished(item)}
                >
                  {item.published === false ? (
                    <Eye className="h-4 w-4" />
                  ) : (
                    <EyeOff className="h-4 w-4" />
                  )}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="text-red-600 hover:text-red-700"
                  onClick={() => void deleteClass(item)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
