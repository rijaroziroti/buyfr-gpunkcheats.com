/**
 * Hero carousel vs blog/product imagery (Supabase seo-media-library/marathon).
 */
import { marathon_IMAGE_URLS } from './marathonImageUrls';

export const heroMediaLibrary = [
  {
    id: 'marathon-hero-1',
    hero: true,
    src: marathon_IMAGE_URLS[0],
    alt: 'marathon cheat setup tutorial screenshot on PC',
    caption: 'Loader setup',
    captionDesc: 'Full tutorial overlay for marathon on Windows',
  },
  {
    id: 'marathon-hero-2',
    hero: true,
    src: marathon_IMAGE_URLS[1],
    alt: 'marathon in-raid ESP and HUD gameplay capture one',
    caption: 'In-raid ESP',
    captionDesc: 'Player markers and combat overlay in a live raid',
  },
  {
    id: 'marathon-hero-3',
    hero: true,
    src: marathon_IMAGE_URLS[2],
    alt: 'marathon in-raid ESP and HUD gameplay capture two',
    caption: 'Squad push',
    captionDesc: 'Read rivals and loot before you commit',
  },
  {
    id: 'marathon-hero-4',
    hero: true,
    src: marathon_IMAGE_URLS[3],
    alt: 'marathon in-raid ESP and HUD gameplay capture three',
    caption: 'Map control',
    captionDesc: 'Overlay tuned for extraction runs',
  },
  {
    id: 'marathon-hero-5',
    hero: true,
    src: marathon_IMAGE_URLS[4],
    alt: 'marathon in-raid ESP and HUD gameplay capture four',
    caption: 'Extraction window',
    captionDesc: 'ESP and aim settings during a contested extract',
  },
  {
    id: 'marathon-hero-6',
    hero: true,
    src: marathon_IMAGE_URLS[5],
    alt: 'Marathon gameplay capture',
    caption: 'Marathon run',
    captionDesc: 'Gameplay capture from Tau Ceti IV',
  },
] as const;

/** Blog / product galleries — five marathon Supabase masters */
export const blogMediaLibrary = [
  {
    id: 'marathon-raid-1',
    src: marathon_IMAGE_URLS[0],
    alt: 'marathon cheat setup tutorial for guide articles',
    caption: 'Setup walkthrough',
    captionDesc: 'Tutorial capture for blogs and product pages',
  },
  {
    id: 'marathon-raid-2',
    src: marathon_IMAGE_URLS[1],
    alt: 'marathon raid gameplay still for guides',
    caption: 'Raid capture',
    captionDesc: 'In-raid HUD for awareness guides',
  },
  {
    id: 'marathon-raid-3',
    src: marathon_IMAGE_URLS[2],
    alt: 'marathon squad fight gameplay still',
    caption: 'Combat overlay',
    captionDesc: 'ESP during a contested push',
  },
  {
    id: 'marathon-raid-4',
    src: marathon_IMAGE_URLS[3],
    alt: 'marathon map overlay gameplay still',
    caption: 'Tactical intel',
    captionDesc: 'Map and player markers in raid',
  },
  {
    id: 'marathon-raid-5',
    src: marathon_IMAGE_URLS[4],
    alt: 'marathon extraction gameplay still',
    caption: 'Extract phase',
    captionDesc: 'Late-raid overlay reference',
  },
  {
    id: 'marathon-raid-6',
    src: marathon_IMAGE_URLS[5],
    alt: 'marathon aim assist overlay still',
    caption: 'Aim settings',
    captionDesc: 'Combat module reference shot',
  },
  {
    id: 'marathon-raid-7',
    src: marathon_IMAGE_URLS[4],
    alt: 'marathon loot route gameplay still',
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
