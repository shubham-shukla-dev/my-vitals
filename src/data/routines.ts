export interface RoutineStep {
  name: string;
  seconds: number;
  kind: 'breath' | 'mobility' | 'strength' | 'rest';
  cue: string;
}

export interface GuidedRoutine {
  id: string;
  title: string;
  durationLabel: string;
  totalMinutes: number;
  level: string;
  goal: string;
  steps: RoutineStep[];
}

export const GUIDED_ROUTINES: GuidedRoutine[] = [
  {
    id: 'desk-reset',
    title: '7-Min Desk & Spine Reset',
    durationLabel: '7 min',
    totalMinutes: 7,
    level: 'All Levels',
    goal: 'Undo sitting stiffness, open chest & wake glutes without sweating.',
    steps: [
      { name: 'Physiological Sigh (Reset)', seconds: 45, kind: 'breath', cue: '2 nasal inhales → 1 long slow exhale. Drop jaw & shoulders.' },
      { name: 'Cat–Cow Waves', seconds: 60, kind: 'mobility', cue: 'Move one vertebra at a time; focus on mid-back rounding & lifting.' },
      { name: 'Downward Dog (Bent Knees)', seconds: 45, kind: 'mobility', cue: 'Bend knees freely so spine stays straight and long.' },
      { name: 'Low Lunge — Left', seconds: 45, kind: 'mobility', cue: 'Tuck tailbone slightly BEFORE shifting forward to hit hip flexor.' },
      { name: 'Low Lunge — Right', seconds: 45, kind: 'mobility', cue: 'Squeeze back glute lightly; slow nasal exhales.' },
      { name: 'Prone Y–T–W Raises', seconds: 60, kind: 'strength', cue: 'Thumbs up, forehead down, lift upper back — zero neck strain.' },
      { name: 'Deep Squat (Malasana)', seconds: 60, kind: 'mobility', cue: 'Prop heels on a rolled towel if needed; lift chest tall.' },
      { name: 'Child’s Pose Finish', seconds: 60, kind: 'breath', cue: 'Breathe wide into the back of your ribcage.' },
    ],
  },
  {
    id: 'morning-ignition',
    title: '12-Min Morning Ignition',
    durationLabel: '12 min',
    totalMinutes: 12,
    level: 'Beginner Friendly',
    goal: 'Smoothly wake lungs, joints, glutes & core to start the day sharp.',
    steps: [
      { name: '360° Rib & Belly Breath', seconds: 60, kind: 'breath', cue: '4s nasal inhale expanding sides of ribs → 6s calm exhale.' },
      { name: 'Cat–Cow + Wrist Circles', seconds: 60, kind: 'mobility', cue: 'Warm wrists, shoulders, and thoracic spine gently.' },
      { name: 'Downward Dog Pedal', seconds: 60, kind: 'mobility', cue: 'Slowly pedal heels to wake calves and hamstrings.' },
      { name: 'Bodyweight Squats', seconds: 60, kind: 'strength', cue: '3s down, pause 1s at bottom, smooth stand up.' },
      { name: 'Incline or Floor Push-Ups', seconds: 45, kind: 'strength', cue: 'Body rigid, elbows 45°, crisp full range.' },
      { name: 'Bird–Dog (Alternating)', seconds: 60, kind: 'strength', cue: 'Hold 3s each rep; keep lower back flat.' },
      { name: 'Low Lunge — Left', seconds: 45, kind: 'mobility', cue: 'Tailbone tucked, gentle front-hip stretch.' },
      { name: 'Low Lunge — Right', seconds: 45, kind: 'mobility', cue: 'Long calm exhales, soften shoulders.' },
      { name: 'Glute Bridge Hold & Reps', seconds: 60, kind: 'strength', cue: 'Drive through heels; squeeze glutes at top.' },
      { name: 'Short Rest & Shake Out', seconds: 30, kind: 'rest', cue: 'Walk gently in place, breathe strictly through nose.' },
      { name: 'Warrior II (30s each side)', seconds: 60, kind: 'mobility', cue: 'Front knee over 2nd toe; ground back outer foot.' },
      { name: 'Coherent Breath (5.5s / 5.5s)', seconds: 90, kind: 'breath', cue: 'Finish calm, upright, and alert for the day.' },
    ],
  },
  {
    id: 'zero-gear-strength',
    title: '20-Min Zero-Gear Strength',
    durationLabel: '20 min',
    totalMinutes: 20,
    level: 'Scalable (Levels 1–6)',
    goal: 'Full-body floor & wall calisthenics circuit covering push, back, legs & core.',
    steps: [
      { name: 'Warm-Up: Cat–Cow & Wrists', seconds: 60, kind: 'mobility', cue: 'Prep wrist creases and spine before loading.' },
      { name: 'Warm-Up: Easy Squats & Arm Sweeps', seconds: 60, kind: 'mobility', cue: 'Easy blood flow, zero fatigue.' },
      { name: 'Set 1 · Push-Up Progression', seconds: 45, kind: 'strength', cue: 'Wall, Incline, Knee, or Floor — stop with 1–2 crisp reps left.' },
      { name: 'Rest', seconds: 60, kind: 'rest', cue: 'Nose breathing, shake out arms.' },
      { name: 'Set 1 · Bodyweight / Split Squats', seconds: 60, kind: 'strength', cue: 'Full depth, knees track over toes.' },
      { name: 'Rest', seconds: 60, kind: 'rest', cue: 'Keep breathing slow and nasal.' },
      { name: 'Set 1 · Prone Y–T–W or Snow Angels', seconds: 50, kind: 'strength', cue: 'Thumbs up, squeeze shoulder blades down & back.' },
      { name: 'Rest', seconds: 45, kind: 'rest', cue: 'Relax neck and shoulders.' },
      { name: 'Set 1 · Dead Bug or Hollow Hold', seconds: 45, kind: 'strength', cue: 'Lower back glued flat to the floor.' },
      { name: 'Rest', seconds: 60, kind: 'rest', cue: 'Sip water if needed; reset posture.' },
      { name: 'Set 2 · Push-Up Progression', seconds: 45, kind: 'strength', cue: 'Keep 2–3s slow lowering tempo.' },
      { name: 'Rest', seconds: 60, kind: 'rest', cue: 'Steady nasal recovery breaths.' },
      { name: 'Set 2 · Legs (Squats / Lunges)', seconds: 60, kind: 'strength', cue: 'Switch leading leg evenly if doing lunges.' },
      { name: 'Rest', seconds: 60, kind: 'rest', cue: 'Walk slowly, drop shoulders.' },
      { name: 'Set 2 · Prone Cobra / Towel Pull', seconds: 50, kind: 'strength', cue: 'Pull elbows actively toward back pockets.' },
      { name: 'Rest', seconds: 45, kind: 'rest', cue: 'Loosen jaw and upper traps.' },
      { name: 'Set 2 · Forearm Plank (Hard-Style)', seconds: 40, kind: 'strength', cue: 'Pull elbows toward toes isometrically; squeeze glutes.' },
      { name: 'Set 2 · Glute Bridge Finish', seconds: 50, kind: 'strength', cue: '2s pause at top squeezing glutes.' },
      { name: 'Cool-Down: Child’s Pose', seconds: 60, kind: 'mobility', cue: 'Long nasal exhales to drop heart rate.' },
      { name: 'Cool-Down: 4-7-8 Breathing', seconds: 60, kind: 'breath', cue: 'Shift back into calm recovery mode.' },
      { name: 'Final Rest & Posture Check', seconds: 40, kind: 'breath', cue: 'Stand tall — check off today in your 4-Week Plan!' },
    ],
  },
  {
    id: 'evening-unwind',
    title: '15-Min Deep Evening Unwind',
    durationLabel: '15 min',
    totalMinutes: 15,
    level: 'All Levels',
    goal: 'Release daily tension and drop heart rate right before bed.',
    steps: [
      { name: 'Slow Cat–Cow (Exhale focus)', seconds: 60, kind: 'mobility', cue: 'Move slower than feels necessary; long quiet exhales.' },
      { name: 'Deep Squat (Supported if needed)', seconds: 60, kind: 'mobility', cue: 'Decompress low back; breathe into pelvic floor.' },
      { name: 'Low Lunge — Left', seconds: 60, kind: 'mobility', cue: 'Easy 5/10 intensity; zero straining.' },
      { name: 'Low Lunge — Right', seconds: 60, kind: 'mobility', cue: 'Relax jaw and brow.' },
      { name: 'Triangle Pose — Left', seconds: 50, kind: 'mobility', cue: 'Bottom hand light on shin; steady breath.' },
      { name: 'Triangle Pose — Right', seconds: 50, kind: 'mobility', cue: 'Open side waist softly.' },
      { name: 'Supported Bridge (Gentle)', seconds: 60, kind: 'mobility', cue: 'Half height, light glutes, eyes straight up.' },
      { name: 'Wide-Knee Child’s Pose', seconds: 90, kind: 'mobility', cue: 'Let forehead melt into mat or pillow.' },
      { name: 'Humming Bee (Bhramari)', seconds: 90, kind: 'breath', cue: 'Soft “mmm” exhale; feel gentle calm vibration in sinuses.' },
      { name: '4–7–8 Downshift', seconds: 120, kind: 'breath', cue: '4s in · 7s hold · 8s slow out — sleepy parasympathetic shift.' },
      { name: 'Quiet Floor Rest (Savasana)', seconds: 180, kind: 'breath', cue: 'Palms up, feet open, completely natural effortless breath.' },
    ],
  },
];

