"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Camera, Loader2, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SectionHeading } from "@/components/layout/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { images } from "@/config/images";
import { formatSg } from "@/lib/date";
import type { MediaAlbum, MediaPhoto } from "@/types/media";

function PhotoImage({ src, alt }: { src: string; alt: string }) {
  const local = src.startsWith("/uploads");
  return (
    <Image
      src={src}
      alt={alt}
      fill
      className="object-cover transition group-hover:scale-105"
      sizes="(max-width:768px) 50vw, 25vw"
      unoptimized={local}
    />
  );
}

export default function EventPhotosPage() {
  const [albums, setAlbums] = useState<MediaAlbum[]>([]);
  const [photos, setPhotos] = useState<MediaPhoto[]>([]);
  const [loading, setLoading] = useState(true);
  const [tag, setTag] = useState("all");
  const [activeAlbumId, setActiveAlbumId] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch("/api/media?t=" + Date.now(), { cache: "no-store" });
        const data = await res.json();
        if (cancelled) return;
        const publishedAlbums = (data.albums || []).filter((a: MediaAlbum) => a.published);
        const publishedIds = new Set(publishedAlbums.map((a: MediaAlbum) => a.id));
        setAlbums(publishedAlbums);
        setPhotos(
          (data.photos || []).filter((p: MediaPhoto) => publishedIds.has(p.albumId)),
        );
      } catch {
        if (!cancelled) {
          setAlbums([]);
          setPhotos([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void load();

    const onFocus = () => {
      void load();
    };
    window.addEventListener("focus", onFocus);

    return () => {
      cancelled = true;
      window.removeEventListener("focus", onFocus);
    };
  }, []);

  const tags = useMemo(
    () => Array.from(new Set(albums.map((a) => a.eventTag))).sort(),
    [albums],
  );

  const filteredAlbums = useMemo(
    () => albums.filter((a) => (tag === "all" ? true : a.eventTag === tag)),
    [albums, tag],
  );

  const activeAlbum = albums.find((a) => a.id === activeAlbumId) || null;
  const albumPhotos = useMemo(
    () => photos.filter((p) => p.albumId === activeAlbumId),
    [photos, activeAlbumId],
  );

  return (
    <div>
      <section
        className="relative overflow-hidden py-14"
        style={{
          backgroundImage: `linear-gradient(rgba(8,61,117,.88), rgba(8,61,117,.88)), url(${images.education.celebration})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container-mles text-white">
          <Breadcrumbs
            items={[
              { label: "Events", href: "/events" },
              { label: "Event Photos" },
            ]}
          />
          <div className="flex items-center gap-3">
            <Camera className="h-8 w-8 text-mles-gold" />
            <h1 className="font-display text-4xl font-bold">Recent Event Photos</h1>
          </div>
          <p className="mt-2 max-w-2xl text-white/80">
            Browse photo albums from MLES competitions, celebrations, performances and community
            programmes in Singapore.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-mles">
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-20 text-mles-muted">
              <Loader2 className="h-5 w-5 animate-spin" /> Loading albums…
            </div>
          ) : !activeAlbum ? (
            <>
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <SectionHeading
                  title="Event albums"
                  description={`${filteredAlbums.length} published album${filteredAlbums.length === 1 ? "" : "s"}`}
                  className="mb-0"
                />
                <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setLoading(true);
                      fetch("/api/media?t=" + Date.now(), { cache: "no-store" })
                        .then((r) => r.json())
                        .then((data) => {
                          const publishedAlbums = (data.albums || []).filter(
                            (a: MediaAlbum) => a.published,
                          );
                          const publishedIds = new Set(
                            publishedAlbums.map((a: MediaAlbum) => a.id),
                          );
                          setAlbums(publishedAlbums);
                          setPhotos(
                            (data.photos || []).filter((p: MediaPhoto) =>
                              publishedIds.has(p.albumId),
                            ),
                          );
                        })
                        .finally(() => setLoading(false));
                    }}
                  >
                    Refresh
                  </Button>
                  <div className="w-full sm:w-56">
                    <Select value={tag} onValueChange={setTag}>
                      <SelectTrigger>
                        <SelectValue placeholder="Filter by type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All event types</SelectItem>
                        {tags.map((t) => (
                          <SelectItem key={t} value={t}>
                            {t}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {filteredAlbums.length === 0 ? (
                <Card>
                  <CardContent className="p-10 text-center text-mles-muted">
                    No event photo albums have been published yet. Please check back soon.
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
                  {filteredAlbums.map((album) => {
                    const count = photos.filter((p) => p.albumId === album.id).length;
                    return (
                      <button
                        key={album.id}
                        type="button"
                        onClick={() => setActiveAlbumId(album.id)}
                        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-mles-green/10 bg-white text-left shadow-soft transition hover:shadow-lift"
                      >
                        <div className="relative aspect-[16/10] w-full shrink-0 bg-mles-cream">
                          {album.coverUrl ? (
                            <PhotoImage src={album.coverUrl} alt="" />
                          ) : null}
                        </div>
                        <div className="flex flex-1 flex-col p-4">
                          <Badge variant="gold" className="mb-2 w-fit">
                            {album.eventTag}
                          </Badge>
                          <h2 className="min-h-[3rem] font-display text-lg font-semibold leading-snug text-mles-green-dark line-clamp-2">
                            {album.title}
                          </h2>
                          <p className="mt-1 text-xs text-mles-muted">
                            {formatSg(album.eventDate)} · {count} photo{count === 1 ? "" : "s"}
                          </p>
                          <p className="mt-2 line-clamp-2 text-sm text-mles-muted">
                            {album.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="mt-10 flex flex-wrap gap-3">
                <Button asChild variant="outline">
                  <Link href="/gallery">Full gallery</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/events">Upcoming events</Link>
                </Button>
              </div>
            </>
          ) : (
            <>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setActiveAlbumId(null);
                      setLightbox(null);
                    }}
                  >
                    <ChevronLeft className="h-4 w-4" /> All albums
                  </Button>
                  <h2 className="mt-2 font-display text-3xl font-bold text-mles-green-dark">
                    {activeAlbum.title}
                  </h2>
                  <p className="mt-1 text-sm text-mles-muted">
                    {formatSg(activeAlbum.eventDate)} · {activeAlbum.eventTag}
                  </p>
                  {activeAlbum.description && (
                    <p className="mt-2 max-w-2xl text-mles-muted">{activeAlbum.description}</p>
                  )}
                </div>
                <Badge variant="default">{albumPhotos.length} photos</Badge>
              </div>

              {albumPhotos.length === 0 ? (
                <p className="rounded-2xl bg-mles-cream p-8 text-center text-mles-muted">
                  Photos for this album will appear here once uploaded by administrators.
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
                  {albumPhotos.map((photo, index) => (
                    <button
                      key={photo.id}
                      type="button"
                      className="group relative aspect-square overflow-hidden rounded-2xl"
                      onClick={() => setLightbox(index)}
                    >
                      <PhotoImage src={photo.url} alt={photo.caption} />
                      <span className="absolute inset-x-0 bottom-0 bg-black/50 p-2 text-left text-xs text-white opacity-0 transition group-hover:opacity-100">
                        {photo.caption}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <Dialog open={lightbox !== null} onOpenChange={(o) => !o && setLightbox(null)}>
        <DialogContent className="max-w-4xl border-0 bg-transparent p-0 shadow-none">
          <DialogTitle className="sr-only">Event photo</DialogTitle>
          {lightbox !== null && albumPhotos[lightbox] && (
            <div className="relative overflow-hidden rounded-2xl bg-black">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={albumPhotos[lightbox].url}
                  alt={albumPhotos[lightbox].caption}
                  fill
                  className="object-contain"
                  unoptimized={albumPhotos[lightbox].url.startsWith("/uploads")}
                />
              </div>
              <p className="p-3 text-center text-sm text-white">
                {albumPhotos[lightbox].caption}
              </p>
              <button
                type="button"
                className="absolute right-3 top-3 rounded-full bg-black/50 p-2 text-white"
                onClick={() => setLightbox(null)}
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
              {albumPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white"
                    onClick={() =>
                      setLightbox((i) =>
                        i === null ? 0 : (i - 1 + albumPhotos.length) % albumPhotos.length,
                      )
                    }
                    aria-label="Previous"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white"
                    onClick={() =>
                      setLightbox((i) => (i === null ? 0 : (i + 1) % albumPhotos.length))
                    }
                    aria-label="Next"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
