"use client";

import { useEffect, useMemo, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SectionHeading } from "@/components/layout/section-heading";
import { ClassCard } from "@/components/classes/class-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { locations } from "@/data/mock";
import { getPrimaryClassStatus, isUpcomingClass } from "@/lib/statuses";
import { images } from "@/config/images";
import type { ClassItem } from "@/types";

function ClassesContent() {
  const params = useSearchParams();
  const [all, setAll] = useState<ClassItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [audience, setAudience] = useState(params.get("audience") || "all");
  const [level, setLevel] = useState(params.get("level") || "all");
  const [format, setFormat] = useState(params.get("format") || "all");
  const [location, setLocation] = useState("all");
  const [day, setDay] = useState("all");
  const [status, setStatus] = useState("all");
  const [query, setQuery] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/classes?upcoming=1&t=" + Date.now(), {
          cache: "no-store",
        });
        const data = await res.json();
        if (!cancelled) {
          const list: ClassItem[] = data.classes || [];
          setAll(list.filter((c) => isUpcomingClass(c)));
        }
      } catch {
        if (!cancelled) setAll([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(() => {
    return all.filter((c) => {
      if (audience !== "all" && c.audience !== audience && c.audience !== "all") return false;
      if (level !== "all" && c.level !== level) return false;
      if (format !== "all" && c.format !== format) return false;
      if (location !== "all" && c.locationId !== location) return false;
      if (day !== "all" && !c.classDay.toLowerCase().includes(day.toLowerCase())) return false;
      if (status !== "all" && !getPrimaryClassStatus(c).toLowerCase().includes(status.toLowerCase()))
        return false;
      if (
        query &&
        !`${c.courseName} ${c.shortDescription} ${c.locationName}`
          .toLowerCase()
          .includes(query.toLowerCase())
      )
        return false;
      return true;
    });
  }, [all, audience, level, format, location, day, status, query]);

  return (
    <div>
      <section
        className="relative overflow-hidden py-14"
        style={{
          backgroundImage: `linear-gradient(rgba(8,61,117,.88), rgba(8,61,117,.88)), url(${images.singapore.gardensByTheBay})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container-mles text-white">
          <Breadcrumbs items={[{ label: "Malayalam Classes" }]} />
          <h1 className="font-display text-4xl font-bold">Malayalam Classes</h1>
          <p className="mt-2 max-w-2xl text-white/80">
            Browse upcoming intakes across Singapore. Filter by age group, level, format and location.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-mles">
          <div className="mb-6 flex items-center justify-between gap-3">
            <SectionHeading
              title="Upcoming intakes"
              description={
                loading
                  ? "Loading…"
                  : `${filtered.length} class${filtered.length === 1 ? "" : "es"} available`
              }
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
            className={`mb-8 grid gap-3 rounded-2xl border border-mles-green/10 bg-white p-4 shadow-soft md:grid-cols-3 lg:grid-cols-4 ${filtersOpen ? "grid" : "hidden md:grid"}`}
          >
            <div>
              <Label>Search</Label>
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Course or location"
              />
            </div>
            <div>
              <Label>Audience</Label>
              <Select value={audience} onValueChange={setAudience}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="children">Children</SelectItem>
                  <SelectItem value="youth">Youth / teens</SelectItem>
                  <SelectItem value="adults">Adults</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Level</Label>
              <Select value={level} onValueChange={setLevel}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All levels</SelectItem>
                  <SelectItem value="pre-primary">Pre-primary</SelectItem>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="elementary">Elementary</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                  <SelectItem value="conversational">Conversational</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Format</Label>
              <Select value={format} onValueChange={setFormat}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="physical">Physical</SelectItem>
                  <SelectItem value="online">Online</SelectItem>
                  <SelectItem value="hybrid">Hybrid</SelectItem>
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
              <Label>Class day</Label>
              <Select value={day} onValueChange={setDay}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any day</SelectItem>
                  <SelectItem value="saturday">Saturday</SelectItem>
                  <SelectItem value="sunday">Sunday</SelectItem>
                  <SelectItem value="friday">Friday</SelectItem>
                  <SelectItem value="wednesday">Wednesday</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Registration status</Label>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="open">Registration Open</SelectItem>
                  <SelectItem value="closing">Closing Soon</SelectItem>
                  <SelectItem value="few">Few Seats</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {loading ? (
            <p className="rounded-2xl bg-mles-cream p-8 text-center text-mles-muted">
              Loading classes…
            </p>
          ) : filtered.length === 0 ? (
            <p className="rounded-2xl bg-mles-cream p-8 text-center text-mles-muted">
              No classes match your filters. Try adjusting age group, location or format.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item) => (
                <ClassCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default function ClassesPage() {
  return (
    <Suspense fallback={<div className="container-mles py-20">Loading classes...</div>}>
      <ClassesContent />
    </Suspense>
  );
}
