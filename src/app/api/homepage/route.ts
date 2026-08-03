import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/require-admin";
import {
  DEFAULT_HOMEPAGE_SECTIONS,
  readHomepageManifest,
  type HomepageSectionId,
  writeHomepageManifest,
} from "@/lib/homepage-server";

export const runtime = "nodejs";

const VALID_IDS = new Set(DEFAULT_HOMEPAGE_SECTIONS.map((s) => s.id));

export async function GET() {
  try {
    const manifest = await readHomepageManifest();
    return NextResponse.json({ sections: manifest.sections, updatedAt: manifest.updatedAt });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to load homepage layout" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  try {
    const body = await req.json();
    const manifest = await readHomepageManifest();

    // Single toggle: { id, enabled }
    if (body.id && typeof body.enabled === "boolean") {
      const id = String(body.id) as HomepageSectionId;
      if (!VALID_IDS.has(id)) {
        return NextResponse.json({ error: "Unknown section" }, { status: 400 });
      }
      manifest.sections = manifest.sections.map((s) =>
        s.id === id ? { ...s, enabled: body.enabled } : s,
      );
      const next = await writeHomepageManifest(manifest);
      return NextResponse.json({ sections: next.sections });
    }

    // Bulk: { sections: [{ id, enabled }] }
    if (Array.isArray(body.sections)) {
      const updates = new Map<string, boolean>();
      for (const item of body.sections) {
        if (item?.id && VALID_IDS.has(item.id) && typeof item.enabled === "boolean") {
          updates.set(String(item.id), item.enabled);
        }
      }
      manifest.sections = manifest.sections.map((s) =>
        updates.has(s.id) ? { ...s, enabled: updates.get(s.id)! } : s,
      );
      const next = await writeHomepageManifest(manifest);
      return NextResponse.json({ sections: next.sections });
    }

    return NextResponse.json({ error: "Invalid update payload" }, { status: 400 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to update homepage layout" }, { status: 500 });
  }
}
