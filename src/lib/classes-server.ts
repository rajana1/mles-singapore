import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { classes as seedClasses } from "@/data/mock/classes";
import type { ClassItem } from "@/types";
import { isUpcomingClass } from "@/lib/statuses";

export type ClassesManifest = {
  classes: ClassItem[];
  updatedAt: string;
};

const DATA_DIR = path.join(process.cwd(), "data");
const MANIFEST_PATH = path.join(DATA_DIR, "classes-manifest.json");

function withPublished(classes: ClassItem[]): ClassItem[] {
  return classes.map((c) => ({
    ...c,
    published: c.published !== false,
  }));
}

export async function ensureClassesDataDir() {
  await mkdir(DATA_DIR, { recursive: true });
}

export async function readClassesManifest(): Promise<ClassesManifest> {
  await ensureClassesDataDir();
  try {
    const raw = await readFile(MANIFEST_PATH, "utf8");
    const parsed = JSON.parse(raw) as ClassesManifest;
    return {
      classes: withPublished(parsed.classes || []),
      updatedAt: parsed.updatedAt || new Date().toISOString(),
    };
  } catch {
    const seeded: ClassesManifest = {
      classes: withPublished(seedClasses),
      updatedAt: new Date().toISOString(),
    };
    await writeClassesManifest(seeded);
    return seeded;
  }
}

export async function writeClassesManifest(manifest: ClassesManifest) {
  await ensureClassesDataDir();
  const next: ClassesManifest = {
    classes: withPublished(manifest.classes),
    updatedAt: new Date().toISOString(),
  };
  await writeFile(MANIFEST_PATH, JSON.stringify(next, null, 2), "utf8");
  return next;
}

export function slugifyClassName(name: string): string {
  return (
    name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 80) || `class-${Date.now().toString(36)}`
  );
}

export function uniqueClassSlug(
  base: string,
  existing: ClassItem[],
  excludeId?: string,
): string {
  let slug = base;
  let i = 2;
  while (existing.some((c) => c.slug === slug && c.id !== excludeId)) {
    slug = `${base}-${i}`;
    i += 1;
  }
  return slug;
}

export async function getPublishedClasses(): Promise<ClassItem[]> {
  const { classes } = await readClassesManifest();
  return classes.filter((c) => c.published !== false);
}

export async function getUpcomingPublishedClasses(
  from = new Date(),
  limit?: number,
): Promise<ClassItem[]> {
  const list = (await getPublishedClasses())
    .filter((c) => isUpcomingClass(c, from))
    .sort(
      (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime(),
    );
  return limit ? list.slice(0, limit) : list;
}

export async function getClassBySlugFromStore(
  slug: string,
): Promise<ClassItem | undefined> {
  const classes = await getPublishedClasses();
  return classes.find((c) => c.slug === slug);
}

export async function getAllClassesAdmin(): Promise<ClassItem[]> {
  const { classes } = await readClassesManifest();
  return classes;
}
