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
  dammam: "Water tower on the Gulf coast in the Eastern Province of Saudi Arabia, with display jets overhead",
  tabuk: "I love Tabuk sign lit up at night in front of a modern building in Tabuk, Saudi Arabia",
};

export function cityImage(slug: string): string | null {
  for (const ext of ["jpg", "jpeg", "webp", "png"]) {
    if (fs.existsSync(path.join(process.cwd(), "public", "cities", `${slug}.${ext}`))) return `/cities/${slug}.${ext}`;
  }
  return null;
}
