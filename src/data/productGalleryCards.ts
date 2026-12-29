import { PRODUCT_BASE } from '../config/site';
import { fragpunk_RAID_IMAGE_URLS } from './fragpunkImageUrls';

export interface ProductGalleryCard {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  tag: string;
  points: string[];
  href: string;
}

/** In-raid gallery cards on the FragPunk products hub. */
export const productGalleryCards: ProductGalleryCard[] = [
  {
    id: 'fragpunk-player-esp',
    title: 'Spot nearby players',
    image: fragpunk_RAID_IMAGE_URLS[0],
    imageAlt: 'FragPunk in-game view for nearby player awareness',
    tag: 'Player markers',
    href: `${PRODUCT_BASE}lite/`,
    points: [
      'See nearby player markers and their distance.',
      'Use clear colors to tell teammates and opponents apart.',
      'Hide extra labels if the screen starts to feel crowded.',
    ],
  },
  {
    id: 'fragpunk-loot-esp',
    title: 'Keep track of loot and routes',
    image: fragpunk_RAID_IMAGE_URLS[1],
    imageAlt: 'FragPunk in-game view for loot and route awareness',
    tag: 'Map awareness',
    href: `${PRODUCT_BASE}lite/`,
    points: [
      'Keep useful loot information easy to find.',
      'Check your route while you move through the map.',
      'Turn off labels that do not help you.',
    ],
  },
  {
    id: 'fragpunk-combat-aim',
    title: 'Adjust aim settings at your pace',
    image: fragpunk_RAID_IMAGE_URLS[2],
    imageAlt: 'FragPunk in-game view for combat settings',
    tag: 'Aim settings',
    href: `${PRODUCT_BASE}pro/`,
    points: [
      'Start with the controls you understand.',
      'Change one setting at a time and see how it feels.',
      'Keep aim options separate from player markers.',
    ],
  },
];
