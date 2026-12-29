import type { ForumPost } from './forum';

type ForumCopy = Partial<Pick<ForumPost, 'title' | 'excerpt' | 'body' | 'sourceTitle'>> & {
  replies: string[];
};

/** Short, plain-language versions of the forum threads. */
export const forumCopy: Record<string, ForumCopy> = {
  'admin-official': {
    title: 'Do practice settings work in live raids?',
    excerpt: 'Do your practice settings carry over when you play online?',
    body: [
      'Some display and control settings carry over, but practice-only options may not. I would check the mode menu before counting on them.',
      'Give your HUD and controls a quick try in a low-pressure run first. Online play can feel different, especially with connection delay.',
    ],
    replies: [
      'I use the same camera setting in practice and live games. Makes the map feel familiar.',
      'I found the right profile in the mode menu. Easy to miss otherwise.',
    ],
  },
  'practice-console': {
    title: 'How should I set up my controls?',
    excerpt: 'Get comfortable with your camera and controls before adjusting aim.',
    body: [
      'I would start in the practice range and make sure every button does what you expect. Pick a camera setting that makes corners and distance easy to judge.',
      'Change one control, save it, then repeat the same short drill. It is much easier to tell what helped that way.',
    ],
    replies: [
      'Saving a profile let me come back and compare the same drill later.',
      'One button at a time. Otherwise I forget what I changed.',
    ],
  },
  'aim-drill-safe': {
    title: 'How can I practice aim safely?',
    excerpt: 'One weapon, a few steady shots, then add movement.',
    body: [
      'Pick one weapon and shoot from the same spot a few times. Pay attention to whether you move your aim too soon or wait too long.',
      'Once those shots feel familiar, try moving or tracking a moving target.',
    ],
    replies: [
      'I stuck to one corner of the range until the timing started to feel natural.',
      'Easy shots first helped me figure out what was going wrong on the harder ones.',
    ],
  },
  'after-patch': {
    title: 'FragPunk updated. What should I check?',
    excerpt: 'Let the update finish, then check settings and current compatibility.',
    body: [
      'I let the update finish and launch the game on its own first. Then I check my graphics and controls.',
      'After that, read the current compatibility notes and try a short run. If an error comes up, copy the whole message for support.',
    ],
    replies: [
      'My weapon felt different after the update, so I tested it in the range before playing.',
      'I check status and controls before heading into a live game now.',
    ],
  },
  'aim-modules': {
    title: 'Which plan includes soft aim?',
    excerpt: 'The current product page has the up-to-date feature list.',
    body: [
      'The comparison table shows which plans include ESP, aim, and utility features. I would use that over an older post since things can change.',
      'If timing is what you are working on, try one weapon first. Then compare the listed features with what you actually need.',
    ],
    sourceTitle: 'FragPunk features: ESP, aim, and settings',
    replies: ['The table made it clear which options I would actually use.'],
  },
  'aim-drill-host': {
    title: 'How can our squad practice a route?',
    excerpt: 'Run the same route a few times and keep the callouts simple.',
    body: [
      'Pick a route or extraction point and run it as a group. Decide who is watching the flank, who is looking for loot, and who is keeping track of time.',
      'After each run, talk about the angle that gave you trouble. A short repeat is easier to learn from than changing the whole plan after one loss.',
    ],
    replies: [
      'We started calling out the first flank. Comms got clearer right away.',
      'We ran the same route a few times before trying another. That helped.',
    ],
  },
  'esp-include': {
    title: 'What helps me notice nearby threats?',
    excerpt: 'A clean HUD makes it easier to notice what is happening nearby.',
    body: [
      'I try to keep my aim point, the nearest threat, and an exit route in view. Test camera changes in the range before using them in a run.',
      'Check where your teammates are before pushing into a fight. An enemy nearby and an open extraction call for different choices.',
    ],
    sourceTitle: 'FragPunk player tracking and map awareness',
    replies: [
      'A little more view helped me catch someone coming from the side.',
      'I switched off some HUD details and noticed the flank more easily.',
    ],
  },
  'esp-setup': {
    title: 'What is a simple first ESP setup?',
    excerpt: 'Keep the first setup simple, then add markers if you miss them.',
    body: [
      'I would start with nearby players and useful loot, then hide anything that makes the screen hard to read.',
      'Try a few runs with one overlay at a time. Once you know what you are missing, adjust from there.',
    ],
    sourceTitle: 'FragPunk player tracking and map awareness',
    replies: [
      'I stuck with one profile for a week. Got to know the map better that way.',
      'Turned one layer off and realized I already had plenty on screen.',
    ],
  },
  'fov-settings': {
    title: 'What field of view should I use?',
    excerpt: 'A wider view shows more, but can make targets look smaller.',
    body: [
      'There is not one setting that suits everyone. Start where you are comfortable and make small changes from there.',
      'Try the same corner from both sides. If judging distance gets harder, switch back to the last setting.',
    ],
    sourceTitle: 'FragPunk field of view: detail and awareness',
    replies: [
      'A small increase let me see the doorway without touching my controls.',
      'I saved my old profile and compared them after a few runs.',
    ],
  },
  'aim-smooth': {
    title: 'How can I make soft aim feel steady?',
    excerpt: 'Try one weapon and move one setting at a time.',
    body: [
      'Use the same weapon in the range and watch what your aim does during a short burst.',
      'If it feels inconsistent, check your frame rate and mouse or controller first. Changing a bunch of sliders at once makes it hard to find the cause.',
    ],
    sourceTitle: 'FragPunk soft aim: practice and settings',
    replies: [
      'Watching one part of the movement helped more than switching weapons over and over.',
      'Turns out my mouse cable was loose. Fixed that before changing any more settings.',
    ],
  },
  'shot-timing-drill': {
    title: 'What is a basic aim drill?',
    excerpt: 'Repeat the same shots so you can tell what changed.',
    body: [
      'Take a few shots from one angle, then do it again from another. Notice if your aim is early or late.',
      'Once the still targets feel familiar, add movement or a little pressure.',
    ],
    replies: [
      'I use the same two spots every time. Easier to compare that way.',
      'I started with fights that were too hectic and could not tell what was wrong with my timing.',
    ],
  },
  'skin-info': {
    title: 'What does a skin preview do?',
    excerpt: 'The preview is only on your screen. It does not add the item to your account.',
    body: [
      'It changes how the item looks on your screen. It does not put that item in your FragPunk inventory.',
      'Check the product page for the supported list. Items you own should still show in your account inventory or the official store.',
    ],
    replies: [
      'Looking at my inventory made it clear what the preview had changed.',
      'I checked it in a run too, not just in the menu.',
    ],
  },
  'eac-init': {
    title: 'The game will not launch. What should I try?',
    excerpt: 'Note the full error, then try launching the game by itself.',
    body: [
      'Close the game and launcher and copy the whole error message. Check for updates, then verify the game files in Steam.',
      'Restart and try launching without other software running. If it still fails, send support the error and your PC details.',
    ],
    replies: [
      'Verifying the files fixed it for me. Glad I did not start changing security settings.',
      'Sending the full message gave support enough to suggest a next step.',
    ],
  },
  'ext-loader': {
    title: 'What should I check before installing a loader?',
    excerpt: 'Check Windows support, the game version, and where the download comes from.',
    body: [
      'Read the product page for features, Windows requirements, and supported game version. Third-party tools can still put your account at risk.',
      'Use the official download link and save your order number. I would not trust a random link in a message.',
    ],
    replies: [
      'The compatibility note helped more than an old setup video.',
      'I saved my order number so I would have it if I needed help.',
    ],
  },
  'stream-check': {
    title: 'How should I test my stream layout?',
    excerpt: 'Make a private recording and check it before you stream.',
    body: [
      'Use the OBS scene, resolution, and overlays you plan to use live. Record a short run and watch the file afterward.',
      'Make sure the HUD and game are still readable. Test again if you change your monitor or capture settings.',
    ],
    replies: [
      'My saved video caught the edge of the HUD getting cut off.',
      'Testing the actual OBS scene was what I was missing.',
    ],
  },
  'hwid-check': {
    title: 'Is this an account or device restriction?',
    excerpt: 'Check what the notice says before deciding what to do next.',
    body: [
      'A restriction on an account is different from one on a device. Read the platform notice closely before guessing which it is.',
      'If you think it is a mistake, use the official appeal process. Save screenshots and do not share your password.',
    ],
    replies: [
      'The email wording cleared up what I had guessed wrong at first.',
      'I sorted the screenshots before contacting support. Made the request easier.',
    ],
  },
  'pre-install': {
    title: 'What should I check before installing?',
    excerpt: 'A quick check of your goal, PC, status, and download link can save time.',
    body: [
      'Decide which features you want first. Then check your Windows version, game update, and current product status.',
      'Follow the setup steps in order and keep your order number handy. If the game will not launch, note the full error before changing anything.',
    ],
    replies: [
      'I saved my controls before trying a new profile. Glad I did.',
      'The status page and requirements covered most of what I wanted to know.',
    ],
  },
};
