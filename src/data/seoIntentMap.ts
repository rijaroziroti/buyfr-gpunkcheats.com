/**
 * One primary URL per search intent — use on hub pages and internal linking.
 * Secondary URLs support the primary; long-tail supporting blogs stay indexable with self-canonicals.
 */
export interface SeoIntentRow {
  intent: string;
  primaryPath: string;
  primaryLabel: string;
  secondary: { path: string; label: string }[];
  rule: string;
}

export const SEO_INTENT_MAP: SeoIntentRow[] = [
  {
    intent: 'Buy / transactional fragpunk cheats',
    primaryPath: '/products/fragpunk-cheats/',
    primaryLabel: 'Products hub',
    secondary: [
      { path: '/products/fragpunk-cheats/pro/', label: 'Pro aim assist' },
      { path: '/products/fragpunk-cheats/lite/', label: 'Buy undetected ESP (Lite)' },
      { path: '/blog/buy-guide/', label: 'Buy cheats for fragpunk' },
      { path: '/status/', label: 'fragpunk cheat status' },
    ],
    rule: 'Money intent → hub or tier page; always check status before checkout.',
  },
  {
    intent: 'fragpunk hacks (synonym for cheats)',
    primaryPath: '/blog/what-are-fragpunk-cheats/',
    primaryLabel: 'Cheats & hacks explained',
    secondary: [
      { path: '/', label: 'Home' },
      { path: '/products/fragpunk-cheats/', label: 'Products hub' },
    ],
    rule: 'Hacks queries → education page; checkout on products hub.',
  },
  {
    intent: 'Cheats for fragpunk / buy undetected ESP',
    primaryPath: '/products/fragpunk-cheats/lite/',
    primaryLabel: 'Lite ESP tier',
    secondary: [
      { path: '/blog/buy-guide/', label: 'Buy guide' },
      { path: '/blog/esp/', label: 'ESP setup' },
      { path: '/status/', label: 'Status' },
    ],
    rule: 'ESP buy intent → Lite; confirm Online before payment.',
  },
  {
    intent: 'Safe / status / ban risk',
    primaryPath: '/blog/are-fragpunk-cheats-safe/',
    primaryLabel: 'Are fragpunk cheats safe?',
    secondary: [
      { path: '/status/', label: 'status page' },
      { path: '/blog/patch-day/', label: 'Patch day' },
    ],
    rule: 'Safety hub is primary; undetected / anti-cheat keyword posts are separate indexable support URLs.',
  },
  {
    intent: 'HWID / hardware ban recovery',
    primaryPath: '/products/fragpunk-cheats/hwid-spoofer/',
    primaryLabel: 'HWID Spoofer product',
    secondary: [
      { path: '/blog/hwid/', label: 'HWID setup guide' },
      { path: '/products/fragpunk-cheats/utilities/', label: 'Utilities hub' },
    ],
    rule: 'Commercial HWID queries → product; how-to → blog.',
  },
  {
    intent: 'Account / UGC recovery',
    primaryPath: '/products/fragpunk-cheats/ugc/',
    primaryLabel: 'UGC product',
    secondary: [{ path: '/products/fragpunk-cheats/utilities/', label: 'Utilities hub' }],
    rule: 'UGC buy intent stays on UGC.',
  },
  {
    intent: 'Triggerbot / aim assist / combat modules',
    primaryPath: '/blog/aimbot/',
    primaryLabel: 'Aim assist & triggerbot guide',
    secondary: [
      { path: '/blog/recoil/', label: 'No recoil tuning' },
      { path: '/blog/fov/', label: 'Aim FOV' },
      { path: '/products/fragpunk-cheats/pro/', label: 'Pro tier' },
    ],
    rule: 'Silent/magic bullet URL is noindex → /blog/aimbot/; deep tuning stays on aimbot guide.',
  },
  {
    intent: 'World ESP / skeleton / drone / FragPunk machine ESP',
    primaryPath: '/blog/esp/',
    primaryLabel: 'ESP & world markers guide',
    secondary: [
      { path: '/blog/loot/', label: 'Loot & extraction ESP' },
      { path: '/blog/map-overlay/', label: '2D radar' },
      { path: '/products/fragpunk-cheats/lite/', label: 'Lite tier' },
    ],
    rule: 'Buy-ESP support URL is noindex → /blog/esp/; setup depth stays on ESP guide.',
  },
  {
    intent: 'Loot ESP containers / extraction esp',
    primaryPath: '/blog/loot/',
    primaryLabel: 'Loot ESP guide',
    secondary: [
      { path: '/blog/esp/', label: 'Player & world ESP' },
      { path: '/products/fragpunk-cheats/lite/', label: 'Lite tier' },
    ],
    rule: 'Container loot intent → loot guide; players → esp guide.',
  },
  {
    intent: 'No recoil / weapon handling',
    primaryPath: '/blog/recoil/',
    primaryLabel: 'Recoil & combat tuning',
    secondary: [{ path: '/blog/aimbot/', label: 'Aim assist' }],
    rule: 'No recoil phrases → recoil guide; confirm module names on Pro listing.',
  },
  {
    intent: 'Private external cheat / DMA fragpunk',
    primaryPath: '/blog/external/',
    primaryLabel: 'External loader guide',
    secondary: [
      { path: '/products/fragpunk-cheats/utilities/', label: 'DMA utilities' },
      { path: '/blog/features/', label: 'Feature checklist' },
    ],
    rule: 'Generic DMA education only—no third-party brand landing pages.',
  },
  {
    intent: 'Map routes / loot priority / extraction planning',
    primaryPath: '/blog/are-fragpunk-cheats-safe/',
    primaryLabel: 'Map Guide: Loot and Extraction',
    secondary: [
      { path: '/blog/fragpunk-patch-day-checklist/', label: 'Inventory Guide: Gear and Items' },
      { path: '/blog/map-overlay/', label: 'Map and radar guide' },
    ],
    rule: 'Use the map guide for route planning, loot priorities, and extraction decisions.',
  },
  {
    intent: 'Runner Shell abilities / team roles',
    primaryPath: '/blog/runner-roles/',
    primaryLabel: 'Runner Guide: Abilities and Roles',
    secondary: [
      { path: '/products/fragpunk-cheats/', label: 'Products hub' },
      { path: '/blog/fragpunk-cheats-missions-squad/', label: 'Squad run planning' },
    ],
    rule: 'Explain Shell abilities and crew jobs before suggesting a setup.',
  },
  {
    intent: 'Loader status / patch day',
    primaryPath: '/status/',
    primaryLabel: 'status page',
    secondary: [
      { path: '/blog/patch-day/', label: 'Patch-day checklist' },
      { path: '/blog/fragpunk-patch-day-checklist/', label: 'Inventory Guide: Gear and Items' },
    ],
    rule: 'Use the status page for availability and the inventory guide for loadout planning.',
  },
  {
    intent: '2D radar / map overlay',
    primaryPath: '/blog/map-overlay/',
    primaryLabel: '2D radar guide',
    secondary: [
      { path: '/blog/esp/', label: 'Player ESP' },
      { path: '/products/fragpunk-cheats/lite/', label: 'Lite tier' },
    ],
    rule: 'Map overlay intent stays on map-overlay guide.',
  },
  {
    intent: 'Buy Pro aim assist / ranked raids',
    primaryPath: '/blog/buy-fragpunk-combat-assist-ranked/',
    primaryLabel: 'Buy Pro aim assist guide',
    secondary: [
      { path: '/blog/fragpunk-combat-assist-esp-explained/', label: 'Aim assist & ESP tuning' },
      { path: '/blog/loot/', label: 'Product guide' },
    ],
    rule: 'High-intent buyers → Official server checkout guide; tune on combat assist article.',
  },
  {
    intent: 'Weapon types / uses / loadout pairings',
    primaryPath: '/blog/free/',
    primaryLabel: 'Weapons Guide: Types and Uses',
    secondary: [
      { path: '/blog/fragpunk-patch-day-checklist/', label: 'Inventory and gear guide' },
      { path: '/blog/loot/', label: 'Feature guide' },
    ],
    rule: 'Explain weapon roles and practical loadout pairings in plain language.',
  },
];
