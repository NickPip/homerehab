/**
 * Helpers that read a post's rich-text JSON (Payload's Lexical format): plain text for the reading
 * time, and the H2 headings for the table of contents.
 */
import { slugify } from "../../cms/fields/slug";

type LexicalNode = { type?: string; tag?: string; text?: string; children?: LexicalNode[] };
type LexicalContent = { root?: LexicalNode } | null | undefined;

function textOf(node: LexicalNode): string {
  if (typeof node.text === "string") return node.text;
  return (node.children ?? []).map(textOf).join(node.type === "root" ? "\n" : "");
}

export function plainText(content: LexicalContent) {
  return content?.root ? textOf(content.root) : "";
}

/**
 * Minutes to read, rounded up. Georgian words are long, so 150 words a minute rather than the
 * usual 200–230 for English.
 */
export function readingMinutes(content: LexicalContent) {
  const words = plainText(content).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 150));
}

/** Anchor id for a heading: "როგორ მიმდინარეობს ვარჯიში" → "rogor-mimdinareobs-varjishi". */
export function headingId(text: string) {
  return slugify(text) || "section";
}

/** The post's H2 headings, in order, for the table of contents. */
export function headingsOf(content: LexicalContent) {
  const out: { id: string; text: string }[] = [];
  for (const node of content?.root?.children ?? []) {
    if (node.type === "heading" && node.tag === "h2") {
      const text = textOf(node).trim();
      if (text) out.push({ id: headingId(text), text });
    }
  }
  return out;
}
