import { NextRequest, NextResponse } from "next/server";
import { readManifest, writeManifest } from "@/lib/media-server";
import type { MediaAlbum } from "@/types/media";
import { requireAdmin } from "@/lib/require-admin";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  try {
    const body = await req.json();
    const title = String(body.title || "").trim();
    if (!title) {
      return NextResponse.json({ error: "Album title is required" }, { status: 400 });
    }

    const manifest = await readManifest();
    const now = new Date().toISOString();
    const album: MediaAlbum = {
      id: `album-${Date.now().toString(36)}`,
      title,
      description: String(body.description || "").trim(),
      eventDate: body.eventDate || now,
      coverUrl: body.coverUrl || "",
      eventTag: String(body.eventTag || "Community gatherings").trim(),
      featured: Boolean(body.featured),
      published: body.published !== false,
      createdAt: now,
      updatedAt: now,
    };

    manifest.albums.unshift(album);
    await writeManifest(manifest);
    return NextResponse.json({ album }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to create album" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  try {
    const body = await req.json();
    const id = String(body.id || "");
    if (!id) return NextResponse.json({ error: "Album id required" }, { status: 400 });

    const manifest = await readManifest();
    const idx = manifest.albums.findIndex((a) => a.id === id);
    if (idx < 0) return NextResponse.json({ error: "Album not found" }, { status: 404 });

    const current = manifest.albums[idx];
    manifest.albums[idx] = {
      ...current,
      title: body.title !== undefined ? String(body.title).trim() : current.title,
      description:
        body.description !== undefined ? String(body.description).trim() : current.description,
      eventDate: body.eventDate || current.eventDate,
      eventTag: body.eventTag !== undefined ? String(body.eventTag).trim() : current.eventTag,
      featured: body.featured !== undefined ? Boolean(body.featured) : current.featured,
      published: body.published !== undefined ? Boolean(body.published) : current.published,
      coverUrl: body.coverUrl !== undefined ? String(body.coverUrl) : current.coverUrl,
      updatedAt: new Date().toISOString(),
    };

    await writeManifest(manifest);
    return NextResponse.json({ album: manifest.albums[idx] });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to update album" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Album id required" }, { status: 400 });

    const manifest = await readManifest();
    manifest.albums = manifest.albums.filter((a) => a.id !== id);
    manifest.photos = manifest.photos.filter((p) => p.albumId !== id);
    await writeManifest(manifest);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to delete album" }, { status: 500 });
  }
}