export interface WeekPlanDay {
  day: number;
  label: string;
  title: string;
  duration: string;
  type: 'strength' | 'mobility' | 'breath' | 'rest';
}

export const FOUR_WEEK_PLAN: { week: number; theme: string; note: string; days: WeekPlanDay[] }[] = [
  {
    week: 1,
    theme: 'Week 1 · Build the Habit & Learn Form',
    note: 'Never chase exhaustion. Pick easy regressions (Level 1–2) and make every rep crisp.',
    days: [
      { day: 1, label: 'D1', title: 'Zero-Gear Strength', duration: '20m', type: 'strength' },
      { day: 2, label: 'D2', title: 'Morning Ignition', duration: '12m', type: 'mobility' },
      { day: 3, label: 'D3', title: 'Zero-Gear Strength', duration: '20m', type: 'strength' },
      { day: 4, label: 'D4', title: 'Desk Reset + Coherent Breath', duration: '12m', type: 'breath' },
      { day: 5, label: 'D5', title: 'Zero-Gear Strength', duration: '20m', type: 'strength' },
      { day: 6, label: 'D6', title: 'Evening Unwind', duration: '15m', type: 'mobility' },
      { day: 7, label: 'D7', title: 'Walk + BOLT Score Check', duration: '10m', type: 'rest' },
    ],
  },
  {
    week: 2,
    theme: 'Week 2 · Slow the Tempo (3s Down)',
    note: 'Add a clean 3-second lowering phase to every push-up and squat. Notice how much deeper control feels.',
    days: [
      { day: 8, label: 'D8', title: 'Zero-Gear Strength (3s tempo)', duration: '20m', type: 'strength' },
      { day: 9, label: 'D9', title: 'Tight Hips Flow + Nadi Shodhana', duration: '15m', type: 'mobility' },
      { day: 10, label: 'D10', title: 'Zero-Gear Strength (3s tempo)', duration: '20m', type: 'strength' },
      { day: 11, label: 'D11', title: 'Morning Ignition', duration: '12m', type: 'mobility' },
      { day: 12, label: 'D12', title: 'Zero-Gear Strength (3s tempo)', duration: '20m', type: 'strength' },
      { day: 13, label: 'D13', title: 'Evening Unwind', duration: '15m', type: 'breath' },
      { day: 14, label: 'D14', title: 'Active Rest + Nasal Walk', duration: '15m', type: 'rest' },
    ],
  },
  {
    week: 3,
    theme: 'Week 3 · Add Volume (+2 Reps per Set)',
    note: 'Stay on the same exercise level if needed — simply add 1–2 extra clean reps per set.',
    days: [
      { day: 15, label: 'D15', title: 'Strength (+2 reps)', duration: '22m', type: 'strength' },
      { day: 16, label: 'D16', title: 'Morning Ignition + Box Breath', duration: '15m', type: 'breath' },
      { day: 17, label: 'D17', title: 'Strength (+2 reps)', duration: '22m', type: 'strength' },
      { day: 18, label: 'D18', title: 'Desk Reset + Deep Squat 2m', duration: '12m', type: 'mobility' },
      { day: 19, label: 'D19', title: 'Strength (+2 reps)', duration: '22m', type: 'strength' },
      { day: 20, label: 'D20', title: 'Evening Unwind', duration: '15m', type: 'mobility' },
      { day: 21, label: 'D21', title: 'Rest + BOLT Retest', duration: '10m', type: 'rest' },
    ],
  },
  {
    week: 4,
    theme: 'Week 4 · Test Level-Up Gates',
    note: 'Check which ladders you cleanly passed the Level-Up Gate on and graduate 1 step up next month!',
    days: [
      { day: 22, label: 'D22', title: 'Strength (Gate Test)', duration: '22m', type: 'strength' },
      { day: 23, label: 'D23', title: 'Full Mobility + Bhramari Hum', duration: '15m', type: 'mobility' },
      { day: 24, label: 'D24', title: 'Strength (3 Sets)', duration: '22m', type: 'strength' },
      { day: 25, label: 'D25', title: 'Morning Ignition + 4-7-8', duration: '15m', type: 'breath' },
      { day: 26, label: 'D26', title: 'Strength (New Level Try)', duration: '22m', type: 'strength' },
      { day: 27, label: 'D27', title: 'Deep Evening Unwind', duration: '15m', type: 'mobility' },
      { day: 28, label: 'D28', title: 'Reflect & Plan Month 2', duration: '10m', type: 'rest' },
    ],
  },
];
