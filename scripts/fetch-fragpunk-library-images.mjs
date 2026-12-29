/**
 * Fetch fragpunk Supabase library images:
 * - Hero masters (homepage carousel): fragpunk library — refresh when FORCE_WF_HERO_FETCH=1.
 * - Blog / product galleries: same library — refresh when FORCE_WF_BLOG_FETCH=1.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const blogDir = path.join(root, 'public', 'images', 'blog');
const widths = [320, 400, 512, 640, 960];

const fragpunk_BASE =
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/fragpunk';

const MASTERS = {
  tutorial: `${fragpunk_BASE}/a0f5bd09-1a27-4419-abd8-b568665f8a40/1794008121990-ksd4fl-arctic-cheats-how-to-setup-fragpunk-cheats-full-tutorial-ajh5udvmfaa-873x491-.webp`,
  arcS1: `${fragpunk_BASE}/ad4c79ec-795c-4c4f-b7f2-4126c15eb0d4/1793866406963-t4fhr9-arcane-FragPunk-s1.webp`,
  arcS2: `${fragpunk_BASE}/ad4c79ec-795c-4c4f-b7f2-4126c15eb0d4/1793866391955-mn4li4-arcane-FragPunk-s2.webp`,
  arcS3: `${fragpunk_BASE}/ad4c79ec-795c-4c4f-b7f2-4126c15eb0d4/1793866372473-d20cm3-arcane-FragPunk-s3.webp`,
  arcS4: `${fragpunk_BASE}/ad4c79ec-795c-4c4f-b7f2-4126c15eb0d4/1793866348754-97lv7p-arcane-FragPunk-s4.webp`,
};

const HERO_FETCH_ALT = {
  tutorial: 'fragpunk cheat setup tutorial screenshot on PC',
  arcS1: 'fragpunk in-raid ESP capture one',
  arcS2: 'fragpunk in-raid ESP capture two',
  arcS3: 'fragpunk in-raid ESP capture three',
  arcS4: 'fragpunk in-raid ESP capture four',
};

/** Homepage hero carousel */
const HERO_FETCH = [
  { id: 'fragpunk-hero-1', url: MASTERS.tutorial, alt: HERO_FETCH_ALT.tutorial },
  { id: 'fragpunk-hero-2', url: MASTERS.arcS1, alt: HERO_FETCH_ALT.arcS1 },
  { id: 'fragpunk-hero-3', url: MASTERS.arcS2, alt: HERO_FETCH_ALT.arcS2 },
  { id: 'fragpunk-hero-4', url: MASTERS.arcS3, alt: HERO_FETCH_ALT.arcS3 },
  { id: 'fragpunk-hero-5', url: MASTERS.arcS4, alt: HERO_FETCH_ALT.arcS4 },
];

/** Blogs, product slides — reuse hero masters */
const BLOG_FETCH = [
  { id: 'fragpunk-shot-1', url: MASTERS.tutorial, alt: HERO_FETCH_ALT.tutorial },
  { id: 'fragpunk-shot-2', url: MASTERS.arcS1, alt: HERO_FETCH_ALT.arcS1 },
  { id: 'fragpunk-shot-3', url: MASTERS.arcS2, alt: HERO_FETCH_ALT.arcS2 },
  { id: 'fragpunk-shot-4', url: MASTERS.arcS3, alt: HERO_FETCH_ALT.arcS3 },
  { id: 'fragpunk-shot-5', url: MASTERS.arcS4, alt: HERO_FETCH_ALT.arcS4 },
  { id: 'fragpunk-shot-6', url: MASTERS.arcS3, alt: HERO_FETCH_ALT.arcS3 },
  { id: 'fragpunk-shot-7', url: MASTERS.arcS2, alt: HERO_FETCH_ALT.arcS2 },
];

/** Products hub in-raid flip cards */
const GALLERY_FETCH = [
  { id: 'fragpunk-gallery-1', url: MASTERS.arcS1, alt: HERO_FETCH_ALT.arcS1 },
  { id: 'fragpunk-gallery-2', url: MASTERS.arcS2, alt: HERO_FETCH_ALT.arcS2 },
  { id: 'fragpunk-gallery-3', url: MASTERS.arcS3, alt: HERO_FETCH_ALT.arcS3 },
];

