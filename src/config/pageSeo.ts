/** Unique search titles, descriptions (150 chars max), and visible headings by route. */
export interface PageSeoEntry {
  title: string;
  description: string;
  h1: string;
  h2?: string;
}

export const META_DESC_MAX = 150;

/** Curated search snippets for each primary site page. Descriptions stay under 150 characters. */
const PAGE_SEARCH_META: Record<string, Pick<PageSeoEntry, 'title' | 'description'>> = {
  '/': { title: 'FragPunk Cheats for PC | ESP and Status', description: 'Explore FragPunk cheats for PC, including ESP and aim features. Compare plans and check current loader status before you buy.' },
  '/products/fragpunk-cheats/': { title: 'Buy FragPunk Cheats | ESP, Pro and Utilities', description: 'Compare FragPunk ESP, Pro aim features, and utilities. Review plan details, requirements, and current status before checkout.' },
  '/products/fragpunk-cheats/lite/': { title: 'FragPunk ESP Cheats | Lite Plan Features', description: 'See what the FragPunk Lite plan includes, from player markers to radar. Check compatibility and current status before choosing.' },
  '/products/fragpunk-cheats/pro/': { title: 'FragPunk Pro Cheats | Aim Features and ESP', description: 'Review FragPunk Pro aim features, ESP modules, setup details, and loader status before upgrading from Lite.' },
  '/products/fragpunk-cheats/unlock-all/': { title: 'FragPunk Skin Changer | Preview Details', description: 'Learn how the FragPunk skin preview works, what stays local, and what other players see before you choose this tool.' },
  '/products/fragpunk-cheats/hwid-spoofer/': { title: 'FragPunk HWID Spoofer | Device Restrictions', description: 'Review FragPunk HWID spoofer requirements and setup steps. Understand device restrictions and account bans before checkout.' },
  '/products/fragpunk-cheats/ugc/': { title: 'FragPunk Appeal Organizer | UGC Recovery', description: 'Organize FragPunk appeal notes, screenshots, and timelines with UGC tools. Review the limits before getting started.' },
  '/products/fragpunk-cheats/utilities/': { title: 'FragPunk Utilities | DMA and Recovery Tools', description: 'Compare FragPunk DMA, HWID, and recovery utilities. Check hardware needs and product details before choosing a tool.' },
  '/products/fragpunk-cheats/details/': { title: 'FragPunk Cheats Pricing | Plans and Delivery', description: 'Compare FragPunk plan features, pricing, and portal delivery. Check loader status before placing an order.' },
  '/blog/': { title: 'FragPunk Guides | ESP, Setup and Updates', description: 'Browse FragPunk guides on ESP, settings, setup, account restrictions, and updates. Find clear answers by topic.' },
  '/compare-guides/': { title: 'FragPunk Compare Guides | Browse All Topics', description: 'Browse FragPunk guides by topic, with clear descriptions and direct links for settings, aim, maps, updates, and setup.' },
  '/forum/': { title: 'FragPunk Forum | Settings and Setup Help', description: 'Browse FragPunk discussions about settings, updates, and setup. Threads link to related guides and current status information.' },
  '/reviews/': { title: 'FragPunk Reviews | Buyer Feedback', description: 'Read buyer feedback about FragPunk setup, features, and support. Browse reviews by product, rating, or date.' },
  '/faq/': { title: 'FragPunk Cheats FAQ | Plans and Setup', description: 'Get answers about FragPunk plans, checkout, Windows requirements, setup, and account or device restrictions.' },
  '/terms/': { title: 'Terms of Sale | FragPunk Cheats', description: 'Review the terms for digital delivery, refunds, acceptable use, and orders from buyfragpunkcheats.com.' },
  '/about/': { title: 'About Buy FragPunk Cheats | Site and Support', description: 'Learn about buyfragpunkcheats.com, our product information, status updates, and support channels.' },
  '/status/': { title: 'FragPunk Loader Status | Current Availability', description: 'Check current FragPunk loader availability by product and see whether service is online, updating, or offline.' },
  '/support/': { title: 'FragPunk Support | Orders and Setup', description: 'Get help with FragPunk orders, loader access, and setup errors. Include your order ID and the full error message.' },
  '/privacy/': { title: 'Privacy Policy | Buy FragPunk Cheats', description: 'See how buyfragpunkcheats.com handles analytics, support requests, and checkout data, and how to request data removal.' },
  '/404/': { title: 'Page Not Found | FragPunk Cheats', description: 'This page could not be found. Visit FragPunk products, browse guides, check service status, or contact support.' },
};

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'fragpunk Cheats & Hacks for PC | ESP & Status',
    description:
      'Explore FragPunk PC tools, aim settings, and player awareness. Check current product status after game updates, then review details before checkout.',
    h1: 'FragPunk Cheats',
    h2: 'ESP, Soft Aim, Loot ESP & Spoofer',
  },
  '/products/fragpunk-cheats/': {
    title: 'Buy Cheats for fragpunk | ESP, Pro & Utilities',
    description:
      'Shop fragpunk cheats on Windows—compare Lite ESP, Pro aim assist and utilities. Confirm undetected status and delivery before checkout today.',
    h1: 'Buy fragpunk Cheats',
    h2: 'ESP, Aim Features & Utilities',
  },
  '/products/fragpunk-cheats/lite/': {
    title: 'Buy Undetected fragpunk ESP | Lite Tier',
    description:
      'Review FragPunk player ESP, display options, and current product status. Check compatibility and product details before choosing an option.',
    h1: 'fragpunk ESP Cheats for PC',
  },
  '/products/fragpunk-cheats/pro/': {
    title: 'fragpunk Pro Cheats | Aim Assist & ESP',
    description:
      'fragpunk Pro adds aim assist, triggerbot options and ESP on PC. Review modules, Windows setup and loader status before you upgrade from Lite.',
    h1: 'fragpunk Pro Cheats: Aim Assist & ESP',
  },
  '/products/fragpunk-cheats/unlock-all/': {
    title: 'fragpunk Skin Changer | Local Preview Tool',
    description:
      'Preview fragpunk skins on your PC—learn what capture tools show vs real inventory. Read limits and stream caveats before buying the skin changer.',
    h1: 'fragpunk Skin Changer',
  },
  '/products/fragpunk-cheats/hwid-spoofer/': {
    title: 'FragPunk HWID Spoofer | Device Ban Guide',
    description:
      'Understand device restrictions and what an HWID spoofer claims to change. Review compatibility, setup, and account limits before choosing a product.',
    h1: 'fragpunk HWID Spoofer for Hardware Bans',
  },
  '/products/fragpunk-cheats/ugc/': {
    title: 'fragpunk Ban Appeal Tools | UGC Recovery',
    description:
      'Draft fragpunk ban appeals with timelines, screenshots & notes. UGC recovery tools organize evidence—they do not promise a platform unban.',
    h1: 'fragpunk Ban Appeal & Account Recovery',
  },
  '/products/fragpunk-cheats/utilities/': {
    title: 'FragPunk DMA Setup & Requirements | Utilities',
    description:
      'Compare FragPunk DMA with a spoofer or appeal tool. DMA needs a second PC and compatible hardware; confirm your setup before checkout.',
    h1: 'fragpunk Cheat Utilities: Spoofer & Recovery',
  },
  '/products/fragpunk-cheats/details/': {
    title: 'fragpunk Cheats Pricing | Plans & Delivery',
    description:
      'See fragpunk cheat pricing, setup, portal delivery, and current module details. Review availability and check loader status the same day you intend to purchase.',
    h1: 'fragpunk Cheats Pricing & Checkout',
    h2: 'Modules included & secure delivery',
  },
  '/blog/': {
    title: 'fragpunk Cheat Guides | ESP, Aimbot & Setup',
    description:
      'Expert fragpunk guides—world ESP, triggerbot tuning, loot filters, HWID recovery & patch-day checks for Windows PC. Deep docs, one topic each.',
    h1: 'fragpunk cheats Guides',
    h2: 'ESP, aim features & patch-day setup',
  },
  '/compare-guides/': {
    title: 'FragPunk Compare Guides | Browse All Topics',
    description: 'Browse FragPunk guides by topic, with clear descriptions and direct links for settings, aim, maps, updates, and setup.',
    h1: 'Compare guides and find your next answer',
    h2: 'Browse every guide by topic',
  },
  '/forum/': {
    title: 'fragpunk Forum | ESP, Aim & Loader Help',
    description:
      'Ask buyers about fragpunk ESP layouts, aim modules, post-patch pauses & spoofer setup. Forum threads link to official guides and live status.',
    h1: 'fragpunk Forum',
    h2: 'Gameplay Discussions & Support',
  },
  '/reviews/': {
    title: 'fragpunk Reviews | Verified Buyer Feedback',
    description:
      'Read fragpunk reviews on loader setup, ESP clarity, aim tuning & support after patches. Filter by Lite, Pro, utilities, rating, or date.',
    h1: 'fragpunk Reviews',
    h2: 'Buyer ratings and feedback',
  },
  '/faq/': {
    title: 'fragpunk Cheats FAQ | Tiers & Ban Risk',
    description:
      'fragpunk cheats FAQ—checkout, Windows specs, HWID vs account bans & when to pause after patches. Read before you pay.',
    h1: 'fragpunk Cheats FAQ',
    h2: 'Setup, loader & recovery',
  },
  '/terms/': {
    title: 'Terms of Sale | fragpunk Cheats Store',
    description:
      'Terms for fragpunk cheat licenses—digital delivery, refunds, acceptable use & chargebacks. Review before checkout on buyfragpunkcheats.com.',
    h1: 'fragpunk Cheats Terms of Sale',
  },
  '/about/': {
    title: 'About buyfragpunkcheats.com | fragpunk Store',
    description:
      'Who runs buyfragpunkcheats.com—fragpunk product guides, loader status policy, support channels & how we write honest compatibility copy.',
    h1: 'About Buy fragpunk Cheats',
  },
  '/status/': {
    title: 'fragpunk Cheat Status | Loader & Undetected',
    description:
      'Check current FragPunk product status, including Online, Updating, or Offline notices. Review compatibility after game updates before use.',
    h1: 'fragpunk Cheats Loader Status',
  },
  '/support/': {
    title: 'fragpunk Support | Loader & Checkout Help',
    description:
      'Contact fragpunk cheat support for loader access, checkout and setup errors. Bring order ID, game version and the exact error text for faster help.',
    h1: 'fragpunk Cheats Support',
    h2: 'Loader, checkout & setup help',
  },
  '/privacy/': {
    title: 'Privacy Policy | buyfragpunkcheats.com',
    description:
      'Privacy policy for buyfragpunkcheats.com—analytics, support tickets & checkout partner data. See what we collect and how to request deletion.',
    h1: 'Privacy Policy',
  },
  '/404/': {
    title: 'Page Not Found | fragpunk Cheats',
    description:
      'That fragpunk URL is missing. Return home for cheats & ESP, open guides, check loader status, or contact support for checkout help.',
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
  const path = normalizeSeoPath(pathname);
  const entry = PAGE_SEO[path];
  const searchMeta = PAGE_SEARCH_META[path];
  return entry && searchMeta ? { ...entry, ...searchMeta } : entry;
}

export function getPageH1(pathname: string): string | undefined {
  return getPageSeoEntry(pathname)?.h1;
}

export function getPageH2(pathname: string): string | undefined {
  return getPageSeoEntry(pathname)?.h2;
}
