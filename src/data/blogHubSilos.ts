/** Topic hubs on /blog/ — one primary link per silo (no duplicate hrefs). */
export interface BlogHubSilo {
  id: string;
  title: string;
  links: { href: string; label: string }[];
}

export const BLOG_HUB_SILOS: BlogHubSilo[] = [
  {
    id: 'buy',
    title: 'Buy & checkout',
    links: [
      { href: '/blog/buy-guide/', label: 'Subscription worth it?' },
      { href: '/blog/lite-vs-pro/', label: 'Runner Guide: Abilities and Roles' },
      { href: '/blog/free/', label: 'Weapons Guide: Types and Uses' },
      { href: '/products/marathon-cheats/', label: 'Products hub' },
      { href: '/status/', label: 'Loader status' },
      { href: '/blog/use-codes/', label: 'After checkout setup' },
    ],
  },
  {
    id: 'combat',
    title: 'Combat & route planning',
    links: [
      { href: '/blog/esp/', label: 'map awareness' },
      { href: '/blog/aimbot/', label: 'Shot assistance' },
      { href: '/blog/marathon-combat-assist-esp-explained/', label: 'Shooting and awareness' },
      { href: '/blog/map-overlay/', label: 'Radar and map overlay' },
      { href: '/blog/marathon-patch-day-checklist/', label: 'Inventory Guide: Gear and Items' },
      { href: '/products/marathon-cheats/lite/', label: 'Buy Lite' },
      { href: '/products/marathon-cheats/pro/', label: 'Buy Pro' },
    ],
  },
  {
    id: 'routes',
    title: 'Loot & extraction',
    links: [
      { href: '/blog/are-marathon-cheats-safe/', label: 'Map Guide: Loot and Extraction' },
      { href: '/blog/patch-day/', label: 'Status after updates' },
      { href: '/status/', label: 'Loader status' },
      { href: '/blog/eac-error/', label: 'anti-cheat errors' },
    ],
  },
  {
    id: 'recovery',
    title: 'HWID & accounts',
    links: [
      { href: '/blog/hwid/', label: 'HWID guide' },
      { href: '/products/marathon-cheats/hwid-spoofer/', label: 'HWID spoofer' },
      { href: '/products/marathon-cheats/ugc/', label: 'UGC appeals' },
      { href: '/blog/marathon-accounts/', label: 'Accounts after ban' },
    ],
  },
];
