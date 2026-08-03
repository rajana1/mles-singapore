"use client";

import { Suspense, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Map, MapPin, Train, LayoutGrid } from "lucide-react";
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
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { classes, getAllUpcomingClasses, locations } from "@/data/mock";
import { images } from "@/config/images";
import { isUpcomingClass } from "@/lib/statuses";

function LocationsContent() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("all");
  const [view, setView] = useState<"cards" | "map">("cards");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const physicalLocations = locations.filter((l) => !l.isOnline);
  const onlineLocation = locations.find((l) => l.isOnline);

  const filtered = useMemo(() => {
    return physicalLocations.filter((l) => {
      if (region !== "all" && l.region !== region) return false;
      if (
        query &&
        !`${l.name} ${l.address} ${l.nearestMrt} ${l.region}`
          .toLowerCase()
          .includes(query.toLowerCase())
      )
        return false;
      return true;
    });
  }, [physicalLocations, region, query]);

  const onlineClasses = useMemo(
    () => getAllUpcomingClasses().filter((c) => c.format === "online" || c.locationId === "loc-online"),
    [],
  );

  const regions = useMemo(
    () => Array.from(new Set(physicalLocations.map((l) => l.region))).sort(),
    [physicalLocations],
  );

  const mapEmbedUrl =
    "https://maps.google.com/maps?q=Marina+Bay+Sands+Singapore&output=embed";

  return (
    <div>
      <section
        className="relative overflow-hidden py-14"
        style={{
          backgroundImage: `linear-gradient(rgba(8,61,117,.88), rgba(8,61,117,.88)), url(${images.singapore.singaporeSkyline})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container-mles text-white">
          <Breadcrumbs items={[{ label: "Class Locations" }]} />
          <h1 className="font-display text-4xl font-bold">Class Locations</h1>
          <p className="mt-2 max-w-2xl text-white/80">
            Find MLES Malayalam classes across Singapore — from Woodlands to Tampines, plus online options.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-mles">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <SectionHeading
              title="Physical locations"
              description={`${filtered.length} location${filtered.length === 1 ? "" : "s"}`}
              className="mb-0"
            />
            <div className="flex gap-2">
              <Button
                variant={view === "cards" ? "default" : "outline"}
                size="sm"
                onClick={() => setView("cards")}
              >
                <LayoutGrid className="mr-1 h-4 w-4" /> Cards
              </Button>
              <Button
                variant={view === "map" ? "default" : "outline"}
                size="sm"
                onClick={() => setView("map")}
              >
                <Map className="mr-1 h-4 w-4" /> Map
              </Button>
              <Button
                variant="outline"
                className="md:hidden"
                onClick={() => setFiltersOpen((v) => !v)}
              >
                Filters
              </Button>
            </div>
          </div>

          <div
            className={`mb-8 grid gap-3 rounded-2xl border border-mles-green/10 bg-white p-4 shadow-soft md:grid-cols-3 ${filtersOpen ? "grid" : "hidden md:grid"}`}
          >
            <div className="md:col-span-2">
              <Label>Search</Label>
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Location name, MRT or address"
              />
            </div>
            <div>
              <Label>Region</Label>
              <Select value={region} onValueChange={setRegion}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All regions</SelectItem>
                  {regions.map((r) => (
                    <SelectItem key={r} value={r}>
                      {r}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {view === "map" ? (
            <div className="space-y-6">
              <div className="overflow-hidden rounded-2xl border border-mles-green/10 shadow-soft">
                <iframe
                  title="MLES locations map"
                  src={mapEmbedUrl}
                  className="h-[420px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((l) => (
                  <Card key={l.id}>
                    <CardContent className="p-4">
                      <p className="font-semibold text-mles-green-dark">{l.name}</p>
                      <p className="mt-1 text-sm text-mles-muted">{l.region}</p>
                      <Button asChild variant="link" className="mt-2 h-auto p-0">
                        <a href={l.mapUrl} target="_blank" rel="noreferrer">
                          <ExternalLink className="mr-1 h-3 w-3" /> Open in Google Maps
                        </a>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ) : filtered.length === 0 ? (
            <p className="rounded-2xl bg-mles-cream p-8 text-center text-mles-muted">
              No locations match your search. Try a different region or keyword.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((l) => {
                const locationClasses = classes.filter(
                  (c) => c.locationId === l.id && isUpcomingClass(c),
                );
                return (
                  <Card key={l.id} className="overflow-hidden transition hover:shadow-lift">
                    <div className="relative h-44">
                      <Image src={l.image} alt={l.name} fill className="object-cover" />
                      <Badge variant="gold" className="absolute left-3 top-3">
                        {l.region}
                      </Badge>
                    </div>
                    <CardContent className="p-5">
                      <h3 className="font-display text-xl font-semibold text-mles-green-dark">
                        {l.name}
                      </h3>
                      <p className="mt-2 flex items-start gap-2 text-sm text-mles-muted">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-mles-green" />
                        {l.address}
                      </p>
                      <p className="mt-2 flex items-center gap-2 text-sm text-mles-muted">
                        <Train className="h-4 w-4 text-mles-green" />
                        {l.nearestMrt}
                      </p>
                      <p className="mt-3 text-xs text-mles-muted">
                        {locationClasses.length} upcoming class
                        {locationClasses.length === 1 ? "" : "es"}
                      </p>
                      <div className="mt-4 flex gap-2">
                        <Button asChild size="sm" variant="outline">
                          <a href={l.mapUrl} target="_blank" rel="noreferrer">
                            Directions
                          </a>
                        </Button>
                        <Button asChild size="sm" variant="gold">
                          <Link href={`/classes?location=${l.id}`}>View Classes</Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {onlineLocation && (
        <section className="section-pad bg-mles-green-light/30">
          <div className="container-mles">
            <SectionHeading
              title="Online Classes"
              description="Learn Malayalam from home via live online sessions."
            />
            <Card className="mb-8 overflow-hidden">
              <div className="grid md:grid-cols-2">
                <div className="relative min-h-[200px]">
                  <Image
                    src={onlineLocation.image}
                    alt={onlineLocation.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="flex flex-col justify-center p-6">
                  <Badge variant="info" className="mb-2 w-fit">
                    Online
                  </Badge>
                  <h3 className="font-display text-2xl font-semibold text-mles-green-dark">
                    {onlineLocation.name}
                  </h3>
                  <p className="mt-2 text-sm text-mles-muted">{onlineLocation.address}</p>
                  <Button asChild variant="gold" className="mt-4 w-fit">
                    <Link href="/classes?format=online">Browse Online Classes</Link>
                  </Button>
                </CardContent>
              </div>
            </Card>
            {onlineClasses.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {onlineClasses.map((item) => (
                  <ClassCard key={item.id} item={item} />
                ))}
              </div>
            ) : (
              <p className="text-mles-muted">No online intakes currently open. Check back soon.</p>
            )}
          </div>
        </section>
      )}
    </div>
  );
}

export default function LocationsPage() {
  return (
    <Suspense fallback={<div className="container-mles py-20">Loading locations...</div>}>
      <LocationsContent />
    </Suspense>
  );
}
