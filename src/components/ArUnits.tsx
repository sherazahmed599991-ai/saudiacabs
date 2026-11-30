/** "≈ 80–95 km" / "≈ 4–5 hours plus border" in Arabic, with numbers kept left-to-right so ranges read correctly. */
export default function ArUnits({ text }: { text: string }) {
  const words = text
    .replace(/≈\s*/g, "نحو ")
    .replace(/plus border/g, "بالإضافة إلى الحدود")
    .replace(/\bkm\b/g, "كم")
    .replace(/\bmin\b/g, "دقيقة")
    .replace(/\bhours\b/g, "ساعات")
    .replace(/\bhour\b/g, "ساعة");
  return (
    <>
      {words.split(/(\d[\d,]*(?:[–-]\d[\d,]*)?)/).map((part, i) =>
        /^\d/.test(part) ? (
          <bdi key={i} dir="ltr">
            {part}
          </bdi>
        ) : (
          part
        )
      )}
    </>
  );
}
