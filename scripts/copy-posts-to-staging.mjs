#!/usr/bin/env node
/**
 * Copies the blog posts from your local Payload (http://localhost:3000) to staging, with their
 * photos and categories. Run it on your Mac while the local site is running (docker compose up):
 *
 *   node scripts/copy-posts-to-staging.mjs
 *
 * It asks for your local and staging admin logins in the terminal (passwords are not shown and
 * are not stored). It never touches production. Running it twice is safe: posts whose slug
 * already exists on staging are skipped, and photos already on staging are reused.
 */
import readline from "node:readline";

const LOCAL = process.env.LOCAL_URL || "http://localhost:3000";
const STAGING = process.env.STAGING_URL || "https://staging.homerehab.ge";
const LOCALES = ["ka", "ru", "en"];

if (/www\.homerehab\.ge|^https?:\/\/homerehab\.ge/.test(STAGING)) {
  console.error("Refusing to write to production.");
  process.exit(1);
}

// ---------- terminal input ----------
function ask(question, { hidden = false } = {}) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    if (hidden) {
      rl._writeToOutput = (s) => {
        if (s.includes(question)) rl.output.write(s);
      };
    }
    rl.question(question, (answer) => {
      rl.close();
      if (hidden) process.stdout.write("\n");
      resolve(answer.trim());
    });
  });
}

// ---------- API helpers ----------
async function api(base, path, { token, method = "GET", json, form } = {}) {
  const headers = {};
  if (token) headers.Authorization = `JWT ${token}`;
  if (base === STAGING && BYPASS) headers["x-vercel-protection-bypass"] = BYPASS;
  let body;
  if (json) {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(json);
  } else if (form) body = form;
  const res = await fetch(base + path, { method, headers, body });
  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    data = text;
  }
  if (!res.ok) {
    const msg = data?.errors?.map((e) => e.message + (e.data ? " " + JSON.stringify(e.data) : "")).join("; ");
    throw new Error(`${method} ${base}${path} → ${res.status} ${msg || text.slice(0, 300)}`);
  }
  return data;
}

async function login(base, label) {
  console.log(`\nLog in to ${label} (${base}/admin):`);
  const email = await ask("  email: ");
  const password = await ask("  password: ", { hidden: true });
  const data = await api(base, "/api/users/login", { method: "POST", json: { email, password } });
  console.log(`  logged in as ${data.user.email} (${data.user.role})`);
  return { token: data.token, user: data.user };
}

const q = (params) => "?" + new URLSearchParams(params).toString();

// Turn a "locale=all" document into the values of one locale: {ka, ru, en} objects become one value.
function isLocaleMap(v) {
  if (!v || typeof v !== "object" || Array.isArray(v)) return false;
  const keys = Object.keys(v);
  return keys.length > 0 && keys.every((k) => LOCALES.includes(k));
}
function forLocale(v, loc) {
  if (isLocaleMap(v)) return v[loc] ?? null;
  if (Array.isArray(v)) return v.map((x) => forLocale(x, loc));
  if (v && typeof v === "object") {
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, forLocale(x, loc)]));
  }
  return v;
}

// ---------- main ----------
// Staging is behind Vercel Authentication. Vercel → homerehab → Settings → Deployment Protection →
// "Protection Bypass for Automation" gives a secret that lets this script through.
let BYPASS = process.env.VERCEL_BYPASS || "";
const local = await login(LOCAL, "LOCAL");
const posts = (
  await api(LOCAL, "/api/posts" + q({ limit: "100", depth: "0", locale: "all", draft: "true" }), { token: local.token })
).docs;

if (!posts.length) {
  console.log("No posts found locally.");
  process.exit(0);
}
console.log(`\nFound ${posts.length} local post(s):`);
for (const p of posts) console.log(`  - ${p.slug}  [${p._status}]  ${p.title?.ka ?? p.title?.ru ?? p.title?.en ?? ""}`);
if ((await ask(`\nCopy them to ${STAGING}? (y/n) `)).toLowerCase() !== "y") process.exit(0);

if (!BYPASS) BYPASS = await ask("\nVercel 'Protection Bypass for Automation' secret (hidden, Enter to skip): ", { hidden: true });
const staging = await login(STAGING, "STAGING");

