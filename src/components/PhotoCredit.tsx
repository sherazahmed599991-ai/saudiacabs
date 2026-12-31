import { CITY_IMAGE_CREDIT } from "@/lib/city-images";

const link = { color: "#5B6472", textDecoration: "underline" } as const;

/** Photographer, source and licence for the city photos that require credit. */
export default function PhotoCredit({ slugs, align = "left" }: { slugs: string[]; align?: "left" | "center" }) {
  const credits = slugs.flatMap((s) => (CITY_IMAGE_CREDIT[s] ? [{ slug: s, ...CITY_IMAGE_CREDIT[s] }] : []));
  if (!credits.length) return null;
  return (
    <p style={{ fontSize: "12.5px", lineHeight: 1.9, color: "#5B6472", textAlign: align, margin: "0 0 24px" }}>
      Photo credits:{" "}
      {credits.map((c, i) => (
        <span key={c.slug}>
          {i > 0 && " · "}
          <a href={c.source} target="_blank" rel="noopener noreferrer" style={link}>{c.title}</a> by {c.author} (
          <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer license" style={link}>{c.license}</a>, resized)
        </span>
      ))}
    </p>
  );
}
