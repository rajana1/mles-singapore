import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { events as seedEvents } from "@/data/mock/events";
import type { EventItem } from "@/types";

export type EventsManifest = {
  events: EventItem[];
  updatedAt: string;
};

const DATA_DIR = path.join(process.cwd(), "data");
const MANIFEST_PATH = path.join(DATA_DIR, "events-manifest.json");

function withPublished(events: EventItem[]): EventItem[] {
  return events.map((e) => ({
    ...e,
    published: e.published !== false,
  }));
}

export async function ensureEventsDataDir() {
  await mkdir(DATA_DIR, { recursive: true });
}

export async function readEventsManifest(): Promise<EventsManifest> {
  await ensureEventsDataDir();
  try {
    const raw = await readFile(MANIFEST_PATH, "utf8");
    const parsed = JSON.parse(raw) as EventsManifest;
    return {
      events: withPublished(parsed.events || []),
      updatedAt: parsed.updatedAt || new Date().toISOString(),
    };
  } catch {
    const seeded: EventsManifest = {
      events: withPublished(seedEvents),
      updatedAt: new Date().toISOString(),
    };
    await writeEventsManifest(seeded);
    return seeded;
  }
}

export async function writeEventsManifest(manifest: EventsManifest) {
  await ensureEventsDataDir();
  const next: EventsManifest = {
    events: withPublished(manifest.events),
    updatedAt: new Date().toISOString(),
  };
  await writeFile(MANIFEST_PATH, JSON.stringify(next, null, 2), "utf8");
  return next;
}

export function slugifyTitle(title: string): string {
  return (
    title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 80) || `event-${Date.now().toString(36)}`
  );
}

export function uniqueSlug(base: string, existing: EventItem[], excludeId?: string): string {
  let slug = base;
  let i = 2;
  while (existing.some((e) => e.slug === slug && e.id !== excludeId)) {
    slug = `${base}-${i}`;
    i += 1;
  }
  return slug;
}

export async function getPublishedEvents(): Promise<EventItem[]> {
  const { events } = await readEventsManifest();
  return events.filter((e) => e.published !== false);
}

export async function getEventBySlugFromStore(slug: string): Promise<EventItem | undefined> {
  const { events } = await readEventsManifest();
  return events.find((e) => e.slug === slug && e.published !== false);
}

export async function getAllEventsAdmin(): Promise<EventItem[]> {
  const { events } = await readEventsManifest();
  return events;
}
