export interface ReferenceBook {
  title: string;
  author: string;
  discipline: 'Yoga' | 'Calisthenics' | 'Breathing';
  bestFor: string;
  whyItMadeTheCut: string;
  howToUseIt: string;
  level: string;
}

export interface YouTubeResource {
  name: string;
  creator: string;
  discipline: 'Yoga' | 'Calisthenics' | 'Breathing';
  playlistFocus: string;
  whyWatch: string;
  searchUrl: string;
  channelUrl: string;
  zeroGearTag: string;
}

export const REFERENCE_BOOKS: ReferenceBook[] = [
  {
    title: 'Overcoming Gravity (2nd Ed.)',
    author: 'Steven Low',
    discipline: 'Calisthenics',
    bestFor: 'Programming, progression charts & injury prevention',
    whyItMadeTheCut: 'The single most comprehensive, evidence-based manual on bodyweight strength progression, tendon adaptation, and overcoming plateaus.',
    howToUseIt: 'Don’t read cover-to-cover at once. Use the progression charts as a reference map and read the short beginner routine chapter first.',
    level: 'Beginner → Advanced',
  },
  {
    title: 'You Are Your Own Gym',
    author: 'Mark Lauren',
    discipline: 'Calisthenics',
    bestFor: 'Pure zero-equipment home workouts',
    whyItMadeTheCut: 'Built explicitly for doing strong, fast workouts with no gym, no gear, and tiny room space. Extremely practical with clear photos.',
    howToUseIt: 'Start with the Novice 10-week table if you want zero guesswork on sets and rest timing.',
    level: 'Beginner → Intermediate',
  },
  {
    title: 'Convict Conditioning',
    author: 'Paul Wade',
    discipline: 'Calisthenics',
    bestFor: 'Simple 10-step progressions for "The Big Six"',
    whyItMadeTheCut: 'Breaks push-ups, squats, leg raises, bridges, and handstand push-ups into crystal-clear steps with strict rep standards before leveling up.',
    howToUseIt: 'Skip the dramatic prison persona prose and use the progression ladder criteria — though modern science favors slightly lower rep thresholds than 100s.',
    level: 'All Levels',
  },
  {
    title: 'Science of Yoga',
    author: 'Ann Swanson',
    discipline: 'Yoga',
    bestFor: 'Modern visual anatomy & physiological Q&A',
    whyItMadeTheCut: 'Gorgeous color-coded anatomical overlays explain *exactly* which muscles stretch vs. contract and how poses affect the nervous system.',
    howToUseIt: 'Open straight to any pose you feel stuck or sore in — each 2-page spread fixes common alignment mistakes fast.',
    level: 'Beginner → Intermediate',
  },
  {
    title: 'Yoga Anatomy',
    author: 'Leslie Kaminoff & Amy Matthews',
    discipline: 'Yoga',
    bestFor: 'Joint mechanics & breath inside every asana',
    whyItMadeTheCut: 'The gold-standard teacher training text. Shifts your focus from how a pose looks in a photo to how your skeleton and breath actually move.',
    howToUseIt: 'Read Chapter 1 (Dynamics of Breathing) and look up joint notes for Downward Dog, Warrior II, and Bridge.',
    level: 'Foundational → Deep Dive',
  },
  {
    title: 'Light on Yoga',
    author: 'B.K.S. Iyengar',
    discipline: 'Yoga',
    bestFor: 'Definitive encyclopedia of poses & sequencing',
    whyItMadeTheCut: 'Over 600 reference photos and unmatched structural discipline. The historical benchmark for pose alignment and progressions.',
    howToUseIt: 'Use it as a visual lookup encyclopedia — pair with modern anatomy cues so you adapt poses kindly to your body.',
    level: 'All Levels Reference',
  },
  {
    title: 'Breath: The New Science of a Lost Art',
    author: 'James Nestor',
    discipline: 'Breathing',
    bestFor: 'Why nasal breathing & slow cadence change health',
    whyItMadeTheCut: 'Fast-paced, engaging science journalism linking ancient Pranayama with modern pulmonology, CO₂ tolerance, and sleep quality.',
    howToUseIt: 'Read it once to internalize *why* closing your mouth and slowing exhales to ~5.5s beats complicated hacks.',
    level: 'Beginner Friendly',
  },
  {
    title: 'The Oxygen Advantage',
    author: 'Patrick McKeown',
    discipline: 'Breathing',
    bestFor: 'BOLT score, athletic endurance & nasal training',
    whyItMadeTheCut: 'Zero mysticism — pure practical protocols based on Buteyko science to stop over-breathing and improve CO₂ tolerance.',
    howToUseIt: 'Run the BOLT score baseline once a week (use our timer on the Breathing page) and practice light nasal cadence walks.',
    level: 'Practical / Athletic',
  },
  {
    title: 'Light on Pranayama',
    author: 'B.K.S. Iyengar',
    discipline: 'Breathing',
    bestFor: 'Traditional yogic breath discipline & ratios',
    whyItMadeTheCut: 'Methodical, careful classical guide covering posture prep, Nadi Shodhana, Bhramari, Kapalabhati, and clear safety rules.',
    howToUseIt: 'Follow the beginner chapters strictly without rushing into long breath retentions (kumbhaka).',
    level: 'Beginner → Serious Practice',
  },
  {
    title: 'The Healing Power of the Breath',
    author: 'Richard P. Brown & Patricia L. Gerbarg',
    discipline: 'Breathing',
    bestFor: 'Clinical stress & anxiety regulation',
    whyItMadeTheCut: 'Written by physicians — focuses on simple, reliable tools like Coherent Breathing (5 breaths/min) for nervous system balance.',
    howToUseIt: 'Pair with our 5.5s/5.5s Coherent Resonance pacer for 5–10 minutes daily.',
    level: 'All Levels',
  },
];

