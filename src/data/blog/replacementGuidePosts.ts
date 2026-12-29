import type { BlogBlock, BlogPostFull } from './types';
import { resolveBlogGuideCover } from './covers';

type ReplacementGuide = {
  title: string;
  description: string;
  readTime: string;
  body: BlogBlock[];
  faqs: { q: string; a: string }[];
};

const replacementGuides: Record<string, ReplacementGuide> = {
  'runner-roles': {
    title: 'FragPunk Runner Guide: Abilities and Roles',
    description:
      'A clear guide to Runner Shell abilities, team roles, and choosing a setup that suits the way you play.',
    readTime: '8 min read',
    body: [
      { type: 'p', text: 'A Runner Shell gives you a starting play style, not a fixed job for every match. Your abilities, weapons, cores, implants, and mods all shape what you can do. A good choice starts with a simple question: what do you want to help your crew do on this run? You might scout a route, hold a position, start a fight, or get teammates out of trouble.' },
      { type: 'h2', text: 'Learn the Shell before building around it' },
      { type: 'p', text: 'Read the Shell’s ability descriptions before you spend time tuning the rest of your kit. Look for three things: what starts the ability, what it affects, and what can interrupt or limit it. An ability that reveals information may help your crew choose a route. A defensive tool may buy a few seconds to revive, reload, or cross an exposed area. A movement ability may help you enter or leave a fight, but it does not make a risky route safe by itself.' },
      { type: 'p', text: 'Test the ability in a low-pressure run. Use it once when nothing urgent is happening, then again when enemies are nearby. Notice its range, duration, sound, and recovery time. Those details tell you when it is useful and what nearby players might notice.' },
      { type: 'h2', text: 'Think in roles, not rankings' },
      { type: 'p', text: 'A crew works better when each person knows what they are watching. A scout checks the next doorway or route and shares what they see. An entry player moves first when the crew agrees to take a fight. A support player watches the flank, carries helpful equipment, and makes space for a revive or retreat. One Runner can cover more than one role, and roles can change as the run develops.' },
      { type: 'ul', items: ['Before moving, agree who checks the route and who watches behind the crew.', 'Before a fight, decide who starts it and who keeps a safe angle.', 'If a teammate is down, say who covers the revive and who uses the recovery item.', 'If the plan stops working, call a reset instead of forcing the same approach.'] },
      { type: 'h2', text: 'Match your ability to the job' },
      { type: 'p', text: 'Use an information ability before the crew commits to a doorway, objective, or extraction route. Use a movement ability to cross a gap or break contact, not to rush ahead without your team. Defensive abilities are strongest when they protect a clear action: crossing, reviving, reloading, or holding a short position. If you cannot name the action an ability supports, you may be using it too early or carrying the wrong tools for your plan.' },
      { type: 'p', text: 'Abilities also create information for other players. Watch for audio, visual effects, and changes in the area after you activate one. A quiet route can become a busy route once a crew hears an ability or a fight. Leave yourself another option before you commit.' },
      { type: 'h2', text: 'Build around one strength' },
      { type: 'p', text: 'Cores, implants, weapons, and mods can push a Shell toward different jobs. Start with one strength you want to improve. For example, you might want more room to reposition, a steadier weapon, or extra help staying alive during a long fight. Change one part of the setup at a time so you can tell what made the difference.' },
      { type: 'p', text: 'A setup that improves one useful action is easier to understand than a collection of small bonuses with no plan. Keep notes about what you carried, what happened, and whether the setup helped. If you extract, you can compare the result with your next run. If you do not, the notes still help you avoid repeating the same mistake.' },
      { type: 'h2', text: 'Use a short team briefing' },
      { type: 'p', text: 'Before deployment, keep the plan brief. Name the first objective, the first route, and one condition that would make the crew turn back. Mention any ability that can help the group and how you will signal that it is ready. Clear callouts are more useful than a long speech about every possible fight.' },
      { type: 'h2', text: 'Practice the decision, not only the button' },
      { type: 'p', text: 'For your next few runs, focus on one decision: when to scout, when to engage, or when to leave. After each run, ask whether the ability helped with that decision. If it did, keep the setup and refine your timing. If it did not, change one part and try again. The goal is to understand your Shell well enough to make a useful call when the run gets noisy.' },
    ],
    faqs: [
      { q: 'Do Runner Shells have fixed roles?', a: 'No. Shells have different abilities, but your weapons, cores, implants, mods, and team plan can change the job you take on.' },
      { q: 'What should a new crew agree on first?', a: 'Choose a first route, decide who watches the flank, and agree on a clear reason to disengage.' },
    ],
  },
  elite: {
    title: 'FragPunk Fight Timing: Push, Hold, or Reset',
    description: 'Use cover, callouts, and timing to make better choices when a FragPunk fight starts to turn.',
    readTime: '6 min read',
    body: [
      { type: 'p', text: 'A good fight is not always the one you start. In FragPunk, your team can win space by holding a useful angle, moving together, or backing away before another group arrives. Before you commit, ask where your teammates are, how much cover you have, and what you will do if the first shot does not land. A short plan gives everyone a better chance to react.' },
      { type: 'h2', text: 'Pick a position before you peek' },
      { type: 'p', text: 'Before looking around a corner, choose where you can move if an opponent is already there. Stand near cover, keep an escape path open, and avoid exposing yourself to two angles at once. If you are holding a doorway, tell your team what you can see and what you cannot. A teammate may need to watch the other side.' },
      { type: 'p', text: 'Do not stay in the same exposed spot after firing. Opponents can use the sound and direction of a shot to guess where you are. Move to another piece of cover, reload when there is room, and check whether your team is ready before taking another peek.' },
      { type: 'h2', text: 'Push when your team can follow' },
      { type: 'p', text: 'A push works best when teammates know it is coming. Use a short callout, wait for the group to get into position, then move toward one clear target or piece of cover. If one player rushes in while the rest are still crossing open ground, the first player may be left alone.' },
      { type: 'ul', items: ['Name the route before moving.', 'Say when you are ready to go.', 'Focus on the same nearby target.', 'Stop if teammates cannot follow safely.'] },
      { type: 'h2', text: 'Use abilities with a clear purpose' },
      { type: 'p', text: 'An ability is easier to use well when you know what it should help your team do. It might help you cross a gap, check a room, hold a position, or leave a fight. Tell your team when you are using it so they can move at the right time. Afterward, watch for changes in sound, visibility, and enemy movement.' },
      { type: 'h2', text: 'Know when to hold' },
      { type: 'p', text: 'You do not have to chase every opponent you see. If your team already has a safe position or an objective to protect, holding may be the better call. Watch the route your opponents would need to take and keep enough room to move if they push. If the angle stops being useful, say so and shift together.' },
      { type: 'h2', text: 'Reset after a rough start' },
      { type: 'p', text: 'When a fight goes badly, take a moment to regroup. Check who has cover, whether anyone needs help, and which route is still open. A clean retreat can preserve your team for the next fight. Avoid re-entering one by one just because an opponent was briefly visible.' },
      { type: 'h2', text: 'Review one choice after the match' },
      { type: 'p', text: 'After a round, pick one moment to review: a peek, a push, or a retreat. Ask whether the team had enough information and whether everyone knew the plan. Change one habit for the next match and keep the rest familiar. Small, repeatable changes are easier to learn than rebuilding your whole approach after one loss.' },
    ],
    faqs: [
      { q: 'Should I push as soon as I see an opponent?', a: 'Only if your team can follow and you have a clear route to cover. Otherwise, call the position and regroup first.' },
      { q: 'When should our team reset?', a: 'Reset when you lose cover, split up, or no longer have a safe route to the fight.' },
    ],
  },
  free: {
    title: 'FragPunk Weapons Guide: Types and Uses',
    description:
      'Understand the main weapon roles in FragPunk, then choose a pair that covers different ranges and situations.',
    readTime: '9 min read',
    body: [
      { type: 'p', text: 'The best weapon is the one you can use well in the space where the fight happens. A weapon that feels strong at long range may be awkward in a small room. A fast close-range option may leave you short of reach when a crew holds an open lane. Instead of searching for one perfect pick, build a pair that covers two different jobs and learn when to switch.' },
      { type: 'h2', text: 'Start with range and handling' },
      { type: 'p', text: 'When you inspect a weapon, check its effective range, firing behavior, magazine size, reload, and how quickly you can bring it on target. Those traits matter more than a single damage number. A weapon can be powerful on paper and still be a poor fit if you cannot control its recoil or finish a reload safely.' },
      { type: 'p', text: 'Think about the places you expect to fight. Tight interiors reward quick handling and a weapon that can respond at short distance. Long sightlines give you more time to aim, but leave fewer chances to recover after a missed shot. Mixed routes call for a weapon pair that does not leave both slots trying to solve the same problem.' },
      { type: 'h2', text: 'Close-range weapons' },
      { type: 'p', text: 'Shotguns and other close-range options can be useful when you expect a fight around doors, corners, or narrow rooms. They reward good positioning and quick decisions. Their reach is limited, so do not chase a target across open ground just because the weapon is ready. Move with cover, let your crew know when you are pushing, and keep a second option for a target that backs away.' },
      { type: 'p', text: 'Compact automatic weapons can give you more flexibility while you move between rooms. Pay attention to recoil, ammunition use, and how long you can fire before you need to reload. Short bursts can be easier to control than holding the trigger until the magazine is empty.' },
      { type: 'h2', text: 'Mid-range weapons' },
      { type: 'p', text: 'Rifles and similar general-purpose weapons often fit the widest range of encounters. They can support a crew moving through mixed terrain, but they still have limits. Learn how the weapon behaves while aiming, firing from the hip, and moving. If the sight picture or recoil makes you lose track of the target, slow down and practice with one weapon before changing attachments.' },
      { type: 'ul', items: ['Use cover before starting a longer exchange.', 'Leave enough ammunition for a second target or a retreat.', 'Reload behind cover rather than after stepping into a lane.', 'Pair the weapon with something that handles a different distance.'] },
      { type: 'h2', text: 'Long-range weapons' },
      { type: 'p', text: 'Precision weapons can punish a target that stays exposed, but they work best when your crew can share information and hold a safe position. A missed shot can reveal where you are. A close push can make a slow follow-up difficult. Keep an escape route in mind and avoid staying in the same window after you fire.' },
      { type: 'p', text: 'Use long-range fire to create an opening, protect a crossing, or discourage a team from taking a route. Do not assume every distant target is worth chasing. If the target is moving away from your objective, save ammunition and keep the crew on plan.' },
      { type: 'h2', text: 'Choose a weapon pair with purpose' },
      { type: 'p', text: 'A practical pair covers two jobs. You might choose a steady mid-range weapon with a fast close-range backup, or a precision option with a compact weapon for rooms. Check that both use of your carried ammunition is manageable and that you have a plan for reloading each one. If both weapons need the same distance and the same kind of opening, one slot may be doing little for you.' },
      { type: 'p', text: 'Build the pair around your crew as well as your own Shell. If a teammate already covers long sightlines, you may be more useful carrying a close-range option and equipment for the objective. If the crew plans to cross open ground, someone should be able to challenge a distant angle while the others move.' },
      { type: 'h2', text: 'Attachments and ammunition' },
      { type: 'p', text: 'Attachments should solve a problem you have noticed. If recoil makes your shots drift, try a control-focused change. If you lose targets while aiming, look at the sight and handling. If the weapon feels slow between targets, test a handling change. Keep the rest of the setup steady so you can tell whether the change helped.' },
      { type: 'p', text: 'Ammunition is part of the weapon plan. Check what you are carrying before you leave a safe area, and avoid spending rare ammunition on a fight that does not help your objective. After a firefight, take a moment to check your magazines and resources before moving toward another point of interest.' },
      { type: 'h2', text: 'Practice with a repeatable test' },
      { type: 'p', text: 'Choose one weapon, one distance, and one movement pattern. Fire a small group of shots, note what happens, then change only one setting or attachment. Repeat the same test. This helps you separate a weapon problem from a positioning problem. In a live run, review whether you picked the right range and whether you had cover before you fired. Accuracy improves faster when each attempt gives you a clear answer.' },
    ],
    faqs: [
      { q: 'Should both weapons cover the same range?', a: 'Usually a pair is more flexible when each weapon has a different job, such as a steady option for distance and a fast backup for close rooms.' },
      { q: 'Should I copy a weapon build from a clip?', a: 'Use it as a starting point only. Test the weapon with your own movement, route, and ammunition before carrying it on a valuable run.' },
    ],
  },
  'fragpunk-patch-day-checklist': {
    title: 'FragPunk Inventory Guide: Gear and Items',
    description:
      'A practical guide to planning a FragPunk loadout, carrying useful gear, and protecting items you want to bring back.',
    readTime: '7 min read',
    body: [
      { type: 'p', text: 'Your inventory is a plan for the run ahead. Each item takes space and has a cost if you fail to extract, so take gear that supports the route and objective you chose. A packed inventory is not automatically a prepared one. Before deployment, make sure you can explain what each item is for and what you will leave behind if you find something more useful.' },
      { type: 'h2', text: 'Know what you are risking' },
      { type: 'p', text: 'Separate items you can afford to lose from gear you are trying to protect. If you are learning a new route or Shell, bring a simpler loadout and focus on surviving the trip. Save expensive or hard-to-replace items for a run with a clear goal and a crew that knows the plan. This makes a failed run easier to learn from and keeps one mistake from emptying your options.' },
      { type: 'p', text: 'Check current in-game item descriptions before you build around a piece of gear. Effects, values, and availability can change. If you are unsure whether an item is useful, take it into a low-stakes run and learn what it does rather than trusting an old list.' },
      { type: 'h2', text: 'Cover basic needs first' },
      { type: 'p', text: 'Make room for the items that help you stay active: ammunition for the weapons you carry, healing, and protection that fits your plan. Do not bring extra ammunition for a weapon you do not expect to use. Do not fill every slot with supplies and leave no space to collect the objective items you came for.' },
      { type: 'ul', items: ['Check that your ammunition matches both weapons.', 'Carry enough healing for a mistake, not a promise that you can take every fight.', 'Keep a free slot or a clear rule for replacing low-value finds.', 'Make sure your equipment can be used quickly when a fight starts.'] },
      { type: 'h2', text: 'Use gear that supports your route' },
      { type: 'p', text: 'A route through tight buildings asks different things from your inventory than a long crossing between points of interest. For an indoor route, plan for close encounters and quick recovery. For a longer route, think about ammunition, healing, and whether your crew can cross exposed ground together. A tool that helps with one part of the route may not be worth carrying if it leaves you short in another.' },
      { type: 'p', text: 'Coordinate before you leave. If everyone carries the same utility, the crew may lack another important tool. Agree who brings what, who can help with a revive, and what gear is being saved for the extraction. You do not need a complicated spreadsheet; a short check prevents duplicated supplies and missing basics.' },
      { type: 'h2', text: 'Decide what to loot' },
      { type: 'p', text: 'Look at an item’s purpose, value, and space cost before picking it up. A useful contract or upgrade item may matter more than a bulky piece with a higher sale value. If your bag is nearly full, compare new finds with what you already have instead of collecting everything and sorting it in a dangerous place.' },
      { type: 'p', text: 'Use item tracking and point-of-interest information when available. Learn which areas are worth visiting for the materials you need, then avoid wandering through several hot zones for one small chance at a reward. A focused route gives you more time to listen, check corners, and leave before the map becomes crowded.' },
      { type: 'h2', text: 'Keep a simple inventory routine' },
      { type: 'p', text: 'Before a run, check your weapons, ammunition, healing, protection, equipment, and objective. During the run, make room for a valuable find and keep track of what your crew still needs. After extraction, review what you brought back and what you spent. After a failed run, check whether the problem was too much gear, too little preparation, or staying in the area after the goal was complete.' },
      { type: 'h2', text: 'Build the next loadout from what happened' },
      { type: 'p', text: 'Do not rebuild everything after one unlucky fight. Keep the parts that worked and change one thing connected to the problem. If you ran dry, adjust ammunition or weapon choice. If you could not recover after damage, review healing and how you entered the fight. If the bag filled too early, decide which items are lower priority. Small changes make your next run easier to understand.' },
    ],
    faqs: [
      { q: 'Should I take my best gear every run?', a: 'No. Match the value of your loadout to the goal and risk of the run. Practice routes with gear you can replace.' },
      { q: 'What should I do when my inventory is full?', a: 'Compare each item’s use and value with your objective, then replace the least useful item before moving on.' },
    ],
  },
  'are-fragpunk-cheats-safe': {
    title: 'FragPunk Map Guide: Loot and Extraction',
    description:
      'Plan a route through FragPunk points of interest, choose loot with a purpose, and leave enough time to extract.',
    readTime: '6 min read',
    body: [
      { type: 'p', text: 'A good route gives your crew a reason to move and a way to leave. Before deployment, decide whether the run is for a contract, materials, or a fight. Check the map for useful points of interest, then choose a route that does not force you to cross every busy area. Keep a second path in mind in case another crew reaches the same location first.' },
      { type: 'h2', text: 'Read the map before you move' },
      { type: 'p', text: 'Use the map to identify the next useful location, not to plan every step of the run. Look for the objective, nearby points of interest, and routes that offer cover between them. Mark a meeting point if your crew gets separated. When the situation changes, update the plan instead of trying to follow the original line through a fight.' },
      { type: 'p', text: 'Sound helps fill in what the map cannot show. Gunfire, footsteps, and enemy activity can tell you that a route has become risky. Pause before entering a building if you hear a fight nearby. Your crew can wait, move around it, or approach only if the objective is worth the risk.' },
      { type: 'h2', text: 'Choose points of interest for a reason' },
      { type: 'p', text: 'A point of interest is useful when it matches your current goal. Check available information about what may be found there, then compare the likely reward with the distance and danger involved. If you need a material for an upgrade, visit a place that can provide it instead of making a vague sweep across the map.' },
      { type: 'ul', items: ['Name the item or objective you are looking for.', 'Set a time or danger limit for searching the area.', 'Leave when the goal is complete or the route becomes unsafe.', 'Tell your crew when you change direction.'] },
      { type: 'h2', text: 'Loot without losing track of the crew' },
      { type: 'p', text: 'Search quickly and keep one person watching the approach. Check item descriptions and take what supports your objective or loadout. A valuable find can still be a poor choice if collecting it leaves the crew exposed or over capacity. Sort your gear in a safer place, and avoid standing still in a doorway while you compare items.' },
      { type: 'p', text: 'If an area is busy, collect the important item and move. You can return later if the route is clear. Every extra container takes time, and time can bring more players into the area. A short, deliberate search often leaves the crew in better shape than trying to clear every room.' },
      { type: 'h2', text: 'Plan extraction early' },
      { type: 'p', text: 'Do not wait until your bag is full or your crew is hurt to think about extraction. Decide what you need from the run, then leave once you have it or the risk starts to outweigh the reward. Keep enough time to reach an extraction point, check the approach, and respond if another crew is already there.' },
      { type: 'p', text: 'On the way out, stay together and avoid announcing your route with unnecessary fights. One player can watch the rear while another checks the next crossing. If the extraction area is occupied, choose whether to wait under cover, reposition, or use another available route. Do not bunch up in the open while making the decision.' },
      { type: 'h2', text: 'Review the route after the run' },
      { type: 'p', text: 'After extraction, note which points of interest paid off, where the crew lost time, and what warning you missed. After a failed run, focus on one change: an earlier exit, a different route, or less time spent looting. The map becomes easier to read when each run teaches you something specific.' },
    ],
    faqs: [
      { q: 'How many points of interest should I visit?', a: 'Choose the smallest number that supports your goal and leaves time to extract. More stops add exposure and travel time.' },
      { q: 'When should I leave a loot area?', a: 'Leave when you have the item you came for, the area becomes active, or your crew no longer has a safe route out.' },
    ],
  },
};

export const REPLACEMENT_GUIDE_SLUGS = new Set(Object.keys(replacementGuides));

export function replacementGuideFor(post: BlogPostFull): BlogPostFull | null {
  const guide = replacementGuides[post.slug];
  if (!guide) return null;

  return {
    ...post,
    title: guide.title,
    seoTitle: guide.title,
    desc: guide.description,
    image: resolveBlogGuideCover(post.slug, post.image),
    imageAlt: `FragPunk gameplay image for ${guide.title}`,
    readTime: guide.readTime,
    body: guide.body,
    faqs: guide.faqs,
  };
}
