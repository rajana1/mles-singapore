import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import type { HomepageSlide } from "@/types";
import { relativeDate } from "@/lib/date";

export type SliderManifest = {
  slides: HomepageSlide[];
  updatedAt: string;
};

const DATA_DIR = path.join(process.cwd(), "data");
const MANIFEST_PATH = path.join(DATA_DIR, "slider-manifest.json");

function seedSlides(): HomepageSlide[] {
  const now = relativeDate(-30, 0, 0);
  const end = relativeDate(730, 23, 59);
  return [
    {
      id: "slide-mles-group",
      headline: "Malayalam Classes Now Open",
      description:
        "Help your child learn, speak, read and write Malayalam with engaging classes in Singapore.",
      image: "/brand/hero-mles-group.png",
      buttonLabel: "Register Now",
      buttonLink: "/register",
      displayOrder: 1,
      startDate: now,
      endDate: end,
      active: true,
    },
  ];
}

export async function ensureSliderDataDir() {
  await mkdir(DATA_DIR, { recursive: true });
}

export async function readSliderManifest(): Promise<SliderManifest> {
  await ensureSliderDataDir();
  try {
    const raw = await readFile(MANIFEST_PATH, "utf8");
    const parsed = JSON.parse(raw) as SliderManifest;
    return {
      slides: parsed.slides || [],
      updatedAt: parsed.updatedAt || new Date().toISOString(),
    };
  } catch {
    const seeded: SliderManifest = {
      slides: seedSlides(),
      updatedAt: new Date().toISOString(),
    };
    await writeSliderManifest(seeded);
    return seeded;
  }
}

export async function writeSliderManifest(manifest: SliderManifest) {
  await ensureSliderDataDir();
  const next: SliderManifest = {
    slides: manifest.slides,
    updatedAt: new Date().toISOString(),
  };
  await writeFile(MANIFEST_PATH, JSON.stringify(next, null, 2), "utf8");
  return next;
}

export async function getActiveSlidesFromStore(from = new Date()): Promise<HomepageSlide[]> {
  const { slides } = await readSliderManifest();
  const now = from.getTime();
  return slides
    .filter((s) => {
      if (!s.active) return false;
      const start = new Date(s.startDate).getTime();
      const end = new Date(s.endDate).getTime();
      return start <= now && end >= now;
    })
    .sort((a, b) => a.displayOrder - b.displayOrder);
}