fs.mkdirSync(blogDir, { recursive: true });

async function download(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

async function writeDerivatives(item, buf, sharp) {
  const master = path.join(blogDir, `${item.id}.webp`);
  await sharp(buf).webp({ quality: 82, effort: 6 }).toFile(master);
  await sharp(buf)
    .resize({ width: 1200, height: 630, fit: 'cover', position: 'centre' })
    .webp({ quality: 78 })
    .toFile(path.join(blogDir, `${item.id}-og.webp`));
  for (const width of widths) {
    await sharp(buf)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 68 })
      .toFile(path.join(blogDir, `${item.id}-${width}.webp`));
  }
}

async function fetchSet(list, { skipIfPresent, label }) {
  const { default: sharp } = await import('sharp');
  for (const item of list) {
    const master = path.join(blogDir, `${item.id}.webp`);
    if (skipIfPresent && fs.existsSync(master)) {
      process.stdout.write(`${item.id} (cached) `);
      continue;
    }
    process.stdout.write(item.id);
    const buf = await download(item.url);
    await writeDerivatives(item, buf, sharp);
    process.stdout.write(' ok ');
  }
  console.log(`\n${label}`);
}

const forceBlog = process.env.FORCE_WF_BLOG_FETCH === '1' || process.env.FORCE_OW2_FETCH === '1';
const forceHero = process.env.FORCE_WF_HERO_FETCH === '1' || process.env.FORCE_OW2_FETCH === '1';

const heroMissing = HERO_FETCH.some((item) => !fs.existsSync(path.join(blogDir, `${item.id}.webp`)));
if (heroMissing || forceHero) {
  await fetchSet(HERO_FETCH, { skipIfPresent: false, label: `Hero carousel (${HERO_FETCH.length} shots).` });
} else {
  console.log('Hero masters present; set FORCE_WF_HERO_FETCH=1 to refresh.');
}

const blogMissing = BLOG_FETCH.some((item) => !fs.existsSync(path.join(blogDir, `${item.id}.webp`)));
if (blogMissing || forceBlog) {
  await fetchSet(BLOG_FETCH, { skipIfPresent: false, label: `Blog WF library (${BLOG_FETCH.length} shots).` });
} else {
  console.log('Blog WF masters present; set FORCE_WF_BLOG_FETCH=1 to refresh from Supabase.');
}

const galleryMissing = GALLERY_FETCH.some((item) => !fs.existsSync(path.join(blogDir, `${item.id}.webp`)));
if (galleryMissing || forceBlog) {
  await fetchSet(GALLERY_FETCH, { skipIfPresent: false, label: `Gallery WF shots (${GALLERY_FETCH.length}).` });
} else {
  console.log('Gallery masters present; set FORCE_WF_BLOG_FETCH=1 to refresh.');
}

/** Remove stale blog files not in operator or blog sets. */
const keep = new Set([
  ...HERO_FETCH.flatMap((i) => [
    `${i.id}.webp`,
    `${i.id}-og.webp`,
    ...widths.map((w) => `${i.id}-${w}.webp`),
  ]),
  ...BLOG_FETCH.flatMap((i) => [
    `${i.id}.webp`,
    `${i.id}-og.webp`,
    ...widths.map((w) => `${i.id}-${w}.webp`),
  ]),
  ...GALLERY_FETCH.flatMap((i) => [
    `${i.id}.webp`,
    `${i.id}-og.webp`,
    ...widths.map((w) => `${i.id}-${w}.webp`),
  ]),
]);

let pruned = 0;
for (const name of fs.readdirSync(blogDir)) {
  if (!/\.webp$/i.test(name)) continue;
  if (keep.has(name)) continue;
  if (!name.startsWith('fragpunk-')) continue;
  fs.unlinkSync(path.join(blogDir, name));
  pruned++;
}
console.log(`Pruned ${pruned} unused blog derivative(s).`);