// The Camry, Staria, Yukon, Hiace and Coaster pictures are wide 2:1 photos (the other vehicles are cut-outs).
// Their picture boxes take the same 2:1 shape, so the whole car fills the box with nothing cropped.
export const PHOTO_SRCS = ["/camry-photo.jpg", "/taurus-photo.jpg", "/staria-van.jpg", "/gmc-yukon.jpg", "/hiace-photo.jpg", "/coaster-photo.jpg"];

export function isPhoto(src: string): boolean {
  return PHOTO_SRCS.includes(src);
}

/** Size of a vehicle picture box: 2:1 for the photos, the usual fixed height for cut-outs. */
export function boxSize(src: string, height: string): { height?: string; aspectRatio?: string } {
  return isPhoto(src) ? { aspectRatio: "2 / 1" } : { height };
}
