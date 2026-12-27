import type { ForumPost } from './forum';

type ForumCopy = Partial<Pick<ForumPost, 'title' | 'excerpt' | 'body' | 'sourceTitle'>> & {
  replies: string[];
};

/** Short, plain-language versions of the forum threads. */
export const forumCopy: Record<string, ForumCopy> = {
  'admin-official': {
    title: 'Do practice settings work in live raids?',
    excerpt: 'Check which settings carry over from practice to online play.',
    body: [
      'Some display and control settings work in live raids. Practice-only options may not. Check the mode menu before you rely on a practice setting.',
      'Try your HUD and controls in a low-risk run first. Online play and connection delays can feel different.',
    ],
    replies: [
      'I use the same camera in practice and live raids, so the map feels familiar.',
      'Checking the mode menu helped me find the right profile.',
    ],
  },
  'practice-console': {
    title: 'How should I set up my controls?',
    excerpt: 'Choose a camera and controls you can use comfortably before changing aim settings.',
    body: [
      'Start in the practice range and check that every button works. Use a camera setting that helps you judge distance and corners.',
      'Change one control at a time and save your setup. Repeat the same short drill to see whether the change helped.',
    ],
    replies: [
      'Saving a profile made it easy to compare the same drill later.',
      'Changing one button at a time helped me keep track.',
    ],
  },
  'aim-drill-safe': {
    title: 'How can I practice aim safely?',
    excerpt: 'Start with one weapon in the range, then add movement.',
    body: [
      'Choose one weapon and take several shots from the same spot. Notice whether you move your aim too early or too late.',
      'Add movement or a moving target after the basic shots feel familiar.',
    ],
    replies: [
      'I stayed in one corner of the range until the timing felt natural.',
      'Starting with easy shots made it easier to understand the harder ones.',
    ],
  },
  'after-patch': {
    title: 'Marathon updated. What should I check?',
    excerpt: 'Finish the update, check your settings, and confirm current support.',
    body: [
      'Let the update finish, then launch the game normally. Check your graphics and controls.',
      'Read the current compatibility notes and try a short raid. If you see an error, copy the full message for support.',
    ],
    replies: [
      'My weapon felt different after the update, so I tried it in the range first.',
      'I check the status page and controls before my first live raid.',
    ],
  },
  'aim-modules': {
    title: 'Which plan includes soft aim?',
    excerpt: 'Check the current product page to compare aim and ESP features.',
    body: [
      'The comparison table lists ESP, aim, and utility features for each plan. Use the current page because older posts may be out of date.',
      'If aim timing is your main problem, practice with one weapon first. Then check whether the listed tools match what you need.',
    ],
    sourceTitle: 'Marathon features: ESP, aim, and settings',
    replies: ['The feature table helped me see which options I would use.'],
  },
  'aim-drill-host': {
    title: 'How can our squad practice a route?',
    excerpt: 'Repeat one route and use clear callouts before changing the plan.',
    body: [
      'Choose a route or extraction point and run it together. Decide who watches the flank, who searches for loot, and who keeps an eye on the timer.',
      'After each run, talk about which angle caused trouble. Short practice runs are easier to learn from than changing the whole plan after one loss.',
    ],
    replies: [
      'Calling out the first flank made our team comms clearer.',
      'We tried the same route a few times before adding another one.',
    ],
  },
  'esp-include': {
    title: 'What helps me notice nearby threats?',
    excerpt: 'A clear camera and simple HUD can make nearby movement easier to read.',
    body: [
      'Keep your aim point, the nearest threat, and a route out easy to see. Try a camera change in the range before taking it into a run.',
      'Watch where your teammates are before you move into a fight. A nearby enemy and an open extraction need different decisions.',
    ],
    sourceTitle: 'Marathon player tracking and map awareness',
    replies: [
      'A slightly wider view helped me notice another angle.',
      'Turning off extra HUD details helped me spot the flank.',
    ],
  },
  'esp-setup': {
    title: 'What is a simple first ESP setup?',
    excerpt: 'Start with a clear view and add only the markers you need.',
    body: [
      'Show nearby players and useful loot first. Turn off extra markers until the screen is easy to read.',
      'Try a few runs while watching one overlay at a time. Change settings after you know what information is missing.',
    ],
    sourceTitle: 'Marathon player tracking and map awareness',
    replies: [
      'Keeping one profile for a week helped me learn the map.',
      'I turned off one layer and realized I already had enough information.',
    ],
  },
  'fov-settings': {
    title: 'What field of view should I use?',
    excerpt: 'Balance how much of the map you see with how large targets look.',
    body: [
      'There is no best setting for everyone. Start with a value you know and make small changes.',
      'Test the same corner from both sides. If distance feels harder to judge, return to your last setting.',
    ],
    sourceTitle: 'Marathon field of view: detail and awareness',
    replies: [
      'A small increase helped me see the doorway without changing controls.',
      'I kept my old profile so I could compare after a few raids.',
    ],
  },
  'aim-smooth': {
    title: 'How can I make soft aim feel steady?',
    excerpt: 'Use one weapon and change one aim setting at a time.',
    body: [
      'Use the same weapon in the range. Watch how your aim moves during each short burst.',
      'If your aim feels inconsistent, check your frame rate and mouse or controller first. Avoid changing several sliders at once.',
    ],
    sourceTitle: 'Marathon soft aim: practice and settings',
    replies: [
      'Watching one part of the aim movement helped more than swapping weapons.',
      'My mouse cable was loose. I fixed that before tuning more settings.',
    ],
  },
  'shot-timing-drill': {
    title: 'What is a basic aim drill?',
    excerpt: 'Use one weapon and the same spots until you can compare each try.',
    body: [
      'Take a few shots from one angle, then repeat from another. Notice whether your aim was early or late.',
      'Add movement or pressure after the still targets feel predictable.',
    ],
    replies: [
      'I use the same two spots each time so I can compare.',
      'Starting with contested fights made it harder to see my timing problem.',
    ],
  },
  'skin-info': {
    title: 'What does a skin preview do?',
    excerpt: 'A local preview changes what you see. It does not add an item to your account.',
    body: [
      'A preview changes how an item looks on your screen. It does not add that item to your Marathon inventory.',
      'Check the product page for supported items. For items you own, check the official store or your account inventory.',
    ],
    replies: [
      'Checking my inventory helped me understand what the preview changed.',
      'I tried the preview in a run, not only in the menu.',
    ],
  },
  'eac-init': {
    title: 'The game will not launch. What should I try?',
    excerpt: 'Write down the full error and try starting the game without extra tools.',
    body: [
      'Close the game and launcher, then write down the full error message. Check for updates and verify the game files in Steam.',
      'Restart the PC and launch the game without extra software. If it still fails, send the error and your PC details to support.',
    ],
    replies: [
      'Verifying the game files fixed it. I did not change my security settings.',
      'The full error message helped support find the right next step.',
    ],
  },
  'ext-loader': {
    title: 'What should I check before installing a loader?',
    excerpt: 'Review the supported Windows version, game build, and delivery steps.',
    body: [
      'Read the product page for its features, Windows requirements, and supported game version. Third-party tools can still lead to account penalties.',
      'Use the official download link and keep your order number. Do not use download links sent in random messages.',
    ],
    replies: [
      'The compatibility note was more useful than an old setup video.',
      'I saved my order number in case I needed support.',
    ],
  },
  'stream-check': {
    title: 'How should I test my stream layout?',
    excerpt: 'Record a private clip and watch it before going live.',
    body: [
      'Use the same OBS scene, resolution, and overlays you plan to stream with. Record a short raid and watch the saved video.',
      'Check that the HUD and game stay readable. Test again if you change your monitor or capture settings.',
    ],
    replies: [
      'The saved video showed that part of my HUD was cut off.',
      'Testing my actual OBS scene made the difference.',
    ],
  },
  'hwid-check': {
    title: 'Is this an account or device restriction?',
    excerpt: 'Read the notice before choosing an appeal or recovery step.',
    body: [
      'An account restriction and a device restriction are different. Read the platform notice carefully before deciding what happened.',
      'Use the official appeal process if you think the action was a mistake. Keep screenshots and never share your password.',
    ],
    replies: [
      'The wording in the email mattered more than my first guess.',
      'Sorting my screenshots first made the support request easier.',
    ],
  },
  'pre-install': {
    title: 'What should I check before installing?',
    excerpt: 'Check your goal, PC requirements, current status, and download source.',
    body: [
      'Choose the features you plan to use. Check your Windows version, game update, and the current product status.',
      'Follow the setup steps in order and save your order number. If the game will not launch, record the full error before changing settings.',
    ],
    replies: [
      'I saved a copy of my controls before trying a new profile.',
      'The status page and requirements answered most of my questions.',
    ],
  },
};
