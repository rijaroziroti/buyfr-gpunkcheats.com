/** Unique search titles, descriptions (150 chars max), and visible headings by route. */
export interface PageSeoEntry {
  title: string;
  description: string;
  h1: string;
  h2?: string;
}

export const META_DESC_MAX = 150;

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'marathon Cheats & Hacks for PC | ESP & Status',
    description:
      'Get marathon cheats on PC—raid ESP, loot intel & soft aim. Check live loader status after Denuvo patches, then buy Lite or Pro when Online.',
    h1: 'Marathon Cheats',
    h2: 'ESP, Soft Aim, Loot ESP & Spoofer',
  },
  '/products/marathon-cheats/': {
    title: 'Buy Cheats for marathon | ESP, Pro & Utilities',
    description:
      'Shop marathon cheats on Windows—compare Lite ESP, Pro aim assist and utilities. Confirm undetected status and delivery before checkout today.',
    h1: 'Buy marathon Cheats',
    h2: 'ESP, Aim Features & Utilities',
  },
  '/products/marathon-cheats/lite/': {
    title: 'Buy Undetected marathon ESP | Lite Tier',
    description:
      'Buy undetected marathon ESP on Lite—player boxes, loot containers & 2D radar for raids. Check Online status before your first extraction run.',
    h1: 'marathon ESP Cheats for PC',
  },
  '/products/marathon-cheats/pro/': {
    title: 'marathon Pro Cheats | Aim Assist & ESP',
    description:
      'marathon Pro adds aim assist, triggerbot options and ESP on PC. Review modules, Windows setup and loader status before you upgrade from Lite.',
    h1: 'marathon Pro Cheats: Aim Assist & ESP',
  },
  '/products/marathon-cheats/unlock-all/': {
    title: 'marathon Skin Changer | Local Preview Tool',
    description:
      'Preview marathon skins on your PC—learn what capture tools show vs real inventory. Read limits and stream caveats before buying the skin changer.',
    h1: 'marathon Skin Changer',
  },
  '/products/marathon-cheats/hwid-spoofer/': {
    title: 'marathon HWID Spoofer | Denuvo Hardware Ban',
    description:
      'marathon HWID spoofer for Denuvo hardware locks—session workflow, BIOS virtualization & loader order. Separate from account-only ban recovery.',
    h1: 'marathon HWID Spoofer for Hardware Bans',
  },
  '/products/marathon-cheats/ugc/': {
    title: 'marathon Ban Appeal Tools | UGC Recovery',
    description:
      'Draft marathon ban appeals with timelines, screenshots & notes. UGC recovery tools organize evidence—they do not promise a platform unban.',
    h1: 'marathon Ban Appeal & Account Recovery',
  },
  '/products/marathon-cheats/utilities/': {
    title: 'Marathon DMA Setup & Requirements | Utilities',
    description:
      'Compare Marathon DMA with a spoofer or appeal tool. DMA needs a second PC and compatible hardware; confirm your setup before checkout.',
    h1: 'marathon Cheat Utilities: Spoofer & Recovery',
  },
  '/products/marathon-cheats/details/': {
    title: 'marathon Cheats Pricing | Plans & Delivery',
    description:
      'See marathon cheat pricing, Lite vs Pro plans & portal delivery. Compare modules and check loader status the same day you intend to purchase.',
    h1: 'marathon Cheats Pricing & Checkout',
    h2: 'Modules included & secure delivery',
  },
  '/blog/': {
    title: 'marathon Cheat Guides | ESP, Aimbot & Setup',
    description:
      'Expert marathon guides—world ESP, triggerbot tuning, loot filters, HWID recovery & patch-day checks for Windows PC. Deep docs, one topic each.',
    h1: 'marathon cheats Guides',
    h2: 'ESP, aim features & patch-day setup',
  },
  '/forum/': {
    title: 'marathon Forum | ESP, Aim & Loader Help',
    description:
      'Ask buyers about marathon ESP layouts, aim modules, post-patch pauses & spoofer setup. Forum threads link to official guides and live status.',
    h1: 'marathon Forum',
    h2: 'Gameplay Discussions & Support',
  },
  '/reviews/': {
    title: 'marathon Reviews | Verified Buyer Feedback',
    description:
      'Read marathon reviews on loader setup, ESP clarity, aim tuning & support after patches. Filter by Lite, Pro, utilities, rating, or date.',
    h1: 'marathon Reviews',
    h2: 'Buyer ratings and feedback',
  },
  '/faq/': {
    title: 'marathon Cheats FAQ | Tiers & Ban Risk',
    description:
      'marathon cheats FAQ—Lite vs Pro, checkout, Windows specs, HWID vs account bans & when to pause after patches. Read before you pay.',
    h1: 'marathon Cheats FAQ',
    h2: 'Setup, loader & recovery',
  },
  '/terms/': {
    title: 'Terms of Sale | marathon Cheats Store',
    description:
      'Terms for marathon cheat licenses—digital delivery, refunds, acceptable use & chargebacks. Review before checkout on cheats-marathon.net.',
    h1: 'marathon Cheats Terms of Sale',
  },
  '/about/': {
    title: 'About cheats-marathon.net | marathon Store',
    description:
      'Who runs cheats-marathon.net—marathon product guides, loader status policy, support channels & how we write honest compatibility copy.',
    h1: 'About Buy marathon Cheats',
  },
  '/status/': {
    title: 'marathon Cheat Status | Loader & Undetected',
    description:
      'Live marathon cheat status—Online, Updating or Offline per product. Check undetected labels after Denuvo, Anybrain or patch-day before launch.',
    h1: 'marathon Cheats Loader Status',
  },
  '/support/': {
    title: 'marathon Support | Loader & Checkout Help',
    description:
      'Contact marathon cheat support for loader access, checkout and setup errors. Bring order ID, game version and the exact error text for faster help.',
    h1: 'marathon Cheats Support',
    h2: 'Loader, checkout & setup help',
  },
  '/privacy/': {
    title: 'Privacy Policy | cheats-marathon.net',
    description:
      'Privacy policy for cheats-marathon.net—analytics, support tickets & checkout partner data. See what we collect and how to request deletion.',
    h1: 'Privacy Policy',
  },
  '/404/': {
    title: 'Page Not Found | marathon Cheats',
    description:
      'That marathon URL is missing. Return home for cheats & ESP, open guides, check loader status, or contact support for checkout help.',
    h1: 'Page not found',
  },
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  return PAGE_SEO[normalizeSeoPath(pathname)];
}

export function getPageH1(pathname: string): string | undefined {
  return getPageSeoEntry(pathname)?.h1;
}

export function getPageH2(pathname: string): string | undefined {
  return getPageSeoEntry(pathname)?.h2;
}
