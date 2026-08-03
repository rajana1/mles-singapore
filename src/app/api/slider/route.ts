import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { requireAdmin } from "@/lib/require-admin";
import {
  ensureSliderDataDir,
  getActiveSlidesFromStore,
  readSliderManifest,
  writeSliderManifest,
} from "@/lib/slider-server";
import type { HomepageSlide } from "@/types";
import { relativeDate } from "@/lib/date";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const all = searchParams.get("all") === "1";

    if (all) {
      const denied = requireAdmin(req);
      if (denied) return denied;
      const manifest = await readSliderManifest();
      return NextResponse.json({
        slides: [...manifest.slides].sort((a, b) => a.displayOrder - b.displayOrder),
      });
    }

    const slides = await getActiveSlidesFromStore();
    return NextResponse.json({ slides });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to load slides" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  try {
    const contentType = req.headers.get("content-type") || "";

    // Multipart upload: create slide with image file
    if (contentType.includes("multipart/form-data")) {
      const form = await req.formData();
      const file = form.get("file");
      const headline = String(form.get("headline") || "MLES Singapore").trim();
      const description = String(form.get("description") || "").trim();
      const buttonLabel = String(form.get("buttonLabel") || "Learn More").trim();
      const buttonLink = String(form.get("buttonLink") || "/register").trim();
      const active = String(form.get("active") || "true") !== "false";

      if (!(file instanceof File)) {
        return NextResponse.json({ error: "Image file is required" }, { status: 400 });
      }
      if (!file.type.startsWith("image/")) {
        return NextResponse.json({ error: "Please upload an image file" }, { status: 400 });
      }
      if (file.size > 8 * 1024 * 1024) {
        return NextResponse.json({ error: "Image must be under 8MB" }, { status: 400 });
      }

      const ext =
        file.type === "image/png"
          ? "png"
          : file.type === "image/webp"
            ? "webp"
            : file.type === "image/gif"
              ? "gif"
              : "jpg";
      const filename = `slide-${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;
      const uploadDir = path.join(process.cwd(), "public", "uploads", "slider");
      await mkdir(uploadDir, { recursive: true });
      const bytes = Buffer.from(await file.arrayBuffer());
      await writeFile(path.join(uploadDir, filename), bytes);
      const imageUrl = `/uploads/slider/${filename}`;

      const manifest = await readSliderManifest();
      const maxOrder = manifest.slides.reduce((m, s) => Math.max(m, s.displayOrder), 0);
      const slide: HomepageSlide = {
        id: `slide-${Date.now().toString(36)}`,
        headline,
        description:
          description ||
          "Learn Malayalam and stay connected to your roots with MLES Singapore.",
        image: imageUrl,
        buttonLabel,
        buttonLink,
        displayOrder: maxOrder + 1,
        startDate: relativeDate(-1, 0, 0),
        endDate: relativeDate(730, 23, 59),
        active,
      };
      manifest.slides.push(slide);
      await writeSliderManifest(manifest);
      return NextResponse.json({ slide }, { status: 201 });
    }

    // JSON create without new file (use existing image URL)
    const body = await req.json();
    const headline = String(body.headline || "").trim();
    if (!headline) {
      return NextResponse.json({ error: "Headline is required" }, { status: 400 });
    }
    const image = String(body.image || "").trim();
    if (!image) {
      return NextResponse.json({ error: "Image is required" }, { status: 400 });
    }

    await ensureSliderDataDir();
    const manifest = await readSliderManifest();
    const maxOrder = manifest.slides.reduce((m, s) => Math.max(m, s.displayOrder), 0);
    const slide: HomepageSlide = {
      id: `slide-${Date.now().toString(36)}`,
      headline,
      description: String(body.description || "").trim(),
      image,
      buttonLabel: String(body.buttonLabel || "Learn More").trim(),
      buttonLink: String(body.buttonLink || "/register").trim(),
      displayOrder: Number(body.displayOrder) || maxOrder + 1,
      startDate: body.startDate || relativeDate(-1, 0, 0),
      endDate: body.endDate || relativeDate(730, 23, 59),
      active: body.active !== false,
    };
    manifest.slides.push(slide);
    await writeSliderManifest(manifest);
    return NextResponse.json({ slide }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to create slide" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  try {
    const body = await req.json();
    const id = String(body.id || "");
    if (!id) return NextResponse.json({ error: "Slide id required" }, { status: 400 });

    const manifest = await readSliderManifest();
    const idx = manifest.slides.findIndex((s) => s.id === id);
    if (idx < 0) return NextResponse.json({ error: "Slide not found" }, { status: 404 });

    const current = manifest.slides[idx];
    manifest.slides[idx] = {
      ...current,
      headline: body.headline !== undefined ? String(body.headline).trim() : current.headline,
      description:
        body.description !== undefined ? String(body.description).trim() : current.description,
      image: body.image !== undefined ? String(body.image).trim() : current.image,
      buttonLabel:
        body.buttonLabel !== undefined ? String(body.buttonLabel).trim() : current.buttonLabel,
      buttonLink:
        body.buttonLink !== undefined ? String(body.buttonLink).trim() : current.buttonLink,
      displayOrder:
        body.displayOrder !== undefined
          ? Number(body.displayOrder) || current.displayOrder
          : current.displayOrder,
      active: body.active !== undefined ? Boolean(body.active) : current.active,
      startDate: body.startDate || current.startDate,
      endDate: body.endDate || current.endDate,
    };

    await writeSliderManifest(manifest);
    return NextResponse.json({ slide: manifest.slides[idx] });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to update slide" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Slide id required" }, { status: 400 });

    const manifest = await readSliderManifest();
    manifest.slides = manifest.slides.filter((s) => s.id !== id);
    await writeSliderManifest(manifest);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to delete slide" }, { status: 500 });
  }
}
