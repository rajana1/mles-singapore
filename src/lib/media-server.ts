import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import type { MediaAlbum, MediaManifest, MediaPhoto } from "@/types/media";
import { images } from "@/config/images";
import { relativeDate } from "@/lib/date";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const MANIFEST_PATH = path.join(UPLOAD_DIR, "manifest.json");

function seedManifest(): MediaManifest {
  const now = new Date().toISOString();
  const albums: MediaAlbum[] = [
    {
      id: "album-speech-2026",
      title: "Malayalam Speech Competition",
      description: "Students showcasing public speaking skills across age categories.",
      eventDate: relativeDate(3, 9, 0),
      coverUrl: images.education.competition,
      eventTag: "Malayalam competitions",
      featured: true,
      published: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "album-onam",
      title: "Onam Cultural Celebration",
      description: "Pookalam, performances and community fellowship.",
      eventDate: relativeDate(18, 10, 0),
      coverUrl: images.education.celebration,
      eventTag: "Cultural celebrations",
      featured: true,
      published: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "album-annual-day",
      title: "Student Annual Performance Night",
      description: "Poems, songs and short dramas from MLES classes.",
      eventDate: relativeDate(0, 18, 0),
      coverUrl: images.education.performance,
      eventTag: "Student performances",
      featured: true,
      published: true,
      createdAt: now,
      updatedAt: now,
    },
  ];

  const photos: MediaPhoto[] = [
    images.education.competition,
    images.education.celebration,
    images.education.performance,
    images.education.cultural,
    images.education.community,
    images.singapore.marinaBaySands,
    images.education.workshop,
    images.education.childrenLearning,
    images.education.studentsGroup,
  ].map((url, i) => ({
    id: `seed-photo-${i + 1}`,
    albumId: albums[i % albums.length].id,
    url,
    caption: `Event moment ${i + 1}`,
    featured: i < 3,
    createdAt: now,
  }));

  return { albums, photos, updatedAt: now };
}

export async function ensureUploadDir() {
  await mkdir(UPLOAD_DIR, { recursive: true });
}

export async function readManifest(): Promise<MediaManifest> {
  await ensureUploadDir();
  try {
    const raw = await readFile(MANIFEST_PATH, "utf8");
    return JSON.parse(raw) as MediaManifest;
  } catch {
    const seeded = seedManifest();
    await writeManifest(seeded);
    return seeded;
  }
}

export async function writeManifest(manifest: MediaManifest) {
  await ensureUploadDir();
  const next = { ...manifest, updatedAt: new Date().toISOString() };
  await writeFile(MANIFEST_PATH, JSON.stringify(next, null, 2), "utf8");
  return next;
}

export function getUploadDir() {
  return UPLOAD_DIR;
}

export type { MediaAlbum, MediaPhoto, MediaManifest };
