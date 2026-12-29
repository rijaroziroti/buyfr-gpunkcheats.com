import { blogMediaById, blogMediaLibrary, type MediaAsset } from './mediaLibrary';

export interface GameplayImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

function fromMedia(asset: MediaAsset): GameplayImage {
  return {
    id: asset.id,
    src: asset.src,
    alt: asset.alt,
    caption: asset.caption,
    captionDesc: asset.captionDesc,
  };
}

/** Product galleries — Supabase fragpunk shots (homepage carousel uses heroMediaLibrary). */
export const gameplayImages = {
  espMapOverlay: fromMedia(blogMediaById('fragpunk-raid-5')),
  vehicleEsp: fromMedia(blogMediaById('fragpunk-raid-4')),
  combatOverlay: fromMedia(blogMediaById('fragpunk-raid-2')),
  aimbotFov: fromMedia(blogMediaById('fragpunk-raid-6')),
  airEsp: fromMedia(blogMediaById('fragpunk-raid-1')),
  groundEsp: fromMedia(blogMediaById('fragpunk-raid-3')),
  mapOverlayIcon: fromMedia(blogMediaById('fragpunk-raid-7')),
  hackResults: fromMedia(blogMediaById('fragpunk-raid-2')),
  menuVisuals: fromMedia(blogMediaById('fragpunk-raid-3')),
  menuWorld: fromMedia(blogMediaById('fragpunk-raid-5')),
  menuAimbot: fromMedia(blogMediaById('fragpunk-raid-6')),
  menuMisc: fromMedia(blogMediaById('fragpunk-raid-1')),
} as const satisfies Record<string, GameplayImage>;

export type GameplayImageId = keyof typeof gameplayImages;

export function getGameplayImage(id: GameplayImageId): GameplayImage {
  return gameplayImages[id];
}

export const gameplayImageList = Object.values(gameplayImages);

export const NEW_BLOG_COVERS = blogMediaLibrary.map((m) => m.src);

export const NEW_BLOG_ALTS: Record<string, string> = Object.fromEntries(
  blogMediaLibrary.map((m) => [m.src, m.alt]),
);