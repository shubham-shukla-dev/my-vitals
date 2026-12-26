export const SITE_META = {
  brand: 'My Vitals',
  tagline: 'Zero-Equipment Body & Breath Lab',
  owner: 'Shubham Shukla',
  description:
    'A practical, zero-fluff visual learning platform for Yoga mechanics, Zero-Equipment Calisthenics progressions, and applied Breathing Exercises.',
  githubRepo: 'https://github.com/shubham-shukla-dev/my-vitals',
} as const;

export interface VitalsTrack {
  id: 'start' | 'yoga' | 'calisthenics' | 'breathing' | 'routines' | 'library';
  route: string;
  label: string;
  title: string;
  accentBadge: string;
  metric: string;
  summary: string;
  highlights: string[];
  icon: 'yoga' | 'strength' | 'breath' | 'routine' | 'library' | 'home';
}

export const VITALS_TRACKS: VitalsTrack[] = [
  {
    id: 'start',
    route: 'start',
    label: 'Start Here',
    title: 'Beginner Day-1 Roadmap',
    accentBadge: 'New? Read First',
    metric: '5 Min Read · First Session',
    summary:
      'Never trained yoga, calisthenics, or breathwork before? Start here. Plain-English roadmap, how the 3 pillars connect, glossary decoder, and your exact first 10 minutes.',
    highlights: [
      'Zero jargon decoder (tempo, RIR, progressions, pelvic tilt)',
      'Exact Day-1 checklist + 10-minute beginner blueprint',
      'How to self-audit pain vs. productive effort safely',
    ],
    icon: 'home',
  },
  {
    id: 'yoga',
    route: 'yoga',
    label: 'Yoga',
    title: 'Yoga Mechanics & Mobility',
    accentBadge: 'Asana Lab',
    metric: '12 Core Poses · 4 Flows',
    summary:
      'Skip vague poetry. Learn exact joint stacking, where you should feel the stretch, common compensation traps, and simple regressions for every foundational pose.',
    highlights: [
      'Clean geometric alignment diagrams & breath cues',
      'Instant "Fix This Trap" corrections for wrists, knees & lower back',
      'Interactive chapter reader + ready-to-run flows',
    ],
    icon: 'yoga',
  },
  {
    id: 'calisthenics',
    route: 'calisthenics',
    label: 'Calisthenics',
    title: 'Zero-Equipment Calisthenics',
    accentBadge: 'Floor & Wall Only',
    metric: '6 Ladders · 30+ Levels',
    summary:
      'Build real strength with zero pull-up bars, zero rings, zero bands. Every movement starts at joint-friendly basics and gives you exact rep/set gates to level up.',
    highlights: [
      'Horizontal & vertical push, zero-gear back, legs, core & spine',
      'Honest biomechanics notes on how to hit back without a bar',
      'Interactive Progression Explorer with Level-Up standards',
    ],
    icon: 'strength',
  },
  {
    id: 'breathing',
    route: 'breathing',
    label: 'Breathing',
    title: 'Pranayama & Breathwork',
    accentBadge: 'Live Pacer',
    metric: '8 Protocols · BOLT Timer',
    summary:
      'Actionable respiratory training backed by physiology and classic Pranayama. Use the built-in visual pacer to downshift stress, sharpen focus, or raise CO₂ tolerance.',
    highlights: [
      'Interactive Breath Pacer with gentle optional audio chime',
      'Built-in BOLT score baseline timer from Oxygen Advantage',
      'Exact safety flags & "When to Use" trigger matrix',
    ],
    icon: 'breath',
  },
  {
    id: 'routines',
    route: 'routines',
    label: 'Routines',
    title: 'Daily Routines & 4-Week Plan',
    accentBadge: 'Guided Timer',
    metric: '4 Sessions · 28-Day Grid',
    summary:
      'Stop deciding what to do today. Pick a 7-, 12-, 15-, or 20-minute session combining breath, mobility, and strength, and run it right here with a live timer.',
    highlights: [
      'Interactive step-by-step timer with rest cues & sound toggle',
      '7-min desk reset, 12-min morning ignition, 20-min strength',
      'Checkable 4-week habit grid saved locally in your browser',
    ],
    icon: 'routine',
  },
  {
    id: 'library',
    route: 'library',
    label: 'Library',
    title: 'Books & YouTube Playlists',
    accentBadge: 'Curated Sources',
    metric: '10 Books · 9 Channels',
    summary:
      'Every cue on this platform traces back to trusted books and high-signal YouTube teachers. Filter by discipline, see what each source is actually best for, and jump straight in.',
    highlights: [
      'Overcoming Gravity, Convict Conditioning, You Are Your Own Gym',
      'Light on Yoga, Yoga Anatomy, Science of Yoga, Breath, Oxygen Advantage',
      'Verified beginner-friendly YouTube channels & series links',
    ],
    icon: 'library',
  },
];

export const QUICK_SOLUTIONS = [
  {
    id: 'stressed',
    label: 'Stressed or wired',
    duration: '2 min',
    recommendation: 'Physiological Sigh',
    detail: '2 quick nasal inhales (second one tops off the lungs) → 1 long, slow exhale through the mouth. Repeat 5–8 times to immediately slow heart rate.',
    href: 'breathing#pacer',
    cta: 'Open Breath Pacer',
    protocolKey: 'sigh',
  },
  {
    id: 'stiff-desk',
    label: 'Stiff neck & back from sitting',
    duration: '7 min',
    recommendation: 'Desk & Spine Reset',
    detail: 'Cat-Cow → Thread the Needle → Standing Chest Opener → Downward Dog → Deep Squat Hold. Reverses rounded shoulders and tight hip flexors.',
    href: 'routines#desk-reset',
    cta: 'Run 7-Min Reset',
    protocolKey: '',
  },
  {
    id: 'no-energy',
    label: 'Sluggish morning',
    duration: '12 min',
    recommendation: 'Morning Ignition',
    detail: '2 min slow nasal cadence → 3 rounds Sun Salutation → 2 rounds easy Push-ups, Squats & Bird-Dogs. Wakes up blood flow without exhaustion.',
    href: 'routines#morning-ignition',
    cta: 'Start Morning Flow',
    protocolKey: '',
  },
  {
    id: 'want-strength',
    label: 'Want strength (no equipment)',
    duration: '20 min',
    recommendation: 'Zero-Gear Foundation',
    detail: '6 movement ladders using only floor and wall. Follow exact form cues and don’t level up until you hit clean reps with full control.',
    href: 'calisthenics#ladders',
    cta: 'Explore 6 Ladders',
    protocolKey: '',
  },
  {
    id: 'cant-sleep',
    label: 'Can’t fall asleep',
    duration: '4 min',
    recommendation: '4-7-8 Downshift',
    detail: 'Inhale quietly through the nose for 4s, hold gently for 7s, exhale slowly for 8s. Extended exhale triggers parasympathetic recovery.',
    href: 'breathing#pacer',
    cta: 'Start 4-7-8 Pacer',
    protocolKey: '478',
  },
  {
    id: 'tight-hips',
    label: 'Tight hips & hamstrings',
    duration: '10 min',
    recommendation: 'Lower-Body Openers',
    detail: 'Low Lunge → Half Split → Pigeon/Figure-4 → Deep Malasana Squat. Hold 45–60s per side with slow nasal exhales.',
    href: 'yoga#poses',
    cta: 'View Pose Guide',
    protocolKey: '',
  },
] as const;
