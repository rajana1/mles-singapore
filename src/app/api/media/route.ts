import { NextRequest, NextResponse } from "next/server";
import { readManifest } from "@/lib/media-server";

export const runtime = "nodejs";

export async function GET() {
  try {
    const manifest = await readManifest();
    const albums = [...manifest.albums].sort(
      (a, b) => new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime(),
    );
    return NextResponse.json({
      albums,
      photos: manifest.photos,
      updatedAt: manifest.updatedAt,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to load media" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  // Alias for creating albums via JSON body (no file)
  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  return NextResponse.json({ error: "Use /api/media/albums or /api/media/upload" }, { status: 400 });
}
