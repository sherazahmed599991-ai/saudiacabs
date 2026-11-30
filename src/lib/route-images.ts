import fs from "node:fs";
import path from "node:path";

/**
 * Optional background photo for a route page: put a file named after the route
 * in public/routes/, e.g. public/routes/makkah-to-madinah.jpg (.jpg, .jpeg,
 * .webp or .png). Routes without a file keep the plain navy header.
 * Server-only (reads the file system at build time).
 */

/** Which part of the photo stays visible in the (wide, short) header. Default: slightly below centre. */
const DEFAULT_POSITION = "center 64%";
// Images with a caption baked into the top need to sit lower so it is cropped out.
const POSITIONS: Record<string, string> = {
  "makkah-to-madinah": "center 72%",
};

export function routeImage(slug: string): { src: string; position: string } | null {
  for (const ext of ["jpg", "jpeg", "webp", "png"]) {
    if (fs.existsSync(path.join(process.cwd(), "public", "routes", `${slug}.${ext}`))) {
      return { src: `/routes/${slug}.${ext}`, position: POSITIONS[slug] ?? DEFAULT_POSITION };
    }
  }
  return null;
}
