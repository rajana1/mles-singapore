"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  ExternalLink,
  ImagePlus,
  Loader2,
  Trash2,
  Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import type { HomepageSlide } from "@/types";

function SlideImg({ src, alt }: { src: string; alt: string }) {
  const local = src.startsWith("/") || src.startsWith("blob:");
  return (
    <Image
      src={src}
      alt={alt}
      fill
      className="object-cover"
      sizes="(max-width:768px) 100vw, 320px"
      unoptimized={local || !src.startsWith("http")}
    />
  );
}

export function SliderManager() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [slides, setSlides] = useState<HomepageSlide[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const [headline, setHeadline] = useState("Malayalam Classes Now Open");
  const [description, setDescription] = useState(
    "Help your child learn, speak, read and write Malayalam with engaging classes in Singapore.",
  );
  const [buttonLabel, setButtonLabel] = useState("Register Now");
  const [buttonLink, setButtonLink] = useState("/register");
  const [active, setActive] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/slider?all=1&t=" + Date.now(), { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to load");
      const data = await res.json();
      setSlides(data.slides || []);
    } catch {
      toast.error("Could not load homepage slides");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function onPickFile(file: File | null) {
    if (preview) URL.revokeObjectURL(preview);
    if (!file) {
      setPendingFile(null);
      setPreview(null);
      return;
    }
    if (!file.type.startsWith("image/")) {
      toast.error("Please choose an image file");
      return;
    }
    setPendingFile(file);
    setPreview(URL.createObjectURL(file));
  }

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!pendingFile) {
      toast.error("Choose an image for the slide");
      return;
    }
    if (!headline.trim()) {
      toast.error("Headline is required");
      return;
    }

    setUploading(true);
    try {
      const form = new FormData();
      form.append("file", pendingFile);
      form.append("headline", headline.trim());
      form.append("description", description.trim());
      form.append("buttonLabel", buttonLabel.trim());
      form.append("buttonLink", buttonLink.trim());
      form.append("active", active ? "true" : "false");

      const res = await fetch("/api/slider", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");

      toast.success("Slide added to homepage");
      onPickFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  async function patchSlide(id: string, body: Record<string, unknown>) {
    try {
      const res = await fetch("/api/slider", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...body }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Update failed");
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed");
    }
  }

  async function removeSlide(id: string) {
    if (!confirm("Remove this slide from the homepage?")) return;
    try {
      const res = await fetch(`/api/slider?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Delete failed");
      toast.success("Slide removed");
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Delete failed");
    }
  }

  async function moveSlide(id: string, direction: "up" | "down") {
    const sorted = [...slides].sort((a, b) => a.displayOrder - b.displayOrder);
    const idx = sorted.findIndex((s) => s.id === id);
    if (idx < 0) return;
    const swapIdx = direction === "up" ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= sorted.length) return;

    const a = sorted[idx];
    const b = sorted[swapIdx];
    const aOrder = a.displayOrder;
    const bOrder = b.displayOrder;
    try {
      // Sequential so manifest writes don't race
      const resA = await fetch("/api/slider", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: a.id, displayOrder: bOrder }),
      });
      if (!resA.ok) throw new Error("Reorder failed");
      const resB = await fetch("/api/slider", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: b.id, displayOrder: aOrder }),
      });
      if (!resB.ok) throw new Error("Reorder failed");
      await load();
    } catch {
      toast.error("Could not reorder slides");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-mles-green-dark">
            Homepage Slider
          </h2>
          <p className="mt-1 text-sm text-mles-muted">
            Upload photos to rotate on the front page. Changes appear immediately.
          </p>
        </div>
        <Button asChild variant="outline" size="sm">
          <Link href="/" target="_blank" rel="noreferrer">
            View homepage
            <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <ImagePlus className="h-4 w-4 text-mles-green" />
            Add slide
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleUpload} className="grid gap-4 md:grid-cols-2">
            <div className="space-y-3">
              <div>
                <Label htmlFor="slide-file">Image</Label>
                <Input
                  id="slide-file"
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="mt-1.5"
                  onChange={(e) => onPickFile(e.target.files?.[0] || null)}
                />
                <p className="mt-1 text-xs text-mles-muted">JPG, PNG or WebP, up to 8MB</p>
              </div>
              <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-mles-green/5">
                {preview ? (
                  <SlideImg src={preview} alt="Preview" />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-mles-muted">
                    Image preview
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <Label htmlFor="slide-headline">Headline</Label>
                <Input
                  id="slide-headline"
                  className="mt-1.5"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="slide-desc">Description</Label>
                <Textarea
                  id="slide-desc"
                  className="mt-1.5 min-h-[80px]"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <Label htmlFor="slide-btn">Button label</Label>
                  <Input
                    id="slide-btn"
                    className="mt-1.5"
                    value={buttonLabel}
                    onChange={(e) => setButtonLabel(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="slide-link">Button link</Label>
                  <Input
                    id="slide-link"
                    className="mt-1.5"
                    value={buttonLink}
                    onChange={(e) => setButtonLink(e.target.value)}
                    placeholder="/register"
                  />
                </div>
              </div>
              <label className="flex items-center gap-2 text-sm">
                <Checkbox checked={active} onCheckedChange={(v) => setActive(v === true)} />
                Show on homepage now
              </label>
              <Button type="submit" disabled={uploading || !pendingFile}>
                {uploading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Upload className="h-4 w-4" />
                )}
                {uploading ? "Uploading…" : "Add to slider"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <div>
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-mles-muted">
          Current slides ({slides.length})
        </h3>
        {loading ? (
          <div className="flex items-center gap-2 text-sm text-mles-muted">
            <Loader2 className="h-4 w-4 animate-spin" />
            Loading slides…
          </div>
        ) : slides.length === 0 ? (
          <p className="text-sm text-mles-muted">No slides yet. Upload your first homepage image above.</p>
        ) : (
          <ul className="space-y-3">
            {slides.map((slide, i) => (
              <li
                key={slide.id}
                className="flex flex-col gap-3 rounded-xl border border-mles-green/10 bg-white p-3 sm:flex-row sm:items-center"
              >
                <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-lg sm:h-24 sm:w-40">
                  <SlideImg src={slide.image} alt={slide.headline} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-mles-green-dark">{slide.headline}</p>
                    <Badge variant={slide.active ? "default" : "muted"}>
                      {slide.active ? "Live" : "Hidden"}
                    </Badge>
                    <span className="text-xs text-mles-muted">Order {i + 1}</span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm text-mles-muted">{slide.description}</p>
                  <p className="mt-1 text-xs text-mles-muted">
                    CTA: {slide.buttonLabel} → {slide.buttonLink}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 sm:flex-col">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => void moveSlide(slide.id, "up")}
                    disabled={i === 0}
                    aria-label="Move up"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => void moveSlide(slide.id, "down")}
                    disabled={i === slides.length - 1}
                    aria-label="Move down"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      void patchSlide(slide.id, { active: !slide.active }).then(() =>
                        toast.success(slide.active ? "Slide hidden" : "Slide published"),
                      )
                    }
                  >
                    {slide.active ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="text-red-600 hover:text-red-700"
                    onClick={() => void removeSlide(slide.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