export const YOUTUBE_RESOURCES: YouTubeResource[] = [
  {
    name: 'Yoga For Beginners & Foundations',
    creator: 'Yoga With Adriene',
    discipline: 'Yoga',
    playlistFocus: 'Foundations of Yoga · 30 Days of Yoga (Home / Center)',
    whyWatch: 'Clear, unpretentious home-friendly alignment cues with an inclusive pace that never rushes beginners.',
    channelUrl: 'https://www.youtube.com/@yogawithadriene',
    searchUrl: 'https://www.youtube.com/results?search_query=Yoga+With+Adriene+Foundations+of+Yoga+playlist',
    zeroGearTag: 'Mat / Towel only',
  },
  {
    name: 'Beginner Slow Flow & Anatomy',
    creator: 'Breathe and Flow',
    discipline: 'Yoga',
    playlistFocus: 'Beginner Yoga Series & Joint-Focused Mobility',
    whyWatch: 'Strong emphasis on structural alignment, active strength inside flexibility, and calm teaching tone.',
    channelUrl: 'https://www.youtube.com/@BreatheandFlow',
    searchUrl: 'https://www.youtube.com/results?search_query=Breathe+and+Flow+beginner+yoga+series',
    zeroGearTag: 'No props required',
  },
  {
    name: 'Hybrid Calisthenics Routine',
    creator: 'Hybrid Calisthenics (Hampton)',
    discipline: 'Calisthenics',
    playlistFocus: 'Beginner Home Workout Series (Push-ups, Squats, Core, Bridges)',
    whyWatch: 'Probably the kindest, clearest progression teacher on the internet. Shows exact easy variations so literally anyone can start today.',
    channelUrl: 'https://www.youtube.com/@HybridCalisthenics',
    searchUrl: 'https://www.youtube.com/results?search_query=Hybrid+Calisthenics+beginner+home+workout+routine',
    zeroGearTag: 'Wall & Floor regressions',
  },
  {
    name: 'Foolproof Minimalist Bodyweight',
    creator: 'K Boges',
    discipline: 'Calisthenics',
    playlistFocus: 'Minimalist Training Templates & Daily Calisthenics',
    whyWatch: 'Cuts through fitness overthinking and analysis paralysis. Focuses on simple repeatable daily habits and clean form.',
    channelUrl: 'https://www.youtube.com/@Kboges',
    searchUrl: 'https://www.youtube.com/results?search_query=K+Boges+foolproof+calisthenics+template',
    zeroGearTag: 'Simple high-frequency',
  },
  {
    name: 'Science-Based Form Tutorials',
    creator: 'Calisthenicmovement (Calimove)',
    discipline: 'Calisthenics',
    playlistFocus: 'Beginner Calisthenics Form & Common Mistakes',
    whyWatch: 'Ultra-clean visual demonstrations showing exact joint angles, scapular control, and side-by-side right vs. wrong form.',
    channelUrl: 'https://www.youtube.com/@calimove',
    searchUrl: 'https://www.youtube.com/results?search_query=Calisthenicmovement+beginner+no+equipment+workout',
    zeroGearTag: 'Zero-gear guides',
  },
  {
    name: 'Follow-Along Home Calisthenics',
    creator: 'Tom Peto Training',
    discipline: 'Calisthenics',
    playlistFocus: '20-Min & 30-Min Zero-Equipment Beginner Sessions',
    whyWatch: 'Well-paced real-time follow-along timers blending strength and mobility cleanly inside small living rooms.',
    channelUrl: 'https://www.youtube.com/@TomPetoTraining',
    searchUrl: 'https://www.youtube.com/results?search_query=Tom+Peto+Training+beginner+calisthenics+no+equipment',
    zeroGearTag: '100% Zero gear',
  },
  {
    name: 'Beginner Pranayama & Safety',
    creator: 'Satvic Yoga',
    discipline: 'Breathing',
    playlistFocus: 'Pranayama for Beginners · Anulom Vilom · Kapalabhati Basics',
    whyWatch: 'Super clean visual explanations of classic yogic breathing techniques with practical safety tips and modern pacing.',
    channelUrl: 'https://www.youtube.com/@SatvicYoga',
    searchUrl: 'https://www.youtube.com/results?search_query=Satvic+Yoga+pranayama+for+beginners',
    zeroGearTag: 'Seated anywhere',
  },
  {
    name: '20-Min Daily Pranayama Practice',
    creator: 'Siddhi Yoga',
    discipline: 'Breathing',
    playlistFocus: 'Preparation for Pranayama & Guided Ratios',
    whyWatch: 'Authentic, methodical instruction from traditional teachers covering exact inhale-to-exhale counts step by step.',
    channelUrl: 'https://www.youtube.com/@SiddhiYoga',
    searchUrl: 'https://www.youtube.com/results?search_query=Siddhi+Yoga+20+min+daily+pranayama+beginners',
    zeroGearTag: 'Guided audio/video',
  },
  {
    name: 'Physiological Sigh & Stress Science',
    creator: 'Huberman Lab',
    discipline: 'Breathing',
    playlistFocus: 'Cyclic Sighing & Autonomic Nervous System Tools',
    whyWatch: 'Sharp, neuroscience-backed explanation of why the double-inhale + extended exhale rapidly calms stress in real time.',
    channelUrl: 'https://www.youtube.com/@hubermanlab',
    searchUrl: 'https://www.youtube.com/results?search_query=Huberman+Lab+physiological+sigh+breathing',
    zeroGearTag: '2-min tool',
  },
];
