/** "≈ 80–95 km" / "≈ 4–5 hours plus border" in Arabic, with numbers kept left-to-right so ranges read correctly. */
export default function ArUnits({ text }: { text: string }) {
  const words = text
    .replace(/≈\s*/g, "نحو ")
    .replace(/plus border/g, "بالإضافة إلى الحدود")
    .replace(/\bkm\b/g, "كم")
    .replace(/\bmin\b/g, "دقيقة")
    // Arabic counting: 3 to 10 take the plural, everything else the singular.
    .replace(/(\d+(?:\.\d+)?)(\+?\s*)hours\b/g, (_, n, gap) => `${n}${gap}${Number(n) >= 3 && Number(n) <= 10 ? "ساعات" : "ساعة"}`)
    .replace(/\bhours\b/g, "ساعات")
    .replace(/\bhour\b/g, "ساعة");
  // One wrapping span: the callers are flex boxes, which would otherwise split the words apart.
  return (
    <span>
      {words.split(/(\d[\d,]*(?:\.\d+)?(?:[–-]\d[\d,]*(?:\.\d+)?)?)/).map((part, i) =>
        /^\d/.test(part) ? (
          <bdi key={i} dir="ltr">
            {part}
          </bdi>
        ) : (
          part
        )
      )}
    </span>
  );
}