// Media ------------------------------------------------------------
const mediaMap = new Map(); // local id -> staging id
async function copyMedia(localId) {
  if (localId == null) return null;
  if (typeof localId === "object") localId = localId.id;
  if (mediaMap.has(localId)) return mediaMap.get(localId);

  const m = await api(LOCAL, `/api/media/${localId}` + q({ locale: "all", depth: "0" }), { token: local.token });
  const existing = await api(STAGING, "/api/media" + q({ "where[filename][equals]": m.filename, limit: "1", depth: "0" }), {
    token: staging.token,
  });
  let newId;
  if (existing.docs.length) {
    newId = existing.docs[0].id;
    console.log(`    photo ${m.filename}: already on staging`);
  } else {
    const fileRes = await fetch(LOCAL + m.url, { headers: { Authorization: `JWT ${local.token}` } });
    if (!fileRes.ok) throw new Error(`Could not download ${m.url} (${fileRes.status})`);
    const blob = new Blob([await fileRes.arrayBuffer()], { type: m.mimeType || "image/jpeg" });
    const alt = forLocale(m.alt, "ka") || m.filename;
    const form = new FormData();
    form.append("file", blob, m.filename);
    form.append("_payload", JSON.stringify({ alt }));
    const created = await api(STAGING, "/api/media" + q({ locale: "ka" }), { token: staging.token, method: "POST", form });
    newId = created.doc.id;
    for (const loc of ["ru", "en"]) {
      const a = forLocale(m.alt, loc);
      if (a) await api(STAGING, `/api/media/${newId}` + q({ locale: loc }), { token: staging.token, method: "PATCH", json: { alt: a } });
    }
    console.log(`    photo ${m.filename}: uploaded`);
  }
  mediaMap.set(localId, newId);
  return newId;
}

// Categories -------------------------------------------------------
const categoryMap = new Map();
async function copyCategory(localId) {
  if (typeof localId === "object") localId = localId.id;
  if (categoryMap.has(localId)) return categoryMap.get(localId);
  const c = await api(LOCAL, `/api/categories/${localId}` + q({ locale: "all", depth: "0" }), { token: local.token });
  const existing = await api(STAGING, "/api/categories" + q({ "where[slug][equals]": c.slug, limit: "1" }), { token: staging.token });
  let newId;
  if (existing.docs.length) newId = existing.docs[0].id;
  else {
    const created = await api(STAGING, "/api/categories" + q({ locale: "ka" }), {
      token: staging.token,
      method: "POST",
      json: { title: forLocale(c.title, "ka"), slug: c.slug },
    });
    newId = created.doc.id;
    for (const loc of ["ru", "en"]) {
      const t = forLocale(c.title, loc);
      if (t) await api(STAGING, `/api/categories/${newId}` + q({ locale: loc }), { token: staging.token, method: "PATCH", json: { title: t } });
    }
  }
  categoryMap.set(localId, newId);
  return newId;
}

// Replace every media reference (hero, SEO image, images inside the text) with the staging id.
async function remapMedia(v) {
  if (Array.isArray(v)) return Promise.all(v.map(remapMedia));
  if (v && typeof v === "object") {
    if (v.type === "upload" && v.relationTo === "media" && v.value != null) {
      return { ...v, value: await copyMedia(v.value) };
    }
    const out = {};
    for (const [k, x] of Object.entries(v)) out[k] = await remapMedia(x);
    return out;
  }
  return v;
}

// Posts ------------------------------------------------------------
let copied = 0;
for (const p of posts) {
  console.log(`\n${p.slug}`);
  const exists = await api(STAGING, "/api/posts" + q({ "where[slug][equals]": p.slug, limit: "1", draft: "true" }), {
    token: staging.token,
  });
  if (exists.docs.length) {
    console.log("  already on staging, skipped");
    continue;
  }

  const { id, createdAt, updatedAt, author, reviewedBy, categories, heroImage, ...rest } = p;
  const base = await remapMedia(rest);
  if (base.meta?.image) {
    for (const loc of LOCALES) {
      if (base.meta.image?.[loc] != null) base.meta.image[loc] = await copyMedia(base.meta.image[loc]);
    }
    if (typeof base.meta.image === "number" || typeof base.meta.image === "string") base.meta.image = await copyMedia(base.meta.image);
  }
  const shared = {
    heroImage: await copyMedia(heroImage),
    categories: await Promise.all((categories ?? []).map(copyCategory)),
    // Users don't exist on staging: the staging admin becomes the author (and reviewer, if the post had one).
    author: author ? staging.user.id : null,
    reviewedBy: reviewedBy ? staging.user.id : null,
  };

  let newId;
  for (const loc of LOCALES) {
    const data = { ...forLocale(base, loc), ...shared };
    if (!data.title) continue;
    if (newId == null) {
      const created = await api(STAGING, "/api/posts" + q({ locale: loc }), { token: staging.token, method: "POST", json: data });
      newId = created.doc.id;
    } else {
      await api(STAGING, `/api/posts/${newId}` + q({ locale: loc }), { token: staging.token, method: "PATCH", json: data });
    }
    console.log(`  ${loc}: done`);
  }
  copied++;
}

console.log(`\nDone. ${copied} post(s) copied. Check ${STAGING}/blog and ${STAGING}/admin/collections/posts`);
