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
  "makkah-to-madinah": { position: "center 72%" },
  "madinah-to-makkah": { position: "center 74%", zoom: 1.33 },
};

export function routeImage(slug: string): { src: string; position: string; zoom?: number } | null {
  for (const ext of ["jpg", "jpeg", "webp", "png"]) {
    if (fs.existsSync(path.join(process.cwd(), "public", "routes", `${slug}.${ext}`))) {
      return { src: `/routes/${slug}.${ext}`, ...(FRAMING[slug] ?? DEFAULT_FRAMING) };
    }
  }
  return null;
}
