import fs from "node:fs";
import path from "node:path";

/**
 * Optional background photo for a route page: put a file named after the route
 * in public/routes/, e.g. public/routes/makkah-to-madinah.jpg (.jpg, .jpeg,
 * .webp or .png). Routes without a file keep the plain navy header.
 * Server-only (reads the file system at build time).
 */
export function routeImage(slug: string): string | null {
  for (const ext of ["jpg", "jpeg", "webp", "png"]) {
    if (fs.existsSync(path.join(process.cwd(), "public", "routes", `${slug}.${ext}`))) {
      return `/routes/${slug}.${ext}`;
    }
  }
  return null;
}
