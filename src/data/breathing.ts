import type { BookChapter } from './yoga';

export interface BreathProtocol {
  id: string;
  name: string;
  traditionalName: string;
  category: 'Downshift' | 'Balance' | 'Focus' | 'Energize';
  patternLabel: string;
  phases: { label: 'Inhale' | 'Inhale Top-Up' | 'Hold' | 'Exhale' | 'Hold Empty'; seconds: number; instruction: string }[];
  defaultRounds: number;
  bestFor: string[];
  howItHelps: string;
  prerequisites: string;
  mechanics: string;
  howTo: string[];
  caution?: string;
  safetyLevel: 'Safe for all' | 'Gentle / Avoid dizzy pushing' | 'Caution — Contraindications';
  sourceRef: string;
}

export const BREATH_PROTOCOLS: BreathProtocol[] = [
  {
    id: 'sigh',
    name: 'Physiological Sigh',
    traditionalName: 'Double-Inhale Reset',
    category: 'Downshift',
    patternLabel: '2s In + 1s Top-Up → 6s Out',
    phases: [
      { label: 'Inhale', seconds: 2, instruction: 'Full nasal inhale into belly & lower ribs' },
      { label: 'Inhale Top-Up', seconds: 1, instruction: 'Short sharp second sniff to pop open alveoli' },
      { label: 'Exhale', seconds: 6, instruction: 'Long, effortless sigh out through mouth (or nose)' },
    ],
    defaultRounds: 6,
    bestFor: ['Acute stress spike', 'Pre-presentation nerves', 'Frustration / overwhelm'],
    howItHelps: 'The fastest proven in-the-moment stress brake — drops heart rate and physical tension within 30 to 60 seconds without sitting down or closing your eyes.',
    prerequisites: 'None — safe anywhere, seated, standing, or walking.',
    mechanics:
      'The second short inhale reinflates collapsed air sacs (alveoli), maximizing CO₂ offload on the following long exhale. Long exhales stimulate the vagus nerve to rapidly slow heart rate.',
    howTo: [
      'Sit or stand tall with jaw relaxed.',
      'Take one smooth inhale through the nose (~80% full).',
      'Without exhaling, sneak in a short second nasal sniff to fill the last 20%.',
      'Exhale completely and slowly for ~6 seconds. Just 3–6 cycles produce a noticeable shift.',
    ],
    safetyLevel: 'Safe for all',
    sourceRef: 'Huberman Lab / Stanford Balban et al. (2023)',
  },
  {
    id: 'box',
    name: 'Box Breathing',
    traditionalName: 'Sama Vritti Pranayama',
    category: 'Focus',
    patternLabel: '4s In · 4s Hold · 4s Out · 4s Hold',
    phases: [
      { label: 'Inhale', seconds: 4, instruction: 'Quiet, even inhale through the nose' },
      { label: 'Hold', seconds: 4, instruction: 'Relaxed pause at the top — soft throat & shoulders' },
      { label: 'Exhale', seconds: 4, instruction: 'Smooth, controlled nasal exhale' },
      { label: 'Hold Empty', seconds: 4, instruction: 'Gentle pause at the bottom — zero panic' },
    ],
    defaultRounds: 8,
    bestFor: ['Deep work warm-up', 'Steady composure', 'Post-conflict reset'],
    howItHelps: 'Steadies racing thoughts before demanding study or meetings while keeping you alert and sharp instead of sleepy.',
    prerequisites: 'None — if 4s feels tight, start comfortably at 3-3-3-3.',
    mechanics:
      'Equal-ratio breathing balances sympathetic alertness and parasympathetic calm while building calm tolerance to normal CO₂ rises during the brief pauses.',
    howTo: [
      'Keep shoulders completely still — expand lower ribs 360° sideways and into belly.',
      'Never clamp your throat shut during holds; keep the pause soft and open.',
      'If 4-4-4-4 feels tight, start at 3-3-3-3 for a week before increasing.',
    ],
    safetyLevel: 'Safe for all',
    sourceRef: 'Light on Pranayama · Asana Pranayama Mudra Bandha',
  },
  {
    id: '478',
    name: '4–7–8 Downshift',
    traditionalName: 'Extended-Exhale Ratio',
    category: 'Downshift',
    patternLabel: '4s In · 7s Hold · 8s Out',
    phases: [
      { label: 'Inhale', seconds: 4, instruction: 'Quiet nasal inhale into lower belly' },
      { label: 'Hold', seconds: 7, instruction: 'Soft, still hold without neck tension' },
      { label: 'Exhale', seconds: 8, instruction: 'Slow, steady exhale (pursed lips or nose)' },
    ],
    defaultRounds: 6,
    bestFor: ['Falling asleep', 'Racing thoughts at night', 'Post-workout cool-down'],
    howItHelps: 'Acts as a gentle off-switch for anxious evening thoughts by doubling the exhale length relative to your inhale.',
    prerequisites: 'Comfortable nasal breathing (if the 7s hold causes strain, use 4-4-8 first).',
    mechanics:
      'Making the exhale twice as long as the inhale strongly biases the nervous system toward parasympathetic “rest-and-digest” dominance and drops heart rate.',
    howTo: [
      'Start with 4 cycles — don’t push to exhaustion.',
      'If holding 7 seconds makes you gasp, scale to 3–5–6 or 4–4–8 while preserving the long exhale ratio.',
      'Tip of tongue can rest softly on the ridge behind upper front teeth.',
    ],
    caution: 'Do not practice while driving or standing if you feel lightheaded on the hold.',
    safetyLevel: 'Gentle / Avoid dizzy pushing',
    sourceRef: 'Dr. Andrew Weil / Classic Yogic Visama Vritti ratio',
  },
  {
    id: 'coherent',
    name: 'Coherent Resonance',
    traditionalName: '5.5 Breaths / Min',
    category: 'Balance',
    patternLabel: '5.5s In · 5.5s Out (no holds)',
    phases: [
      { label: 'Inhale', seconds: 5.5, instruction: 'Slow, silent, effortless nasal inhale' },
      { label: 'Exhale', seconds: 5.5, instruction: 'Slow, continuous nasal exhale — soften chest' },
    ],
    defaultRounds: 11,
    bestFor: ['Daily baseline training', 'HRV improvement', 'Anxiety management'],
    howItHelps: 'One of the best daily habits for heart-rate variability (HRV), emotional steadiness, and lower resting breath rate — zero straining required.',
    prerequisites: 'None — even if 5.5s feels long, begin with 4.5s in and 4.5s out.',
    mechanics:
      'Breathing near ~5.5 breaths per minute (5.5s in, 5.5s out) synchronizes heart rate variability (HRV), blood pressure waves, and respiratory rhythm for peak cardiovascular efficiency.',
    howTo: [
      'Breathe lighter and quieter than usual — imagine barely rustling a feather beneath your nose.',
      'No sharp pause at the top or bottom; let inhale melt smoothly into exhale.',
      '5–10 minutes daily builds long-term stress resilience.',
    ],
    safetyLevel: 'Safe for all',
    sourceRef: 'Breath (James Nestor) · The Healing Power of the Breath',
  },
  {
    id: 'nadi',
    name: 'Alternate Nostril',
    traditionalName: 'Nadi Shodhana / Anulom Vilom',
    category: 'Balance',
    patternLabel: '4s Left In · 4s Right Out · 4s Right In · 4s Left Out',
    phases: [
      { label: 'Inhale', seconds: 4, instruction: 'Close RIGHT nostril — inhale softly through LEFT' },
      { label: 'Exhale', seconds: 4, instruction: 'Close LEFT nostril — exhale softly through RIGHT' },
      { label: 'Inhale', seconds: 4, instruction: 'Keep LEFT closed — inhale softly through RIGHT' },
      { label: 'Exhale', seconds: 4, instruction: 'Close RIGHT nostril — exhale softly through LEFT' },
    ],
    defaultRounds: 6,
    bestFor: ['Pre-meditation focus', 'Clearing nasal congestion', 'Evening mental clarity'],
    howItHelps: 'Sharpens calm attention immediately using gentle hand rhythm and warms/opens nasal airflow evenly on both sides.',
    prerequisites: 'At least partial airflow through both nostrils (skip during severe sinus blockages).',
    mechanics:
      'Slow unilateral nasal breathing deepens attention through tactile focus, warms/humidifies air, releases nitric oxide from sinuses, and balances calm alertness.',
    howTo: [
      'Use right thumb to gently close right nostril; ring finger (or pinky) to close left nostril.',
      'Press lightly just below the nasal bone — do not twist your nose sideways or hold your elbow painfully high.',
      'One complete cycle = In Left → Out Right → In Right → Out Left.',
    ],
    caution: 'Skip if both nostrils are fully blocked by a severe cold; use gentle humming instead.',
    safetyLevel: 'Safe for all',
    sourceRef: 'Light on Pranayama (Iyengar) · Satvic Yoga',
  },
  {
    id: 'diaphragmatic',
    name: '360° Rib & Belly Breath',
    traditionalName: 'Diaphragmatic Foundation',
    category: 'Balance',
    patternLabel: '4s In · 6s Out',
    phases: [
      { label: 'Inhale', seconds: 4, instruction: 'Expand hands outward around lower ribs & belly' },
      { label: 'Exhale', seconds: 6, instruction: 'Let lower ribs glide gently down and inward' },
    ],
    defaultRounds: 8,
    bestFor: ['Correcting chest-only breathing', 'Better core bracing', 'Desk tension relief'],
    howItHelps: 'Fixes shallow neck-and-chest breathing, reduces upper-shoulder tension, and teaches core pressure bracing for squats and planks.',
    prerequisites: 'None — easiest to feel lying on your back with bent knees on Day 1.',
    mechanics:
      'Replaces shallow upper-trap/neck breathing with true piston-like diaphragm descent, expanding the bottom ribcage sideways, forward, AND backward.',
    howTo: [
      'Wrap both hands around the sides of your lower ribcage (thumbs pointing back).',
      'Inhale gently through your nose: push your hands *sideways* without lifting shoulders or collarbones.',
      'Exhale slowly until belly softly draws in without straining.',
    ],
    safetyLevel: 'Safe for all',
    sourceRef: 'The Oxygen Advantage · Yoga Anatomy (Kaminoff)',
  },
  {
    id: 'bhramari',
    name: 'Humming Bee',
    traditionalName: 'Bhramari Pranayama',
    category: 'Downshift',
    patternLabel: '4s In · 8s Soft Hum Out',
    phases: [
      { label: 'Inhale', seconds: 4, instruction: 'Calm nasal inhale, teeth slightly parted' },
      { label: 'Exhale', seconds: 8, instruction: 'Gentle closed-mouth “mmmm” hum feeling vibration in face' },
    ],
    defaultRounds: 6,
    bestFor: ['Instant quiet mind', 'Sinus & nitric oxide boost', 'Tension headache relief'],
    howItHelps: 'Boosts sinus nitric oxide significantly while naturally slowing your exhale — soothing headaches, jaw tension, and busy inner chatter.',
    prerequisites: 'None — safe seated or lying down.',
    mechanics:
      'Humming dramatically increases nasal nitric oxide output (a vasodilator that opens airways and aids oxygen uptake) while vibrating sinus cavities and extending the exhale effortlessly.',
    howTo: [
      'Keep lips softly closed, upper & lower teeth slightly separated, jaw relaxed.',
      'Exhale while making a steady, low-volume “mmm” hum (not loud, just resonant).',
      'Optional: gently rest fingertips on cheekbones or gently cover ears to amplify the soothing resonance.',
    ],
    safetyLevel: 'Safe for all',
    sourceRef: 'Breath (James Nestor) · Asana Pranayama Mudra Bandha',
  },
  {
    id: 'kapalabhati',
    name: 'Light Breath of Fire',
    traditionalName: 'Kapalabhati (Intro)',
    category: 'Energize',
    patternLabel: 'Active gentle exhale · Passive inhale',
    phases: [
      { label: 'Exhale', seconds: 1, instruction: 'Short gentle snap of lower belly inward (nose out)' },
      { label: 'Inhale', seconds: 1, instruction: 'Let belly relax passively — air draws itself back in' },
    ],
    defaultRounds: 20,
    bestFor: ['Morning grogginess', 'Pre-workout alertness', 'Clearing lethargy'],
    howItHelps: 'Quickly raises warmth, energy, and alertness before morning movement without relying solely on extra caffeine.',
    prerequisites: 'Empty stomach (2+ hrs after meals) + comfortable baseline 360° nasal breathing.',
    mechanics:
      'Short rhythmic abdominal pumps increase sympathetic alertness and clear stale upper-airway gas. Because it mildly lowers CO₂, always follow with 1 minute of calm slow nasal breathing.',
    howTo: [
      'Empty stomach only (wait 2+ hours after meals). Sit tall with relaxed shoulders.',
      'Think *tiny* crisp nasal sniff-OUTs by drawing lower belly lightly in; do NOT force the inhale.',
      'Start with just 20 gentle pumps (1/sec), then stop and breathe completely naturally for 30–60s.',
    ],
    caution: 'Avoid during pregnancy, uncontrolled high blood pressure, recent abdominal surgery, hernia, vertigo, or acute anxiety/panic.',
    safetyLevel: 'Caution — Contraindications',
    sourceRef: 'Light on Pranayama (Iyengar) · Siddhi Yoga',
  },
];

