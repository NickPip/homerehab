#!/usr/bin/env node
/**
 * The daily article writer's link to atomic-social (NickPip/atomic-social, Jira AS-39), used by
 * ARTICLE-WRITER.md:
 *
 *   node scripts/atomic-social.mjs recent article     what was offered in the last 14 days (step 2)
 *   node scripts/atomic-social.mjs send article 2026-12-29     today's options (step 5)
 *
 * `send` reads article-options/manifest.json and each option's article-options/<slug>.md, and posts them
 * to POST /api/v1/posts as the day's batch ("daily": true), instead of pushing an options branch.
 * The key is the environment variable INTAKE_KEY_HOMEREHAB, which the owner types into the scheduled
 * task's environment; it is never written to a file or printed. Exit codes: 0 done (or already
 * sent today), 2 nothing sent because the key isn't set or atomic-social can't be reached (push
 * the branch as before), 3 atomic-social refused the batch (the problems are printed).
 */
import { readFileSync } from "node:fs";

const [command, kind, date] = process.argv.slice(2);
const usage = "Usage: node scripts/atomic-social.mjs recent article, or send article YYYY-MM-DD";
if (!["recent", "send"].includes(command) || kind !== "article" || (command === "send" && !/^\d{4}-\d{2}-\d{2}$/.test(date ?? ""))) {
  console.error(usage);
  process.exit(1);
}
const key = process.env.INTAKE_KEY_HOMEREHAB ?? "";
const url = process.env.ATOMIC_SOCIAL_URL || "https://atomic-social-alpha.vercel.app/api/v1/posts";

if (command === "recent") {
  if (!key) {
    console.error("INTAKE_KEY_HOMEREHAB is not set: the options sent to atomic-social can't be listed.");
    process.exit(2);
  }
  try {
    const response = await fetch(`${url}?days=14&kind=${kind}`, { headers: { Authorization: `Bearer ${key}` }, signal: AbortSignal.timeout(30000) });
    const answer = await response.json();
    if (!response.ok) throw new Error(`${response.status} ${answer.message ?? ""}`);
    for (const batch of answer.batches) {
      const picked = batch.picked === null ? "not picked yet" : batch.picked === "skipped" ? "skipped" : `picked ${batch.picked}`;
      console.log(`${batch.day} ${batch.daily ? "daily" : `extra batch ${batch.number}`} (${picked}):`);
      for (const o of batch.options) console.log(`  ${o.n}. ${o.slug} (condition ${o.condition ?? "?"}): ${o.title}`);
    }
    if (answer.batches.length === 0) console.log("Nothing was sent to atomic-social in the last 14 days.");
    process.exit(0);
  } catch (error) {
    console.error(`atomic-social can't be read: ${error.message}`);
    process.exit(2);
  }
}

const manifest = JSON.parse(readFileSync("article-options/manifest.json", "utf8"));

/** The links of the article's `## წყაროები` section, as { title, url }. */
function sourceLinks(markdown) {
  const start = markdown.indexOf("## წყაროები");
  if (start < 0) return [];
  const next = markdown.indexOf("\n## ", start + 3);
  const part = markdown.slice(start, next < 0 ? undefined : next);
  return [...part.matchAll(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g)].map((m) => ({ title: m[1].slice(0, 120), url: m[2] }));
}

const options = (manifest.options ?? []).slice(0, 3).map((o) => {
  const body = readFileSync(`article-options/${o.slug}.md`, "utf8");
  return {
    slug: o.slug,
    title: o.title,
    excerpt: o.excerpt ?? "",
    body,
    facebook: o.facebook ?? "",
    condition: o.condition ?? "",
    sources: sourceLinks(body).slice(0, 5),
  };
});
if (options.length === 0) {
  console.error("No options in the manifest.");
  process.exit(3);
}
if (!key) {
  console.error("INTAKE_KEY_HOMEREHAB is not set: nothing was sent.");
  process.exit(2);
}

let response;
try {
  response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      // A retry the same day gets the first answer, never a second batch.
      "Idempotency-Key": `daily-${kind}-${date}`,
    },
    body: JSON.stringify({ kind, daily: true, options }),
    signal: AbortSignal.timeout(60000),
  });
} catch (error) {
  console.error(`atomic-social can't be reached: ${error.message}. Nothing was sent.`);
  process.exit(2);
}
const answer = await response.json().catch(() => ({}));
if (response.status === 201) {
  console.log(`Sent: batch ${answer.batch?.id} with ${answer.options?.length} options.${response.headers.get("Idempotent-Replayed") ? " (It had been sent already.)" : ""}`);
  for (const option of answer.options ?? []) {
    if (option.warnings?.length) console.log(`  ${option.n}. ${option.title}: ${option.warnings.join(" ")}`);
  }
  process.exit(0);
}
if (response.status === 429 && answer.limit === "daily_batch") {
  console.log(`Already sent: ${answer.message}`);
  process.exit(0);
}
if (response.status === 401 || response.status >= 500 || response.status === 429) {
  console.error(`atomic-social answered ${response.status}: ${answer.message ?? ""} Nothing was sent.`);
  process.exit(2);
}
console.error(`atomic-social refused the batch (${response.status}): ${answer.message ?? ""}`);
for (const problem of answer.problems ?? []) console.error(`- ${problem}`);
process.exit(3);
