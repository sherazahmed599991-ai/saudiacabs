import fs from "node:fs";
import path from "node:path";

/**
 * Optional background photo for a route page: put a file named after the route
 * in public/routes/, e.g. public/routes/makkah-to-madinah.jpg (.jpg, .jpeg,
 * .webp or .png). Routes without a file keep the plain navy header.
 * Server-only (reads the file system at build time).
 */

type Framing = { position: string; zoom?: number };

/** Which part of the photo stays visible in the (wide, short) header. Default: slightly below centre. */
const DEFAULT_FRAMING: Framing = { position: "center 64%" };

// Pictures with a caption or icons baked in need their own framing so that
// text is cropped out. `zoom` enlarges the picture around its centre.
const FRAMING: Record<string, Framing> = {
  "jeddah-to-madinah": { position: "center 76%", zoom: 1.2 },
  "madinah-to-jeddah": { position: "center 76%", zoom: 1.2 },
  "makkah-to-madinah": { position: "center 72%" },
  "madinah-to-makkah": { position: "center 74%", zoom: 1.33 },
  "makkah-to-jeddah-airport": { position: "center 71%", zoom: 1.37 },
  "makkah-to-taif": { position: "center 71%", zoom: 1.2 },
  "jeddah-to-taif": { position: "center 68%", zoom: 1.2 },
  "madinah-to-alula": { position: "center 73%", zoom: 1.24 },
  "riyadh-to-makkah": { position: "center 73%", zoom: 1.25 },
  "riyadh-to-jeddah": { position: "center 73%", zoom: 1.25 },
  "riyadh-to-doha": { position: "center 73%", zoom: 1.25 },
  "doha-to-riyadh": { position: "center 73%", zoom: 1.25 },
  "riyadh-to-dubai": { position: "center 73%", zoom: 1.25 },
  "dubai-to-riyadh": { position: "center 73%", zoom: 1.25 },
  "riyadh-to-abu-dhabi": { position: "center 73%", zoom: 1.25 },
  "abu-dhabi-to-riyadh": { position: "center 73%", zoom: 1.25 },
  "riyadh-to-bahrain": { position: "center 73%", zoom: 1.25 },
  "bahrain-to-riyadh": { position: "center 73%", zoom: 1.25 },
};

// New pages that share the picture of the matching existing route (no duplicate files).
const IMAGE_ALIAS: Record<string, string> = {
  "jeddah-to-makkah": "jeddah-airport-to-makkah",
  "makkah-to-jeddah": "makkah-to-jeddah-airport",
  "jeddah-to-riyadh": "riyadh-to-jeddah",
};

export function routeImage(slug: string): { src: string; position: string; zoom?: number } | null {
  const file = IMAGE_ALIAS[slug] ?? slug;
  for (const ext of ["jpg", "jpeg", "webp", "png"]) {
    if (fs.existsSync(path.join(process.cwd(), "public", "routes", `${file}.${ext}`))) {
      return { src: `/routes/${file}.${ext}`, ...(FRAMING[file] ?? DEFAULT_FRAMING) };
    }
  }
  return null;
}