export const BREATHING_BOOK_CHAPTERS: BookChapter[] = [
  {
    num: '1',
    title: 'Nasal Breathing: The #1 Rule',
    meta: '2 min read · Physiology',
    summary: 'Before fancy ratios or breath holds, switching 90% of daily breathing from mouth to nose delivers the biggest return.',
    keyTakeaways: [
      'Your nose filters, warms, humidifies air, and produces nitric oxide (opens blood vessels & airways).',
      'Chronic mouth breathing drives shallow upper-chest patterns, dry sleep, and higher heart rate.',
      'During calm daily life and easy calisthenics, keep lips gently closed and tongue resting on roof of mouth.',
    ],
    sections: [
      {
        heading: 'Why Nose Beats Mouth (Science, Not Dogma)',
        body: 'As detailed in James Nestor’s *Breath* and Patrick McKeown’s *The Oxygen Advantage*, nasal resistance naturally slows air speed so your lungs absorb oxygen more efficiently.',
        bullets: [
          'Nitric oxide boost: generated in the paranasal sinuses, nasal inhales deliver NO straight to lung tissue.',
          'CO₂ balance: slow nasal breathing prevents subtle chronic over-breathing (which paradoxically lowers O₂ release into muscles via the Bohr effect).',
          'When mouth breathing is fine: heavy sprints, max-effort sets, or physiological sigh exhales.',
        ],
        callout: {
          label: 'Immediate Check',
          tone: 'hint',
          text: 'Right now while reading: Is your mouth slightly open? Is your chest rising first? Close lips gently and let your next breath silently widen your lower ribs.',
        },
      },
    ],
  },
  {
    num: '2',
    title: 'Pick Your Breath by Goal (Matrix)',
    meta: '2 min read · Practical Use',
    summary: 'Different breathing speeds push your nervous system in opposite directions. Use this cheat sheet instead of guessing.',
    keyTakeaways: [
      'Inhale-dominant / fast → alerts & energizes (Morning, sluggish desk slump).',
      'Equal ratio (4-4-4-4 or 5.5-5.5) → stabilizes focus & composure.',
      'Exhale-dominant (Physiological Sigh, 4-7-8, Hum) → downshifts stress & prepares sleep.',
    ],
    sections: [
      {
        heading: 'How to Read Any Ratio',
        body: 'You’ll see ratios written as Inhale : Hold Full : Exhale : Hold Empty.',
        bullets: [
          'Want to calm down fast? Make Exhale ≥ 1.5× Inhale (e.g., 4 in → 6–8 out).',
          'Want steady concentration? Keep all phases equal (e.g., Box 4-4-4-4 or Coherent 5.5-5.5).',
          'Want alertness without coffee? Use gentle rhythmic exhales (Light Kapalabhati, followed by calm rest).',
        ],
      },
    ],
  },
  {
    num: '3',
    title: 'The BOLT Score (Measure Progress)',
    meta: '3 min read · Oxygen Advantage',
    summary: 'How to measure your functional breathing comfort and CO₂ tolerance in 40 seconds — no gadgets needed.',
    keyTakeaways: [
      'BOLT = Body Oxygen Level Test: comfortable pause after a normal exhale until the FIRST urge to breathe.',
      'It is NOT a max willpower breath-hold test — stop the second you feel the urge or swallow.',
      'Under 15s = likely over-breathing/poor CO₂ tolerance. 25–40s = calm, efficient functional breathing.',
    ],
    sections: [
      {
        heading: 'How to Run It Right (Use the Timer Above)',
        body: 'Best measured calmly in the morning right after waking, seated upright:',
        bullets: [
          '1. Breathe normally through your nose for 1–2 minutes.',
          '2. After a normal, silent exhale, gently pinch your nose closed and start the timer.',
          '3. Stop the moment you feel the *first definite desire* to breathe (or an involuntary tug in throat/diaphragm).',
          '4. Resume calm nasal breathing immediately — if you have to gasp, you held too long.',
        ],
        callout: {
          label: 'Important Safety Rule',
          tone: 'trap',
          text: 'Never do breath-hold tests in water, while driving, or to the point of dizziness. Comfort & consistency raise your BOLT score — strain does not.',
        },
      },
    ],
  },
  {
    num: '4',
    title: 'Safety & Common Mistakes',
    meta: '2 min read · Guidelines',
    summary: 'Breathwork is powerful — keep it safe, silent, and effortless.',
    keyTakeaways: [
      'Never force big loud gulps of air during calming exercises — quiet and gentle works better.',
      'Tingling, dizziness, or panic = you are hyperventilating or holding too hard. Resume normal breathing.',
      'Skip fast active exhales (Kapalabhati) if pregnant, hypertensive, dizzy, or anxious.',
    ],
    sections: [
      {
        heading: 'The 3 Quiet Mistakes Beginners Make',
        body: 'Even experienced yogis occasionally make calming pranayama stressful:',
        bullets: [
          '“Big gulp” inhales: over-filling the chest hikes tension instead of relaxing it. Breathe *lighter*, not harder.',
          'Chasing long holds early: if 4-7-8 makes your heart race, drop the hold and do 4-in / 8-out instead.',
          'Practicing on a full stomach: wait 90–120 minutes after large meals for any deep belly or active pumping breathwork.',
        ],
      },
    ],
  },
];
