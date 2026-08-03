"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import {
  ImagePlus,
  Loader2,
  Trash2,
  Upload,
  Eye,
  EyeOff,
  FolderPlus,
  ExternalLink,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import type { MediaAlbum, MediaPhoto } from "@/types/media";
import { formatSg } from "@/lib/date";

const EVENT_TAGS = [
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

function MediaImg({ src, alt }: { src: string; alt: string }) {
  const local = src.startsWith("/uploads") || src.startsWith("blob:");
  return (
    <Image
      src={src}
      alt={alt}
      fill
      className="object-cover"
      sizes="(max-width:768px) 50vw, 25vw"
      unoptimized={local || !src.startsWith("http")}
    />
  );
}

export function EventPhotoManager() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [albums, setAlbums] = useState<MediaAlbum[]>([]);
  const [photos, setPhotos] = useState<MediaPhoto[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedAlbumId, setSelectedAlbumId] = useState<string>("");
  const [uploading, setUploading] = useState(false);
  const [creating, setCreating] = useState(false);
  const [pendingFiles, setPendingFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [eventDate, setEventDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [eventTag, setEventTag] = useState(EVENT_TAGS[0]);
  const [featuredAlbum, setFeaturedAlbum] = useState(true);
  const [publishNow, setPublishNow] = useState(true);
  const [caption, setCaption] = useState("");

  const load = useCallback(async (preferId?: string) => {
    setLoading(true);
    try {
      const res = await fetch("/api/media?t=" + Date.now(), { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to load");
      const data = await res.json();
      const nextAlbums: MediaAlbum[] = data.albums || [];
      setAlbums(nextAlbums);
      setPhotos(data.photos || []);
      setSelectedAlbumId((prev) => preferId || prev || nextAlbums[0]?.id || "");
    } catch {
      toast.error("Could not load event photos");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    return () => {
      previews.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previews]);

  const selectedAlbum = useMemo(
    () => albums.find((a) => a.id === selectedAlbumId),
    [albums, selectedAlbumId],
  );

  const albumPhotos = useMemo(
    () => photos.filter((p) => p.albumId === selectedAlbumId),
    [photos, selectedAlbumId],
  );

  function clearPending() {
    previews.forEach((url) => URL.revokeObjectURL(url));
    setPendingFiles([]);
    setPreviews([]);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function onPickFiles(fileList: FileList | null) {
    if (!fileList?.length) return;
    const files = Array.from(fileList).filter((f) => f.type.startsWith("image/"));
    if (!files.length) {
      toast.error("Please choose image files only");
      return;
    }
    previews.forEach((url) => URL.revokeObjectURL(url));
    setPendingFiles(files);
    setPreviews(files.map((f) => URL.createObjectURL(f)));
  }

  async function createAlbum(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) {
      toast.error("Please enter an event / album title");
      return;
    }
    setCreating(true);
    try {
      const res = await fetch("/api/media/albums", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          eventDate: new Date(eventDate).toISOString(),
          eventTag,
          featured: featuredAlbum,
          published: publishNow,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Create failed");

      toast.success(
        publishNow
          ? "Event album created and published — upload photos below"
          : "Event album created as draft — upload photos below",
      );
      setTitle("");
      setDescription("");
      await load(data.album.id);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not create album");
    } finally {
      setCreating(false);
    }
  }

  async function uploadPending() {
    if (!pendingFiles.length) {
      toast.error("Choose one or more photos first");
      return;
    }
    if (!selectedAlbumId) {
      toast.error("Create or select an event album first");
      return;
    }

    setUploading(true);
    try {
      const form = new FormData();
      form.set("albumId", selectedAlbumId);
      form.set("caption", caption.trim() || "Event photo");
      form.set("featured", "false");
      pendingFiles.forEach((file) => form.append("files", file));

      const res = await fetch("/api/media/upload", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");

      const count = data.photos?.length || 0;
      toast.success(
        `${count} photo${count === 1 ? "" : "s"} uploaded${
          selectedAlbum?.published ? " — now live on Event Photos" : " — publish the album to go live"
        }`,
      );
      clearPending();
      setCaption("");
      await load(selectedAlbumId);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  async function togglePublished() {
    if (!selectedAlbum) return;
    const res = await fetch("/api/media/albums", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: selectedAlbum.id, published: !selectedAlbum.published }),
    });
    if (!res.ok) {
      toast.error("Could not update album");
      return;
    }
    toast.success(
      selectedAlbum.published
        ? "Album unpublished (hidden from public page)"
        : "Album published — visible on Event Photos page",
    );
    await load(selectedAlbum.id);
  }

  async function deletePhoto(id: string) {
    if (!confirm("Delete this photo?")) return;
    const res = await fetch(`/api/media/upload?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      toast.error("Could not delete photo");
      return;
    }
    toast.success("Photo deleted");
    await load(selectedAlbumId);
  }

  async function deleteAlbum() {
    if (!selectedAlbum) return;
    if (!confirm(`Delete event “${selectedAlbum.title}” and all its photos?`)) return;
    const res = await fetch(`/api/media/albums?id=${encodeURIComponent(selectedAlbum.id)}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      toast.error("Could not delete album");
      return;
    }
    toast.success("Event album deleted");
    clearPending();
    setSelectedAlbumId("");
    await load();
  }

  if (loading && !albums.length) {
    return (
      <div className="flex items-center justify-center gap-2 py-16 text-mles-muted">
        <Loader2 className="h-5 w-5 animate-spin" /> Loading event photos…
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-semibold text-mles-green-dark">
            Recent Event Photos
          </h2>
          <p className="mt-1 text-sm text-mles-muted">
            1) Create an event album · 2) Upload multiple photos · 3) Publish — they appear on the
            public Event Photos page.
          </p>
        </div>
        <Button asChild variant="outline" size="sm">
          <Link href="/events/photos" target="_blank">
            <ExternalLink className="h-4 w-4" /> View public page
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Step 1 — create event */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-mles-green text-xs text-white">
                1
              </span>
              Create event album
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={createAlbum} className="space-y-3">
              <div>
                <Label htmlFor="album-title">Event / album title</Label>
                <Input
                  id="album-title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Onam Celebration 2026"
                  required
                />
              </div>
              <div>
                <Label htmlFor="album-desc">Short description</Label>
                <Textarea
                  id="album-desc"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={2}
                  placeholder="What happened at this event?"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <Label>Event date</Label>
                  <Input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                  />
                </div>
                <div>
                  <Label>Event type</Label>
                  <Select value={eventTag} onValueChange={setEventTag}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {EVENT_TAGS.map((tag) => (
                        <SelectItem key={tag} value={tag}>
                          {tag}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <label className="flex items-center gap-2 text-sm">
                <Checkbox
                  checked={publishNow}
                  onCheckedChange={(v) => setPublishNow(v === true)}
                />
                Publish immediately (show on public page)
              </label>
              <label className="flex items-center gap-2 text-sm">
                <Checkbox
                  checked={featuredAlbum}
                  onCheckedChange={(v) => setFeaturedAlbum(v === true)}
                />
                Mark as featured
              </label>
              <Button type="submit" variant="gold" disabled={creating} className="w-full sm:w-auto">
                {creating ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <FolderPlus className="h-4 w-4" />
                )}
                Create event album
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Step 2 — upload multiple */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-mles-green text-xs text-white">
                2
              </span>
              Upload multiple photos
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <Label>Event album</Label>
              <Select value={selectedAlbumId} onValueChange={setSelectedAlbumId}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose album" />
                </SelectTrigger>
                <SelectContent>
                  {albums.map((a) => (
                    <SelectItem key={a.id} value={a.id}>
                      {a.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {selectedAlbum && (
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <Badge variant="gold">{selectedAlbum.eventTag}</Badge>
                <Badge variant={selectedAlbum.published ? "success" : "muted"}>
                  {selectedAlbum.published ? "Published (live)" : "Draft (hidden)"}
                </Badge>
                <span className="text-mles-muted">{formatSg(selectedAlbum.eventDate)}</span>
              </div>
            )}

            <div>
              <Label htmlFor="caption">Caption for this batch (optional)</Label>
              <Input
                id="caption"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="e.g. Prize presentation"
              />
            </div>

            <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-mles-green/25 bg-mles-cream/50 px-4 py-6 text-center transition hover:border-mles-green/50 hover:bg-mles-green/5">
              <ImagePlus className="h-8 w-8 text-mles-green" />
              <span className="text-sm font-semibold text-mles-green-dark">
                Choose multiple photos
              </span>
              <span className="text-xs text-mles-muted">
                Select several images at once · JPG, PNG, WebP, GIF · max 8MB each
              </span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                multiple
                className="hidden"
                disabled={!selectedAlbumId || uploading}
                onChange={(e) => onPickFiles(e.target.files)}
              />
            </label>

            {pendingFiles.length > 0 && (
              <div className="space-y-3 rounded-xl border border-mles-green/10 bg-white p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-mles-green-dark">
                    {pendingFiles.length} photo{pendingFiles.length === 1 ? "" : "s"} ready
                  </p>
                  <button
                    type="button"
                    className="text-xs text-mles-muted hover:text-mles-red"
                    onClick={clearPending}
                  >
                    Clear
                  </button>
                </div>
                <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
                  {previews.map((src, i) => (
                    <div key={src} className="relative aspect-square overflow-hidden rounded-lg">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={src} alt={pendingFiles[i]?.name} className="h-full w-full object-cover" />
                      <button
                        type="button"
                        className="absolute right-1 top-1 rounded-full bg-black/60 p-0.5 text-white"
                        onClick={() => {
                          URL.revokeObjectURL(src);
                          setPendingFiles((files) => files.filter((_, idx) => idx !== i));
                          setPreviews((urls) => urls.filter((_, idx) => idx !== i));
                        }}
                        aria-label="Remove"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
                <Button
                  type="button"
                  className="w-full"
                  variant="gold"
                  disabled={uploading || !selectedAlbumId}
                  onClick={() => void uploadPending()}
                >
                  {uploading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Upload className="h-4 w-4" />
                  )}
                  Upload {pendingFiles.length} photo{pendingFiles.length === 1 ? "" : "s"}
                </Button>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => void togglePublished()}
                disabled={!selectedAlbum}
              >
                {selectedAlbum?.published ? (
                  <>
                    <EyeOff className="h-4 w-4" /> Unpublish
                  </>
                ) : (
                  <>
                    <Eye className="h-4 w-4" /> Publish to public page
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="text-mles-red"
                onClick={() => void deleteAlbum()}
                disabled={!selectedAlbum}
              >
                <Trash2 className="h-4 w-4" /> Delete album
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Photos in selected album */}
      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2">
          <CardTitle className="text-base">
            Photos in album {selectedAlbum ? `— ${selectedAlbum.title}` : ""}
          </CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant="default">{albumPhotos.length} photos</Badge>
            {selectedAlbum?.published && (
              <Button asChild size="sm" variant="outline">
                <Link href="/events/photos" target="_blank">
                  See on website
                </Link>
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {albumPhotos.length === 0 ? (
            <p className="rounded-xl bg-mles-cream p-8 text-center text-sm text-mles-muted">
              No photos yet. Use step 2 to upload multiple images for this event.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {albumPhotos.map((photo) => (
                <div
                  key={photo.id}
                  className="group relative aspect-square overflow-hidden rounded-xl border border-mles-green/10"
                >
                  <MediaImg src={photo.url} alt={photo.caption} />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-2 opacity-0 transition group-hover:opacity-100">
                    <p className="truncate text-[11px] text-white">{photo.caption}</p>
                    <Button
                      type="button"
                      size="sm"
                      variant="accent"
                      className="mt-1 h-7 px-2"
                      onClick={() => void deletePhoto(photo.id)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">All event albums</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {albums.length === 0 && (
            <p className="text-sm text-mles-muted">No albums yet — create one in step 1.</p>
          )}
          {albums.map((album) => {
            const count = photos.filter((p) => p.albumId === album.id).length;
            return (
              <button
                key={album.id}
                type="button"
                onClick={() => setSelectedAlbumId(album.id)}
                className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
                  selectedAlbumId === album.id
                    ? "border-mles-green bg-mles-green/5"
                    : "border-mles-green/10 hover:bg-mles-cream/60"
                }`}
              >
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-mles-cream">
                  {album.coverUrl ? <MediaImg src={album.coverUrl} alt={album.title} /> : null}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-mles-green-dark">{album.title}</p>
                  <p className="text-xs text-mles-muted">
                    {formatSg(album.eventDate)} · {count} photos · {album.eventTag}
                  </p>
                </div>
                <Badge variant={album.published ? "success" : "muted"}>
                  {album.published ? "Live" : "Draft"}
                </Badge>
              </button>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
