import { readFile } from "fs/promises";
import { join } from "path";
import { ImageResponse } from "next/og";
import { getPayload } from "payload";
import config from "@payload-config";
import { PHONE_DISPLAY } from "../../../lib/site";
import { cardSignatureMatches } from "../../../lib/social";

/**
 * Branded share card (1200×630, the Facebook link-preview size) in the site's colours, logo and
 * font. Two ways to ask for one:
 *
 *   /api/social/card?slug=<slug>   a published Georgian blog post: the og:image of posts that have
 *                                  no picture of their own, so Facebook shows this card.
 *   /api/social/card?t=<title>&s=<signature>
 *                                  an article that isn't published yet, for the daily options in
 *                                  Telegram. The social agent signs the title with the shared
 *                                  SOCIAL_WEBHOOK_SECRET, so nobody else can print their own text
 *                                  on a HomeRehab card.
 *
 * The font is FiraGO (Georgian + Latin), the same as the site, in TTF because the image renderer
 * doesn't read woff2.
 */
export const dynamic = "force-dynamic";
export const maxDuration = 15;

const BLUE = "#2C6B8E";
const GREEN = "#4A9D5F";
const dir = join(process.cwd(), "app/api/social/card");

async function publishedTitle(slug: string) {
  if (!/^[a-z0-9-]{1,80}$/.test(slug)) return null;
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "posts",
    locale: "ka",
    fallbackLocale: false,
    where: { and: [{ slug: { equals: slug } }, { _status: { equals: "published" } }] },
    depth: 1,
    limit: 1,
  });
  const post = docs[0];
  if (!post?.title) return null;
  const category = (post.categories ?? []).find((c) => typeof c === "object" && c?.title);
  return { title: post.title, kicker: typeof category === "object" ? (category?.title ?? "") : "" };
}

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const slug = params.get("slug");
  let card: { title: string; kicker: string } | null = null;
  if (slug) card = await publishedTitle(slug);
  else {
    const title = (params.get("t") ?? "").trim().slice(0, 200);
    if (cardSignatureMatches(title, params.get("s") ?? "")) card = { title, kicker: "" };
  }
  if (!card) return new Response("not found", { status: 404 });

  const [bold, medium, logo] = await Promise.all([
    readFile(join(dir, "firago-ka-700.ttf")),
    readFile(join(dir, "firago-ka-500.ttf")),
    readFile(join(process.cwd(), "public/logo.png")),
  ]);
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  const length = card.title.length;
  const size = length > 110 ? 46 : length > 80 ? 54 : length > 50 ? 62 : 72;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: "56px 72px",
          fontFamily: "FiraGO",
          color: "#ffffff",
          background: `linear-gradient(135deg, ${BLUE} 0%, #2f7d84 55%, ${GREEN} 100%)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "14px 24px",
              borderRadius: 24,
              background: "#ffffff",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- rendered to an image, not a page */}
            <img src={logoSrc} width={198} height={84} alt="" />
          </div>
          <div
            style={{
              display: "flex",
              padding: "12px 26px",
              borderRadius: 999,
              fontSize: 26,
              fontWeight: 500,
              background: "rgba(255,255,255,0.16)",
              border: "2px solid rgba(255,255,255,0.35)",
            }}
          >
            {(card.kicker || "რეაბილიტაცია სახლში").slice(0, 40)}
          </div>
        </div>
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            fontSize: size,
            fontWeight: 700,
            lineHeight: 1.2,
            letterSpacing: -0.5,
          }}
        >
          {length > 160 ? `${card.title.slice(0, 160)}…` : card.title}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: 26,
            borderTop: "2px solid rgba(255,255,255,0.3)",
            fontSize: 30,
            fontWeight: 500,
          }}
        >
          <div style={{ display: "flex" }}>homerehab.ge</div>
          <div style={{ display: "flex", fontWeight: 700 }}>{`ჩაწერა: ${PHONE_DISPLAY}`}</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "FiraGO", data: bold, weight: 700, style: "normal" },
        { name: "FiraGO", data: medium, weight: 500, style: "normal" },
      ],
      headers: { "Cache-Control": "public, max-age=3600" },
    },
  );
}
