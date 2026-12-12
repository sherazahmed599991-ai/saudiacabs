import Link from "next/link";
import Image from "next/image";
import type { ContentBlock } from "@/lib/blog-data";

// Parses "[label](href)" markers inside plain text into real links -
// internal (starting with "/") via next/link, external ones as a new tab.
// Keeps src/lib/blog-data.ts as plain data (no JSX) while still giving
// every article real, contextual internal linking.
export function renderInline(text: string) {
  const parts: React.ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const [, label, href] = match;
    if (href.startsWith("/")) {
      parts.push(
        <Link key={key++} href={href} style={{ color: "#8F6F25", fontWeight: 600, textDecoration: "underline" }}>
          {label}
        </Link>
      );
    } else {
      parts.push(
        <a key={key++} href={href} target="_blank" rel="noopener noreferrer" style={{ color: "#8F6F25", fontWeight: 600, textDecoration: "underline" }}>
          {label}
        </a>
      );
    }
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

export default function RichText({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        if (block.type === "h2") {
          return (
            <h2 key={i} style={{ fontSize: "24px", fontWeight: 700, color: "#202A35", marginTop: "36px", marginBottom: "14px" }}>
              {block.text}
            </h2>
          );
        }
        if (block.type === "img") {
          return (
            <figure key={i} style={{ margin: "8px 0 26px" }}>
              <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", borderRadius: "8px", overflow: "hidden", backgroundColor: "#F3F5F8" }}>
                <Image src={block.src} alt={block.alt} fill sizes="(max-width: 800px) 100vw, 760px" style={{ objectFit: "cover" }} />
              </div>
              {block.caption && <figcaption style={{ fontSize: "13.5px", color: "#5B6577", marginTop: "8px" }}>{block.caption}</figcaption>}
            </figure>
          );
        }
        if (block.type === "ul") {
          return (
            <ul key={i} style={{ margin: "0 0 18px 0", paddingLeft: "22px", display: "flex", flexDirection: "column", gap: "8px" }}>
              {block.items.map((item, j) => (
                <li key={j} style={{ fontSize: "16px", lineHeight: "1.75", color: "#202A35" }}>
                  {renderInline(item)}
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={i} style={{ fontSize: "16px", lineHeight: "1.8", color: "#202A35", marginBottom: "18px" }}>
            {renderInline(block.text)}
          </p>
        );
      })}
    </>
  );
}
