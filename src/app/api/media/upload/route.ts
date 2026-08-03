import { NextRequest, NextResponse } from "next/server";
import { writeFile } from "fs/promises";
import path from "path";
import { ensureUploadDir, getUploadDir, readManifest, writeManifest } from "@/lib/media-server";
import type { MediaPhoto } from "@/types/media";
import { requireAdmin } from "@/lib/require-admin";

export const runtime = "nodejs";

const MAX_BYTES = 8 * 1024 * 1024; // 8MB
const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

export async function POST(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  try {
    const form = await req.formData();
    const albumId = String(form.get("albumId") || "");
    const caption = String(form.get("caption") || "Event photo").trim();
    const featured = String(form.get("featured") || "") === "true";
    const files = form.getAll("files");

    if (!albumId) {
      return NextResponse.json({ error: "albumId is required" }, { status: 400 });
    }
    if (!files.length) {
      return NextResponse.json({ error: "At least one image file is required" }, { status: 400 });
    }

    const manifest = await readManifest();
    const album = manifest.albums.find((a) => a.id === albumId);
    if (!album) {
      return NextResponse.json({ error: "Album not found" }, { status: 404 });
    }

    await ensureUploadDir();
    const uploaded: MediaPhoto[] = [];

    for (const entry of files) {
      if (!(entry instanceof File)) continue;
      if (!ALLOWED.has(entry.type)) {
        return NextResponse.json(
          { error: `Unsupported file type: ${entry.type || entry.name}` },
          { status: 400 },
        );
      }
      if (entry.size > MAX_BYTES) {
        return NextResponse.json(
          { error: `${entry.name} exceeds 8MB limit` },
          { status: 400 },
        );
      }

      const bytes = Buffer.from(await entry.arrayBuffer());
      const ext =
        entry.type === "image/png"
          ? "png"
          : entry.type === "image/webp"
            ? "webp"
            : entry.type === "image/gif"
              ? "gif"
              : "jpg";
      const filename = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const diskPath = path.join(getUploadDir(), filename);
      await writeFile(diskPath, bytes);

      const photo: MediaPhoto = {
        id: `photo-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
        albumId,
        url: `/uploads/${filename}`,
        caption: caption || entry.name,
        featured,
        createdAt: new Date().toISOString(),
      };
      uploaded.push(photo);
      manifest.photos.unshift(photo);

      if (!album.coverUrl) {
        album.coverUrl = photo.url;
        album.updatedAt = new Date().toISOString();
      }
    }

    await writeManifest(manifest);
    return NextResponse.json({ photos: uploaded, album }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Photo id required" }, { status: 400 });

    const manifest = await readManifest();
    const photo = manifest.photos.find((p) => p.id === id);
    if (!photo) return NextResponse.json({ error: "Photo not found" }, { status: 404 });

    manifest.photos = manifest.photos.filter((p) => p.id !== id);

    // If deleted photo was cover, reassign
    const album = manifest.albums.find((a) => a.id === photo.albumId);
    if (album && album.coverUrl === photo.url) {
      const next = manifest.photos.find((p) => p.albumId === album.id);
      album.coverUrl = next?.url || "";
      album.updatedAt = new Date().toISOString();
    }

    await writeManifest(manifest);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to delete photo" }, { status: 500 });
  }
}
