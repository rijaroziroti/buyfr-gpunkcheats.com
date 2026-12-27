import { PRODUCT_BASE } from '../config/site';
import { marathon_RAID_IMAGE_URLS } from './marathonImageUrls';

export interface ProductGalleryCard {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  tag: string;
  points: string[];
  href: string;
}

/** In-raid gallery cards on the Marathon products hub. */
export const productGalleryCards: ProductGalleryCard[] = [
  {
    id: 'marathon-player-esp',
    title: 'See nearby players',
    image: marathon_RAID_IMAGE_URLS[0],
    imageAlt: 'Marathon gameplay capture for player awareness',
    tag: 'Vision',
    href: `${PRODUCT_BASE}lite/`,
    points: [
      'Show nearby player markers and distance on screen.',
      'Use different colors to tell teammates and opponents apart.',
      'Turn off extra labels when the screen feels too busy.',
    ],
  },
  {
    id: 'marathon-loot-esp',
    title: 'Find loot and extraction',
    image: marathon_RAID_IMAGE_URLS[1],
    imageAlt: 'Marathon gameplay capture for loot and extraction routes',
    tag: 'Loot',
    href: `${PRODUCT_BASE}lite/`,
    points: [
      'Mark useful loot so you can check fewer containers.',
      'Keep your extraction route in view while you move.',
      'Hide labels you do not need.',
    ],
  },
  {
    id: 'marathon-combat-aim',
    title: 'Simple aim settings',
    image: marathon_RAID_IMAGE_URLS[2],
    imageAlt: 'Marathon gameplay capture for combat and aim settings',
    tag: 'Combat',
    href: `${PRODUCT_BASE}pro/`,
    points: [
      'Keep aim settings clear and easy to adjust.',
      'Change one setting at a time so you can tell what helped.',
      'Use aim controls and player markers as separate tools.',
    ],
  },
];
