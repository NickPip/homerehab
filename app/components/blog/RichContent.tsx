import { RichText, type JSXConvertersFunction } from "@payloadcms/richtext-lexical/react";
import type { Post } from "../../../payload-types";
import type { Media } from "../../../payload-types";
import { headingId } from "../../lib/blog-content";
import FramedImage from "./FramedImage";

type Node = { text?: string; children?: Node[] };
const textOf = (node: Node): string => node.text ?? (node.children ?? []).map(textOf).join("");

/** The post body, with anchor ids on H2s (for the table of contents) and framed images. */
const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  heading: ({ node, nodesToJSX }) => {
    const children = nodesToJSX({ nodes: node.children });
    if (node.tag === "h2") {
      return <h2 id={headingId(textOf(node as Node).trim())}>{children}</h2>;
    }
    const Tag = (["h3", "h4", "h5", "h6"].includes(node.tag) ? node.tag : "h3") as "h3";
    return <Tag>{children}</Tag>;
  },
  upload: ({ node }) => {
    const doc = (node as { value?: Media | number }).value;
    if (!doc || typeof doc !== "object" || !doc.url || !doc.mimeType?.startsWith("image")) return null;
    return (
      <figure className="not-prose my-10">
        <FramedImage
          src={doc.sizes?.hero?.url ?? doc.url}
          alt={doc.alt}
          aspect="aspect-[4/3]"
          sizes="(min-width: 1024px) 680px, 100vw"
          className="rounded-2xl"
        />
      </figure>
    );
  },
});

export default function RichContent({ data }: { data: Post["content"] }) {
  return <RichText data={data} converters={converters} className="blog-content" />;
}
