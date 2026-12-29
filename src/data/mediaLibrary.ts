/**
 * Hero carousel vs blog/product imagery (Supabase seo-media-library/fragpunk).
 */
import { fragpunk_IMAGE_URLS } from './fragpunkImageUrls';

export const heroMediaLibrary = [
  {
    id: 'fragpunk-hero-1',
    hero: true,
    src: fragpunk_IMAGE_URLS[0],
    alt: 'fragpunk cheat setup tutorial screenshot on PC',
    caption: 'Loader setup',
    captionDesc: 'Full tutorial overlay for fragpunk on Windows',
  },
  {
    id: 'fragpunk-hero-2',
    hero: true,
    src: fragpunk_IMAGE_URLS[1],
    alt: 'fragpunk in-raid ESP and HUD gameplay capture one',
    caption: 'In-raid ESP',
    captionDesc: 'Player markers and combat overlay in a live raid',
  },
  {
    id: 'fragpunk-hero-3',
    hero: true,
    src: fragpunk_IMAGE_URLS[2],
    alt: 'fragpunk in-raid ESP and HUD gameplay capture two',
    caption: 'Squad push',
    captionDesc: 'Read rivals and loot before you commit',
  },
  {
    id: 'fragpunk-hero-4',
    hero: true,
    src: fragpunk_IMAGE_URLS[3],
    alt: 'fragpunk in-raid ESP and HUD gameplay capture three',
    caption: 'Map control',
    captionDesc: 'Overlay tuned for extraction runs',
  },
  {
    id: 'fragpunk-hero-5',
    hero: true,
    src: fragpunk_IMAGE_URLS[4],
    alt: 'fragpunk in-raid ESP and HUD gameplay capture four',
    caption: 'Extraction window',
    captionDesc: 'ESP and aim settings during a contested extract',
  },
  {
    id: 'fragpunk-hero-6',
    hero: true,
    src: fragpunk_IMAGE_URLS[5],
    alt: 'FragPunk gameplay capture',
    caption: 'FragPunk run',
    captionDesc: 'Gameplay capture from Tau Ceti IV',
  },
] as const;

/** Blog / product galleries — five fragpunk Supabase masters */
export const blogMediaLibrary = [
  {
    id: 'fragpunk-raid-1',
    src: fragpunk_IMAGE_URLS[0],
    alt: 'fragpunk cheat setup tutorial for guide articles',
    caption: 'Setup walkthrough',
    captionDesc: 'Tutorial capture for blogs and product pages',
  },
  {
    id: 'fragpunk-raid-2',
    src: fragpunk_IMAGE_URLS[1],
    alt: 'fragpunk raid gameplay still for guides',
    caption: 'Raid capture',
    captionDesc: 'In-raid HUD for awareness guides',
  },
  {
    id: 'fragpunk-raid-3',
    src: fragpunk_IMAGE_URLS[2],
    alt: 'fragpunk squad fight gameplay still',
    caption: 'Combat overlay',
    captionDesc: 'ESP during a contested push',
  },
  {
    id: 'fragpunk-raid-4',
    src: fragpunk_IMAGE_URLS[3],
    alt: 'fragpunk map overlay gameplay still',
    caption: 'Tactical intel',
    captionDesc: 'Map and player markers in raid',
  },
  {
    id: 'fragpunk-raid-5',
    src: fragpunk_IMAGE_URLS[4],
    alt: 'fragpunk extraction gameplay still',
    caption: 'Extract phase',
    captionDesc: 'Late-raid overlay reference',
  },
  {
    id: 'fragpunk-raid-6',
    src: fragpunk_IMAGE_URLS[5],
    alt: 'fragpunk aim assist overlay still',
    caption: 'Aim settings',
    captionDesc: 'Combat module reference shot',
  },
  {
    id: 'fragpunk-raid-7',
    src: fragpunk_IMAGE_URLS[4],
    alt: 'fragpunk loot route gameplay still',
    caption: 'Loot routing',
    captionDesc: 'Resource ESP reference',
  },
] as const;

export type HeroMediaAsset = (typeof heroMediaLibrary)[number];
export type BlogMediaAsset = (typeof blogMediaLibrary)[number];
export type MediaAsset = HeroMediaAsset | BlogMediaAsset;

function findMedia(id: string): MediaAsset | undefined {
  return (
    heroMediaLibrary.find((m) => m.id === id) ?? blogMediaLibrary.find((m) => m.id === id)
  );
}

export function mediaById(id: string): MediaAsset {
  const hit = findMedia(id);
  if (!hit) throw new Error(`Unknown media id: ${id}`);
  return hit;
}

export function blogMediaById(id: string): BlogMediaAsset {
  const hit = blogMediaLibrary.find((m) => m.id === id);
  if (!hit) throw new Error(`Unknown blog media id: ${id}`);
  return hit;
}
