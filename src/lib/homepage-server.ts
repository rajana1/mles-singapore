import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

export type HomepageSectionId =
  | "heroSlider"
  | "classesHighlight"
  | "campusCentres"
  | "coursesPathways"
  | "upcomingIntakes"
  | "membershipVolunteer"
  | "successStories"
  | "footerCta";

export type HomepageSection = {
  id: HomepageSectionId;
  label: string;
  description: string;
  enabled: boolean;
};

export type HomepageManifest = {
  sections: HomepageSection[];
  updatedAt: string;
};

const DATA_DIR = path.join(process.cwd(), "data");
const MANIFEST_PATH = path.join(DATA_DIR, "homepage-manifest.json");

export const DEFAULT_HOMEPAGE_SECTIONS: HomepageSection[] = [
  {
    id: "heroSlider",
    label: "Hero Slider",
    description: "Top image slider on the homepage",
    enabled: true,
  },
  {
    id: "classesHighlight",
    label: "Classes Highlight",
    description: "Malayalam Classes 2026 intro and register CTA",
    enabled: true,
  },
  {
    id: "campusCentres",
    label: "Campus & Centres",
    description: "Online main campus and regional centres cards",
    enabled: true,
  },
  {
    id: "coursesPathways",
    label: "Course Pathways",
    description: "Children and adult course pathway links",
    enabled: true,
  },
  {
    id: "upcomingIntakes",
    label: "Upcoming Intakes",
    description: "Featured upcoming class cards",
    enabled: true,
  },
  {
    id: "membershipVolunteer",
    label: "Membership & Volunteer",
    description: "Membership and volunteering call-to-action blocks",
    enabled: true,
  },
  {
    id: "successStories",
    label: "Success Stories",
    description: "Malayalee success stories grid",
    enabled: true,
  },
  {
    id: "footerCta",
    label: "Footer CTA Band",
    description: "Bottom brand band with contact and login",
    enabled: true,
  },
];

function mergeWithDefaults(sections?: HomepageSection[]): HomepageSection[] {
  const byId = new Map((sections || []).map((s) => [s.id, s]));
  return DEFAULT_HOMEPAGE_SECTIONS.map((def) => {
    const existing = byId.get(def.id);
    return existing
      ? { ...def, enabled: existing.enabled !== false }
      : { ...def };
  });
}

export async function ensureHomepageDataDir() {
  await mkdir(DATA_DIR, { recursive: true });
}

export async function readHomepageManifest(): Promise<HomepageManifest> {
  await ensureHomepageDataDir();
  try {
    const raw = await readFile(MANIFEST_PATH, "utf8");
    const parsed = JSON.parse(raw) as HomepageManifest;
    return {
      sections: mergeWithDefaults(parsed.sections),
      updatedAt: parsed.updatedAt || new Date().toISOString(),
    };
  } catch {
    const seeded: HomepageManifest = {
      sections: DEFAULT_HOMEPAGE_SECTIONS.map((s) => ({ ...s })),
      updatedAt: new Date().toISOString(),
    };
    await writeHomepageManifest(seeded);
    return seeded;
  }
}

export async function writeHomepageManifest(manifest: HomepageManifest) {
  await ensureHomepageDataDir();
  const next: HomepageManifest = {
    sections: mergeWithDefaults(manifest.sections),
    updatedAt: new Date().toISOString(),
  };
  await writeFile(MANIFEST_PATH, JSON.stringify(next, null, 2), "utf8");
  return next;
}

export async function getHomepageSectionMap(): Promise<
  Record<HomepageSectionId, boolean>
> {
  const { sections } = await readHomepageManifest();
  return Object.fromEntries(sections.map((s) => [s.id, s.enabled !== false])) as Record<
    HomepageSectionId,
    boolean
  >;
}
