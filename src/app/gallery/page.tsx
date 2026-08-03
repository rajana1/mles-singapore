"use client";

import { Suspense, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";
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
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { galleryAlbums, galleryItems } from "@/data/mock";
import { images } from "@/config/images";

function GalleryContent() {
  const [year, setYear] = useState("all");
  const [eventTag, setEventTag] = useState("all");
  const [activeAlbum, setActiveAlbum] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const years = useMemo(
    () => Array.from(new Set(galleryAlbums.map((a) => a.year))).sort((a, b) => b - a),
    [],
  );

  const eventTags = useMemo(
    () => Array.from(new Set(galleryAlbums.map((a) => a.eventTag))).sort(),
    [],
  );

  const filteredAlbums = useMemo(() => {
    return galleryAlbums.filter((a) => {
      if (year !== "all" && a.year !== Number(year)) return false;
      if (eventTag !== "all" && a.eventTag !== eventTag) return false;
      return true;
    });
  }, [year, eventTag]);

  const albumItems = useMemo(() => {
    if (!activeAlbum) return [];
    return galleryItems.filter((i) => i.albumId === activeAlbum);
  }, [activeAlbum]);

  const lightboxItem =
    lightboxIndex !== null && albumItems[lightboxIndex] ? albumItems[lightboxIndex] : null;

  return (
    <div>
      <section
        className="relative overflow-hidden py-14"
        style={{
          backgroundImage: `linear-gradient(rgba(8,61,117,.88), rgba(8,61,117,.88)), url(${images.singapore.heliconiaBridge})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container-mles text-white">
          <Breadcrumbs items={[{ label: "Gallery" }]} />
          <h1 className="font-display text-4xl font-bold">Photo Gallery</h1>
          <p className="mt-2 max-w-2xl text-white/80">
            Moments from MLES classes, cultural celebrations and community events across Singapore.
          </p>
          <div className="mt-5">
            <Link
              href="/events/photos"
              className="inline-flex h-11 items-center rounded-xl bg-mles-gold px-5 text-sm font-semibold text-white shadow-soft hover:bg-mles-gold-dark"
            >
              Recent event photos
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-mles">
          {!activeAlbum ? (
            <>
              <div className="mb-6 flex items-center justify-between gap-3">
                <SectionHeading
                  title="Albums"
                  description={`${filteredAlbums.length} album${filteredAlbums.length === 1 ? "" : "s"}`}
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
                className={`mb-8 grid gap-3 rounded-2xl border border-mles-green/10 bg-white p-4 shadow-soft md:grid-cols-2 ${filtersOpen ? "grid" : "hidden md:grid"}`}
              >
                <div>
                  <Label>Year</Label>
                  <Select value={year} onValueChange={setYear}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All years</SelectItem>
                      {years.map((y) => (
                        <SelectItem key={y} value={String(y)}>
                          {y}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Event</Label>
                  <Select value={eventTag} onValueChange={setEventTag}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All events</SelectItem>
                      {eventTags.map((t) => (
                        <SelectItem key={t} value={t}>
                          {t}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {filteredAlbums.length === 0 ? (
                <p className="rounded-2xl bg-mles-cream p-8 text-center text-mles-muted">
                  No albums match your filters.
                </p>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredAlbums.map((album) => (
                    <button
                      key={album.id}
                      type="button"
                      onClick={() => setActiveAlbum(album.id)}
                      className="text-left"
                    >
                      <Card className="overflow-hidden transition hover:shadow-lift">
                        <div className="relative h-48">
                          <Image
                            src={album.coverImage}
                            alt={album.title}
                            fill
                            className="object-cover"
                          />
                          {album.featured && (
                            <Badge variant="gold" className="absolute left-3 top-3">
                              Featured
                            </Badge>
                          )}
                        </div>
                        <CardContent className="p-5">
                          <p className="text-xs text-mles-gold-dark">
                            {album.year} · {album.eventTag}
                          </p>
                          <h3 className="font-display text-xl font-semibold text-mles-green-dark">
                            {album.title}
                          </h3>
                          <p className="mt-2 text-sm text-mles-muted">{album.description}</p>
                          <p className="mt-2 text-xs text-mles-muted">
                            {album.itemCount} photos
                          </p>
                        </CardContent>
                      </Card>
                    </button>
                  ))}
                </div>
              )}
            </>
          ) : (
            <>
              {(() => {
                const album = galleryAlbums.find((a) => a.id === activeAlbum);
                if (!album) return null;
                return (
                  <>
                    <div className="mb-6 flex items-center justify-between">
                      <SectionHeading title={album.title} description={album.description} />
                      <Button variant="outline" onClick={() => setActiveAlbum(null)}>
                        Back to Albums
                      </Button>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                      {albumItems.map((item, i) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setLightboxIndex(i)}
                          className="group relative aspect-square overflow-hidden rounded-2xl shadow-soft"
                        >
                          <Image
                            src={item.url}
                            alt={item.caption}
                            fill
                            className="object-cover transition group-hover:scale-105"
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                            <p className="text-left text-xs text-white line-clamp-2">
                              {item.caption}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </>
                );
              })()}
            </>
          )}
        </div>
      </section>

      <Dialog
        open={lightboxIndex !== null}
        onOpenChange={(open) => !open && setLightboxIndex(null)}
      >
        <DialogContent className="max-w-4xl border-0 bg-black/95 p-0 text-white">
          {lightboxItem && lightboxIndex !== null && (
            <>
              <DialogTitle className="sr-only">{lightboxItem.caption}</DialogTitle>
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={lightboxItem.url}
                  alt={lightboxItem.caption}
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex items-center justify-between p-4">
                <p className="text-sm text-white/90">{lightboxItem.caption}</p>
                <div className="flex gap-2">
                  <Button
                    size="icon"
                    variant="ghost"
                    className="text-white hover:bg-white/10"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + albumItems.length) % albumItems.length,
                      )
                    }
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="text-white hover:bg-white/10"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % albumItems.length)
                    }
                  >
                    <ChevronRight className="h-5 w-5" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="text-white hover:bg-white/10"
                    onClick={() => setLightboxIndex(null)}
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function GalleryPage() {
  return (
    <Suspense fallback={<div className="container-mles py-20">Loading gallery...</div>}>
      <GalleryContent />
    </Suspense>
  );
}
