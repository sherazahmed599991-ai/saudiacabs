import fs from "node:fs";
import path from "node:path";

/**
 * Optional photo for a city box on the home page: put a file named after the
 * city in public/cities/, e.g. public/cities/makkah.jpg (.jpg, .jpeg, .webp or
 * .png). Cities without a file keep the plain box.
 * Server-only (reads the file system at build time).
 */
/** Photo descriptions that differ from the default "Private taxi in <city>". */
export const CITY_IMAGE_ALT: Record<string, string> = {
  dammam: "White spiral tower and palm trees on the Dammam Corniche, Saudi Arabia",
  tabuk: "Red morning sky over a palm-lined road in Tabuk, Saudi Arabia",
};

/** Photos whose licence requires a visible credit. Shown by <PhotoCredit>. */
export const CITY_IMAGE_CREDIT: Record<string, { title: string; author: string; source: string; license: string; licenseUrl: string }> = {
  dammam: {
    title: "Dammam Corniche",
    author: "King Eliot",
    source: "https://commons.wikimedia.org/wiki/File:Dammam_Corniche.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  tabuk: {
    title: "Tabuk Morning",
    author: "Atozxyz",
    source: "https://commons.wikimedia.org/wiki/File:Tabuk_Morning.JPG",
    license: "GNU Free Documentation License",
    // The GFDL asks for a copy of the licence to travel with the work.
    licenseUrl: "/licenses/gfdl-1.3.txt",
  },
};

export function cityImage(slug: string): string | null {
  for (const ext of ["jpg", "jpeg", "webp", "png"]) {
    if (fs.existsSync(path.join(process.cwd(), "public", "cities", `${slug}.${ext}`))) return `/cities/${slug}.${ext}`;
  }
  return null;
}
