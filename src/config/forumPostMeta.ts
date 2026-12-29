/**
 * Meta titles & descriptions (≤150 chars) for forum threads (index uses PAGE_SEO).
 */
import { forumCopy } from '../data/forumCopy';

export interface ForumPostMeta {
  title: string;
  description: string;
}

export const FORUM_POST_META: Record<string, ForumPostMeta> = {
  'admin-official': {
    title: 'Forum: Live Raid Settings vs Practice Menus',
    description:
      'Which fragpunk settings carry into live raids? Buyers compare HUD, controls & practice menus before enabling ESP on public extraction runs.',
  },
  'practice-console': {
    title: 'Forum: Controls Before Aim Modules',
    description:
      'Set camera, bindings and baseline drills before fragpunk aim assist. Thread covers control profiles that make ESP and Pro modules easier to learn.',
  },
  'aim-drill-safe': {
    title: 'Forum: Practice Range Before Live Raids',
    description:
      'Use the practice range to test timing and recoil before live fragpunk raids. Community notes on low-risk drills before enabling combat modules.',
  },
  'after-patch': {
    title: 'Forum: After an fragpunk Update',
    description:
      'Post-patch checklist—game files, bindings, loader status & when to pause fragpunk cheats until the status page shows Online again.',
  },
  'lite-or-pro': {
    title: 'Forum: Preparing for a FragPunk Match',
    description:
      'Players share a simple pre-match checklist covering settings, game updates, product status and practice before a FragPunk session.',
  },
  'aim-modules': {
    title: 'Forum: Practicing Aim and Crosshair Placement',
    description:
      'A practical discussion about crosshair placement, sensitivity and short aim drills that can help FragPunk players feel more consistent.',
  },
  'aim-drill-host': {
    title: 'Forum: Squad Route Practice',
    description:
      'Repeat one extract route with callouts before changing squad strats. Forum tips for fragpunk trios balancing ESP reads and aim settings.',
  },
  'esp-include': {
    title: 'Forum: Reading the FragPunk HUD',
    description:
      'Players discuss useful HUD details, team indicators and keeping the screen clear during busy FragPunk fights.',
  },
  'esp-setup': {
    title: 'Forum: First ESP Overlay Setup',
    description:
      'Loader order, opacity, distance caps & squad filters—first-time fragpunk ESP layout advice before you grow on public servers.',
  },
  'fov-settings': {
    title: 'Forum: Aim Assist FOV That Feels Natural',
    description:
      'Soft bite cones & FOV limits that avoid snaps—pair search radius with in-game sensitivity for believable fragpunk grow fights.',
  },
  'aim-smooth': {
    title: 'Forum: Aim Assist Smoothing Explained',
    description:
      'What smoothing sliders do for fragpunk aim assist—delay, humanization & report hygiene when testing private loaders.',
  },
  'shot-timing-drill': {
    title: 'Forum: Melee Timing Drills in PvP',
    description:
      'Practice bite timing without rage toggles—forum notes on keeping fragpunk cheats believable in public fragpunk queues.',
  },
  'elite-tools': {
    title: 'Forum: Choosing Tools for Your Play Style',
    description:
      'A community discussion about checking current features and choosing settings that fit your FragPunk play style.',
  },
  'lite-pro': {
    title: 'Forum: FragPunk Settings in Plain English',
    description:
      'Straightforward tips for reviewing product details, match settings and account safety before playing FragPunk.',
  },
  'skin-info': {
    title: 'Forum: Skin Changer Expectations',
    description:
      'Client preview vs online cosmetics—how fragpunk skin changer checkout works & what streams still show on recordings.',
  },
  'anti-cheat-init': {
    title: 'Forum: anti-cheat Init Failed on fragpunk?',
    description:
      'anti-cheat startup errors—repair steps before assuming HWID ban or buying spoofer tools you may not need on PC.',
  },
  'ext-loader': {
    title: 'Forum: External fragpunk Loader FAQ',
    description:
      'External loader basics—overlay process, portal updates after patches & why official delivery beats random forum links.',
  },
  'stream-check': {
    title: 'Forum: Hide ESP from OBS',
    description:
      'Stream proof tests for fragpunk ESP—OBS, Discord share & capture cards before you go live with overlays enabled.',
  },
  'hwid-check': {
    title: 'Forum: HWID Ban — Spoofer or New PC?',
    description:
      'Hardware flag symptoms, spoofer setup order & when to open HWID tickets after anti-cheat bans on fragpunk.',
  },
  'pre-install': {
    title: 'Forum: Read This Before Installing',
    description:
      'Pre-install checklist—loader status, tier pick, anti-cheat acceptance & avoiding leaked loader downloads before first inject.',
  },
  'choose-tier': {
    title: 'Forum: Which fragpunk Tier to Buy?',
    description:
      'Community tier advice for buy intent—Lite operator ESP vs Pro aim assist plus links to live loader status on buyfragpunkcheats.com.',
  },
};

export function getForumPostMeta(slug: string): ForumPostMeta | undefined {
  const curated = FORUM_POST_META[slug];
  if (curated) return curated;
  const raidCopy = forumCopy[slug];
  if (raidCopy?.title && raidCopy.excerpt) {
    return { title: raidCopy.title, description: raidCopy.excerpt };
  }
  return undefined;
}
