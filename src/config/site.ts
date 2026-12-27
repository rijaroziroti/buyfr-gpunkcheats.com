export const SITE_DOMAIN = 'cheats-marathon.net';
/** Canonical HTTPS origin for sitemaps, IndexNow, and Search Console */
export const SITE_URL = `https://${SITE_DOMAIN}`;
export const CANONICAL_SITE_ORIGIN = SITE_URL;
/** Footer / forum mark (transparent). Regenerate: npm run brand:logos */
export const SITE_LOGO = '/user-logo.png';
/** Navbar corner mark */
export const SITE_MARK_IMAGE = '/user-logo.png';
/** Forum sidebar mark */
export const FORUM_LOGO = SITE_LOGO;
export const PRODUCT_BASE = '/products/marathon-cheats/';
export const TITLE_PREFIX = 'marathon Cheats';
export const SUPPORT_EMAIL = `support@${SITE_DOMAIN}`;
/** Discord invite for support tickets. Override with PUBLIC_DISCORD_URL. */
export const DISCORD_URL =
  (typeof import.meta !== 'undefined' && (import.meta.env.PUBLIC_DISCORD_URL as string | undefined)?.trim()) ||
  'https://discord.gg/Vu85F8auQS';
