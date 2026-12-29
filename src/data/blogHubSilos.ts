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
      { href: '/blog/runner-roles/', label: 'Runner Guide: Abilities and Roles' },
      { href: '/blog/free/', label: 'Weapons Guide: Types and Uses' },
      { href: '/products/fragpunk-cheats/', label: 'Products hub' },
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
      { href: '/blog/fragpunk-combat-assist-esp-explained/', label: 'Shooting and awareness' },
      { href: '/blog/map-overlay/', label: 'Radar and map overlay' },
      { href: '/blog/fragpunk-patch-day-checklist/', label: 'Inventory Guide: Gear and Items' },
      { href: '/products/fragpunk-cheats/lite/', label: 'Buy Lite' },
      { href: '/products/fragpunk-cheats/pro/', label: 'Buy Pro' },
    ],
  },
  {
    id: 'routes',
    title: 'Loot & extraction',
    links: [
      { href: '/blog/are-fragpunk-cheats-safe/', label: 'Map Guide: Loot and Extraction' },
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
      { href: '/products/fragpunk-cheats/hwid-spoofer/', label: 'HWID spoofer' },
      { href: '/products/fragpunk-cheats/ugc/', label: 'UGC appeals' },
      { href: '/blog/fragpunk-accounts/', label: 'Accounts after ban' },
    ],
  },
];
