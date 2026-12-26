/**
 * Clean, properly proportioned human figure specs for anatomical SVG demonstrations.
 * Canvas: viewBox="0 0 280 175" with ground line at y = 148.
 * Every exercise defines 1 or 2 frames (start → peak/end) with joint coordinates,
 * highlight segments (primary active muscle/spine), and alignment/prop guides.
 */

export type Pt = [number, number];

export interface Segment {
  pts: Pt[];
  role: 'body' | 'back-limb' | 'front-limb' | 'primary' | 'secondary';
  width?: number;
}

export interface PropShape {
  type: 'line' | 'rect' | 'circle' | 'arrow' | 'dashed' | 'curve';
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  cx?: number;
  cy?: number;
  r?: number;
  d?: string;
  color?: 'muted' | 'accent' | 'secondary' | 'good' | 'trap';
  label?: string;
}

export interface FigureFrame {
  label: string;
  cue: string;
  head?: { cx: number; cy: number; r?: number; look?: Pt };
  segments: Segment[];
  joints?: { pt: Pt; tone?: 'accent' | 'secondary' | 'neutral' }[];
  props?: PropShape[];
  badge?: string;
}

export interface ExerciseFigureSpec {
  id: string;
  viewLabel: string;
  frames: [FigureFrame] | [FigureFrame, FigureFrame];
}

const G = 148; // ground Y

export const EXERCISE_FIGURES: Record<string, ExerciseFigureSpec> = {
  // =========================================================================
  // YOGA POSES (12)
  // =========================================================================
  mountain: {
    id: 'mountain',
    viewLabel: 'Side alignment view',
    frames: [
      {
        label: 'Stacked',
        cue: 'Ears, shoulders, hips & ankles align on one plumb line',
        head: { cx: 140, cy: 30, r: 9.5, look: [148, 29] },
        props: [
          { type: 'dashed', x1: 140, y1: 14, x2: 140, y2: G, color: 'accent', label: 'Plumb line' },
          { type: 'line', x1: 126, y1: G, x2: 158, y2: G, color: 'good' },
        ],
        segments: [
          { pts: [[138, 100], [138, 124], [138, 146]], role: 'back-limb', width: 8 },
          { pts: [[142, 100], [142, 124], [142, 146], [154, 146]], role: 'front-limb', width: 8.5 },
          { pts: [[140, 42], [140, 96]], role: 'primary', width: 13 },
          { pts: [[140, 48], [143, 72], [145, 92]], role: 'front-limb', width: 6.5 },
        ],
        joints: [
          { pt: [140, 42], tone: 'secondary' },
          { pt: [140, 96], tone: 'accent' },
          { pt: [140, 146], tone: 'accent' },
        ],
        badge: 'Ribs over hips',
      },
      {
        label: 'Arms Up',
        cue: 'Reach tall without flaring lower ribs forward',
        head: { cx: 140, cy: 30, r: 9.5, look: [148, 28] },
        props: [
          { type: 'dashed', x1: 140, y1: 10, x2: 140, y2: G, color: 'accent' },
          { type: 'arrow', x1: 162, y1: 58, x2: 162, y2: 20, color: 'secondary', label: 'Tall spine' },
        ],
        segments: [
          { pts: [[138, 100], [138, 124], [138, 146]], role: 'back-limb', width: 8 },
          { pts: [[142, 100], [142, 124], [142, 146], [154, 146]], role: 'front-limb', width: 8.5 },
          { pts: [[140, 42], [140, 96]], role: 'primary', width: 13 },
          { pts: [[140, 46], [140, 26], [141, 10]], role: 'secondary', width: 6.5 },
        ],
        joints: [
          { pt: [140, 42], tone: 'secondary' },
          { pt: [140, 96], tone: 'accent' },
        ],
        badge: 'Ribs knit down',
      },
    ],
  },

  'cat-cow': {
    id: 'cat-cow',
    viewLabel: 'Side view · Spine wave',
    frames: [
      {
        label: 'Cow (Inhale)',
        cue: 'Lift chest forward & tilt pelvis gently — mid-back dips softly',
        head: { cx: 80, cy: 76, r: 9.5, look: [71, 70] },
        props: [
          { type: 'arrow', x1: 140, y1: 86, x2: 140, y2: 108, color: 'accent', label: 'Chest lifts' },
          { type: 'dashed', x1: 96, y1: 96, x2: 96, y2: G, color: 'muted' },
          { type: 'dashed', x1: 186, y1: 96, x2: 186, y2: G, color: 'muted' },
        ],
        segments: [
          { pts: [[186, 104], [188, 146], [212, 146]], role: 'front-limb', width: 8.5 },
          { pts: [[96, 94], [96, 146], [82, 146]], role: 'front-limb', width: 7.5 },
          { pts: [[96, 94], [122, 104], [156, 105], [186, 98]], role: 'primary', width: 12 },
        ],
        joints: [
          { pt: [96, 94], tone: 'secondary' },
          { pt: [186, 98], tone: 'accent' },
        ],
        badge: 'Inhale · Extend',
      },
      {
        label: 'Cat (Exhale)',
        cue: 'Tuck tailbone first, push floor away & round mid-back skyward',
        head: { cx: 82, cy: 102, r: 9.5, look: [90, 112] },
        props: [
          { type: 'arrow', x1: 140, y1: 94, x2: 140, y2: 64, color: 'secondary', label: 'Round up' },
          { type: 'dashed', x1: 96, y1: 96, x2: 96, y2: G, color: 'muted' },
          { type: 'dashed', x1: 186, y1: 96, x2: 186, y2: G, color: 'muted' },
        ],
        segments: [
          { pts: [[186, 104], [188, 146], [212, 146]], role: 'front-limb', width: 8.5 },
          { pts: [[96, 94], [96, 146], [82, 146]], role: 'front-limb', width: 7.5 },
          { pts: [[96, 94], [124, 77], [158, 76], [186, 98]], role: 'secondary', width: 12 },
        ],
        joints: [
          { pt: [96, 94], tone: 'secondary' },
          { pt: [142, 75], tone: 'accent' },
          { pt: [186, 98], tone: 'accent' },
        ],
        badge: 'Exhale · Push floor',
      },
    ],
  },

  'downward-dog': {
    id: 'downward-dog',
    viewLabel: 'Side view · Bent-knee flat spine',
    frames: [
      {
        label: 'Plank Measure',
        cue: 'Start in high plank to measure true hand-to-foot distance',
        head: { cx: 66, cy: 86, r: 9, look: [56, 94] },
        props: [{ type: 'dashed', x1: 78, y1: 88, x2: 204, y2: 136, color: 'accent', label: 'Measure' }],
        segments: [
          { pts: [[84, 96], [84, 146], [70, 146]], role: 'front-limb', width: 7.5 },
          { pts: [[84, 96], [148, 118], [206, 142], [206, 147]], role: 'primary', width: 11.5 },
        ],
        joints: [{ pt: [84, 96], tone: 'secondary' }, { pt: [148, 118], tone: 'accent' }],
        badge: 'Step 1 · Measure',
      },
      {
        label: 'Downward Dog',
        cue: 'Push hips high & BEND KNEES so spine forms a long straight ramp',
        head: { cx: 99, cy: 88, r: 9, look: [108, 96] },
        props: [
          { type: 'dashed', x1: 68, y1: 124, x2: 138, y2: 38, color: 'accent', label: 'Long spine' },
          { type: 'arrow', x1: 146, y1: 30, x2: 162, y2: 16, color: 'secondary', label: 'Hips back' },
        ],
        segments: [
          { pts: [[148, 42], [182, 86], [204, 136], [212, 146]], role: 'front-limb', width: 8.5 },
          { pts: [[74, 146], [108, 94], [148, 42]], role: 'primary', width: 11.5 },
          { pts: [[64, 146], [78, 146]], role: 'front-limb', width: 6 },
        ],
        joints: [
          { pt: [148, 42], tone: 'accent' },
          { pt: [182, 86], tone: 'secondary' },
        ],
        badge: 'Bent knees = flat back',
      },
    ],
  },

  'childs-pose': {
    id: 'childs-pose',
    viewLabel: 'Side recovery view',
    frames: [
      {
        label: 'Rest & Breathe',
        cue: 'Hips heavy toward heels; expand BACK ribs on every inhale',
        head: { cx: 92, cy: 135, r: 9, look: [90, 142] },
        props: [
          { type: 'arrow', x1: 158, y1: 98, x2: 158, y2: 76, color: 'accent', label: 'Back ribs expand' },
        ],
        segments: [
          { pts: [[160, 144], [214, 144]], role: 'front-limb', width: 8.5 },
          { pts: [[212, 142], [198, 114], [160, 142]], role: 'back-limb', width: 9 },
          { pts: [[198, 112], [156, 108], [108, 126]], role: 'primary', width: 13 },
          { pts: [[108, 126], [62, 144], [48, 144]], role: 'front-limb', width: 7 },
        ],
        joints: [{ pt: [198, 112], tone: 'secondary' }, { pt: [108, 126], tone: 'accent' }],
        badge: 'Slow 4s in · 6s out',
      },
    ],
  },

  plank: {
    id: 'plank',
    viewLabel: 'Side view · Rigid stack',
    frames: [
      {
        label: 'Active High Plank',
        cue: 'Push floor away between shoulder blades & lock ribs to pelvis',
        head: { cx: 66, cy: 84, r: 9, look: [56, 92] },
        props: [
          { type: 'dashed', x1: 78, y1: 76, x2: 214, y2: 124, color: 'accent', label: 'Straight line' },
          { type: 'arrow', x1: 88, y1: 78, x2: 88, y2: 58, color: 'secondary', label: 'Push tall' },
        ],
        segments: [
          { pts: [[84, 92], [84, 146], [70, 146]], role: 'front-limb', width: 7.5 },
          { pts: [[84, 92], [152, 114], [216, 138], [216, 147]], role: 'primary', width: 12 },
        ],
        joints: [
          { pt: [84, 92], tone: 'secondary' },
          { pt: [152, 114], tone: 'accent' },
          { pt: [216, 138], tone: 'neutral' },
        ],
        badge: 'Glutes + core locked',
      },
    ],
  },

  cobra: {
    id: 'cobra',
    viewLabel: 'Side view · Low back-muscle lift',
    frames: [
      {
        label: 'Prone Setup',
        cue: 'Palms under shoulders, elbows hugging ribs, toenails grounded',
        head: { cx: 66, cy: 132, r: 9, look: [62, 140] },
        segments: [
          { pts: [[138, 138], [220, 142]], role: 'front-limb', width: 9 },
          { pts: [[80, 134], [138, 138]], role: 'primary', width: 12.5 },
          { pts: [[86, 132], [100, 126], [88, 146]], role: 'front-limb', width: 6.5 },
        ],
        joints: [{ pt: [138, 138], tone: 'secondary' }],
        badge: 'Glutes gently on',
      },
      {
        label: 'Low Cobra Lift',
        cue: 'Lift chest using UPPER BACK muscles first — soft bent elbows',
        head: { cx: 74, cy: 86, r: 9, look: [60, 88] },
        props: [
          { type: 'arrow', x1: 60, y1: 112, x2: 60, y2: 88, color: 'accent', label: 'Chest forward' },
        ],
        segments: [
          { pts: [[138, 138], [222, 144]], role: 'front-limb', width: 9 },
          { pts: [[138, 138], [106, 132], [82, 102]], role: 'primary', width: 12.5 },
          { pts: [[84, 106], [102, 126], [88, 146]], role: 'front-limb', width: 6.5 },
        ],
        joints: [
          { pt: [84, 106], tone: 'secondary' },
          { pt: [138, 138], tone: 'accent' },
        ],
        badge: 'Long neck · Soft elbows',
      },
    ],
  },

  'low-lunge': {
    id: 'low-lunge',
    viewLabel: 'Side view · Tailbone tuck first',
    frames: [
      {
        label: 'Setup Stack',
        cue: '90° front knee over ankle — tuck tailbone under BEFORE moving forward',
        head: { cx: 136, cy: 36, r: 9.5, look: [126, 36] },
        props: [
          { type: 'rect', x: 162, y: 141, w: 22, h: 7, color: 'muted', label: 'Towel pad' },
          { type: 'arrow', x1: 152, y1: 96, x2: 128, y2: 96, color: 'secondary', label: 'Tuck pelvis' },
        ],
        segments: [
          { pts: [[94, 146], [94, 102], [136, 100]], role: 'front-limb', width: 9 },
          { pts: [[136, 100], [172, 142], [214, 142]], role: 'secondary', width: 9 },
          { pts: [[136, 100], [136, 52]], role: 'primary', width: 12.5 },
          { pts: [[136, 58], [116, 82], [104, 96]], role: 'front-limb', width: 6.5 },
        ],
        joints: [
          { pt: [94, 102], tone: 'accent' },
          { pt: [136, 100], tone: 'secondary' },
        ],
        badge: 'Tuck tailbone first',
      },
      {
        label: 'Hip Flexor Stretch',
        cue: 'Glide forward just 1–2 inches keeping ribs stacked & back glute squeezed',
        head: { cx: 122, cy: 36, r: 9.5, look: [112, 36] },
        props: [
          { type: 'rect', x: 162, y: 141, w: 22, h: 7, color: 'muted' },
          { type: 'arrow', x1: 154, y1: 88, x2: 126, y2: 88, color: 'accent', label: 'Front-hip stretch' },
        ],
        segments: [
          { pts: [[94, 146], [88, 102], [122, 102]], role: 'front-limb', width: 9 },
          { pts: [[122, 102], [172, 142], [214, 142]], role: 'secondary', width: 9.5 },
          { pts: [[122, 102], [122, 52]], role: 'primary', width: 12.5 },
          { pts: [[122, 56], [122, 18]], role: 'front-limb', width: 6.5 },
        ],
        joints: [
          { pt: [88, 102], tone: 'accent' },
          { pt: [122, 102], tone: 'secondary' },
        ],
        badge: 'Zero low-back arch',
      },
    ],
  },

  'warrior-two': {
    id: 'warrior-two',
    viewLabel: 'Front-angle wide stance',
    frames: [
      {
        label: 'Warrior II Hold',
        cue: 'Front knee stacked over ankle, torso vertical, back outer foot anchored',
        head: { cx: 140, cy: 34, r: 9.5, look: [128, 34] },
        props: [
          { type: 'dashed', x1: 140, y1: 42, x2: 140, y2: 100, color: 'accent', label: 'Centered torso' },
          { type: 'dashed', x1: 90, y1: 96, x2: 90, y2: G, color: 'secondary' },
        ],
        segments: [
          { pts: [[140, 92], [178, 120], [198, 146], [208, 146]], role: 'back-limb', width: 8.5 },
          { pts: [[140, 92], [92, 98], [90, 146], [76, 146]], role: 'primary', width: 9.5 },
          { pts: [[140, 92], [140, 50]], role: 'primary', width: 13 },
          { pts: [[76, 54], [204, 54]], role: 'front-limb', width: 6.5 },
        ],
        joints: [
          { pt: [92, 98], tone: 'secondary' },
          { pt: [140, 92], tone: 'accent' },
        ],
        badge: 'Front knee tracks toe',
      },
    ],
  },

  triangle: {
    id: 'triangle',
    viewLabel: 'Front-plane lateral hinge',
    frames: [
      {
        label: 'Triangle Pose',
        cue: 'Hinge straight sideways; rest bottom hand LIGHTLY on shin — stacked shoulders',
        head: { cx: 88, cy: 62, r: 9, look: [90, 52] },
        props: [
          { type: 'dashed', x1: 100, y1: 20, x2: 100, y2: 120, color: 'secondary', label: 'Stacked arms' },
        ],
        segments: [
          { pts: [[144, 82], [186, 146], [198, 146]], role: 'back-limb', width: 8.5 },
          { pts: [[144, 82], [96, 146], [82, 146]], role: 'front-limb', width: 8.5 },
          { pts: [[144, 82], [100, 68]], role: 'primary', width: 12.5 },
          { pts: [[100, 68], [100, 118]], role: 'front-limb', width: 6.5 },
          { pts: [[100, 68], [100, 20]], role: 'secondary', width: 6.5 },
        ],
        joints: [
          { pt: [100, 68], tone: 'secondary' },
          { pt: [144, 82], tone: 'accent' },
        ],
        badge: '2% front micro-bend',
      },
    ],
  },

  chair: {
    id: 'chair',
    viewLabel: 'Side view · Neutral spine',
    frames: [
      {
        label: 'Chair Pose',
        cue: 'Sit hips BACK first — weight in heels, lower back neutral (not duck-butt)',
        head: { cx: 124, cy: 40, r: 9, look: [115, 36] },
        props: [
          { type: 'arrow', x1: 186, y1: 86, x2: 162, y2: 96, color: 'accent', label: 'Hips back' },
        ],
        segments: [
          { pts: [[132, 146], [122, 108], [160, 96]], role: 'primary', width: 9.5 },
          { pts: [[160, 96], [130, 52]], role: 'primary', width: 13 },
          { pts: [[130, 56], [96, 20]], role: 'secondary', width: 6.5 },
          { pts: [[118, 146], [138, 146]], role: 'front-limb', width: 7 },
        ],
        joints: [
          { pt: [122, 108], tone: 'secondary' },
          { pt: [160, 96], tone: 'accent' },
        ],
        badge: 'Weight in mid-foot',
      },
    ],
  },

  bridge: {
    id: 'bridge',
    viewLabel: 'Side view · Ramp alignment',
    frames: [
      {
        label: 'Rest Setup',
        cue: 'Feet hip-width & flat, fingertips nearly brush heels, eyes straight UP',
        head: { cx: 196, cy: 138, r: 9, look: [196, 128] },
        segments: [
          { pts: [[78, 146], [94, 96], [134, 140]], role: 'front-limb', width: 9 },
          { pts: [[134, 140], [182, 140]], role: 'primary', width: 12.5 },
          { pts: [[176, 144], [120, 144]], role: 'back-limb', width: 6 },
        ],
        joints: [{ pt: [94, 96], tone: 'neutral' }, { pt: [134, 140], tone: 'accent' }],
        badge: 'Never turn neck',
      },
      {
        label: 'Bridge Lift',
        cue: 'Press heels down, squeeze glutes until knees → hips → shoulders form a ramp',
        head: { cx: 196, cy: 138, r: 9, look: [196, 128] },
        props: [
          { type: 'dashed', x1: 88, y1: 88, x2: 184, y2: 134, color: 'accent', label: 'Straight ramp' },
          { type: 'arrow', x1: 128, y1: 132, x2: 128, y2: 112, color: 'secondary', label: 'Glutes drive' },
        ],
        segments: [
          { pts: [[82, 146], [88, 92]], role: 'front-limb', width: 8.5 },
          { pts: [[88, 92], [132, 112], [182, 138]], role: 'primary', width: 13 },
          { pts: [[176, 144], [120, 144]], role: 'back-limb', width: 6 },
        ],
        joints: [
          { pt: [132, 112], tone: 'secondary' },
          { pt: [88, 92], tone: 'accent' },
        ],
        badge: 'Hold 2s squeezing glutes',
      },
    ],
  },

  malasana: {
    id: 'malasana',
    viewLabel: 'Front-facing hip view',
    frames: [
      {
        label: 'Deep Squat Hold',
        cue: 'Toes out 20–30° · Elbows gently press knees wide · Chest lifts tall',
        head: { cx: 140, cy: 48, r: 9.5, look: [140, 47] },
        props: [
          { type: 'rect', x: 94, y: 141, w: 24, h: 7, color: 'muted', label: 'Heel lift OK' },
          { type: 'rect', x: 162, y: 141, w: 24, h: 7, color: 'muted' },
        ],
        segments: [
          { pts: [[106, 141], [94, 98], [140, 118]], role: 'front-limb', width: 9 },
          { pts: [[174, 141], [186, 98], [140, 118]], role: 'front-limb', width: 9 },
          { pts: [[140, 118], [140, 66]], role: 'primary', width: 13.5 },
          { pts: [[140, 74], [106, 94], [140, 86], [174, 94], [140, 74]], role: 'secondary', width: 6 },
        ],
        joints: [
          { pt: [140, 118], tone: 'accent' },
          { pt: [94, 98], tone: 'secondary' },
          { pt: [186, 98], tone: 'secondary' },
        ],
        badge: 'Towel under heels OK',
      },
    ],
  },

  // =========================================================================
  // CALISTHENICS (14 distinct anatomical movement specs)
  // =========================================================================
  'wall-pushup': {
    id: 'wall-pushup',
    viewLabel: 'Side view · Wall leverage',
    frames: [
      {
        label: 'Top (Start)',
        cue: 'Rigid body angled against wall — arms extended at chest height',
        head: { cx: 108, cy: 40, r: 9, look: [98, 40] },
        props: [{ type: 'rect', x: 56, y: 20, w: 10, h: 128, color: 'muted' }],
        segments: [
          { pts: [[116, 54], [150, 100], [182, 146]], role: 'primary', width: 12 },
          { pts: [[120, 62], [68, 66]], role: 'front-limb', width: 7.5 },
        ],
        joints: [{ pt: [120, 62], tone: 'secondary' }, { pt: [150, 100], tone: 'accent' }],
        badge: 'Level 1 · Easiest',
      },
      {
        label: 'Bottom (Wall Tap)',
        cue: 'Elbows angle 45° back — lower chest smoothly toward wall',
        head: { cx: 88, cy: 46, r: 9, look: [78, 46] },
        props: [{ type: 'rect', x: 56, y: 20, w: 10, h: 128, color: 'muted' }],
        segments: [
          { pts: [[98, 60], [140, 104], [182, 146]], role: 'primary', width: 12 },
          { pts: [[102, 68], [100, 82], [68, 66]], role: 'secondary', width: 7.5 },
        ],
        joints: [{ pt: [100, 82], tone: 'secondary' }, { pt: [140, 104], tone: 'accent' }],
        badge: 'Pause 1s · Press out',
      },
    ],
  },

  'incline-pushup': {
    id: 'incline-pushup',
    viewLabel: 'Side view · Elevated edge',
    frames: [
      {
        label: 'Top (Plank)',
        cue: 'Hands on sturdy table/counter — rigid line from head to heels',
        head: { cx: 82, cy: 52, r: 9, look: [74, 58] },
        props: [{ type: 'rect', x: 34, y: 92, w: 54, h: 56, color: 'muted', label: 'Sturdy surface' }],
        segments: [
          { pts: [[94, 66], [148, 104], [202, 146]], role: 'primary', width: 12 },
          { pts: [[96, 72], [80, 92]], role: 'front-limb', width: 7.5 },
        ],
        joints: [{ pt: [96, 72], tone: 'secondary' }, { pt: [148, 104], tone: 'accent' }],
        badge: 'Lower edge = harder',
      },
      {
        label: 'Bottom (Chest Touch)',
        cue: 'Touch lower chest cleanly to edge — zero hip sag',
        head: { cx: 70, cy: 70, r: 9, look: [62, 76] },
        props: [{ type: 'rect', x: 34, y: 92, w: 54, h: 56, color: 'muted' }],
        segments: [
          { pts: [[82, 84], [142, 115], [202, 146]], role: 'primary', width: 12 },
          { pts: [[84, 88], [100, 98], [80, 92]], role: 'secondary', width: 7.5 },
        ],
        joints: [{ pt: [100, 98], tone: 'secondary' }],
        badge: 'Elbows 45°',
      },
    ],
  },

  'knee-pushup': {
    id: 'knee-pushup',
    viewLabel: 'Side view · Straight knee-to-head line',
    frames: [
      {
        label: 'Top (Strict)',
        cue: 'Straight line from HEAD → HIPS → KNEES (do NOT sit hips back)',
        head: { cx: 66, cy: 84, r: 9, look: [56, 92] },
        props: [
          { type: 'rect', x: 170, y: 141, w: 24, h: 7, color: 'muted', label: 'Knee pad' },
          { type: 'dashed', x1: 78, y1: 78, x2: 184, y2: 130, color: 'accent', label: 'No hip hinge' },
        ],
        segments: [
          { pts: [[82, 92], [82, 146]], role: 'front-limb', width: 7.5 },
          { pts: [[82, 92], [132, 118], [182, 141], [218, 134]], role: 'primary', width: 12 },
        ],
        joints: [{ pt: [132, 118], tone: 'accent' }],
        badge: 'Hips locked forward',
      },
      {
        label: 'Bottom (Chest Down)',
        cue: 'Chest grazes floor between hands — hips & chest move together',
        head: { cx: 62, cy: 118, r: 9, look: [54, 126] },
        props: [{ type: 'rect', x: 170, y: 141, w: 24, h: 7, color: 'muted' }],
        segments: [
          { pts: [[78, 124], [98, 114], [82, 146]], role: 'secondary', width: 7.5 },
          { pts: [[78, 124], [132, 133], [182, 141], [218, 136]], role: 'primary', width: 12 },
        ],
        joints: [{ pt: [98, 114], tone: 'secondary' }],
        badge: 'Full chest-to-floor',
      },
    ],
  },

  pushup: {
    id: 'pushup',
    viewLabel: 'Side view · Full push-up',
    frames: [
      {
        label: 'Top (Lockout)',
        cue: 'Screw hands outward · Squeeze glutes · Push upper back slightly up',
        head: { cx: 66, cy: 84, r: 9, look: [56, 92] },
        props: [{ type: 'dashed', x1: 78, y1: 76, x2: 214, y2: 126, color: 'accent', label: 'Rigid plank' }],
        segments: [
          { pts: [[82, 92], [82, 146], [70, 146]], role: 'front-limb', width: 7.5 },
          { pts: [[82, 92], [150, 116], [216, 138], [216, 147]], role: 'primary', width: 12 },
        ],
        joints: [{ pt: [82, 92], tone: 'secondary' }, { pt: [150, 116], tone: 'accent' }],
        badge: 'Top · Protract',
      },
      {
        label: 'Bottom (Hover)',
        cue: 'Lower 3s until chest lightly kisses mat — elbows 45°, neutral neck',
        head: { cx: 62, cy: 118, r: 9, look: [54, 128] },
        props: [{ type: 'dashed', x1: 74, y1: 112, x2: 214, y2: 130, color: 'good', label: 'Same plane' }],
        segments: [
          { pts: [[78, 124], [102, 114], [82, 146]], role: 'secondary', width: 7.5 },
          { pts: [[78, 124], [148, 132], [216, 140], [216, 147]], role: 'primary', width: 12 },
        ],
        joints: [{ pt: [102, 114], tone: 'secondary' }],
        badge: 'Bottom · Pause 1s',
      },
    ],
  },

  'diamond-pushup': {
    id: 'diamond-pushup',
    viewLabel: 'Side + hand-width view',
    frames: [
      {
        label: 'Close-Grip Top',
        cue: 'Hands narrow under sternum (2–4 in gap OK if wrists feel tight)',
        head: { cx: 66, cy: 84, r: 9, look: [56, 92] },
        props: [{ type: 'circle', cx: 88, cy: 146, r: 8, color: 'secondary', label: 'Narrow base' }],
        segments: [
          { pts: [[82, 92], [88, 146]], role: 'secondary', width: 8 },
          { pts: [[82, 92], [150, 116], [216, 138], [216, 147]], role: 'primary', width: 12 },
        ],
        joints: [{ pt: [88, 146], tone: 'secondary' }],
        badge: 'Tricep focus',
      },
      {
        label: 'Bottom (Elbows In)',
        cue: 'Elbows sweep snugly back past ribs — touch lower chest to hands',
        head: { cx: 62, cy: 118, r: 9, look: [54, 128] },
        segments: [
          { pts: [[78, 124], [108, 110], [88, 146]], role: 'secondary', width: 8 },
          { pts: [[78, 124], [148, 132], [216, 140], [216, 147]], role: 'primary', width: 12 },
        ],
        joints: [{ pt: [108, 110], tone: 'secondary' }],
        badge: 'Elbows hugged tight',
      },
    ],
  },

  'archer-pushup': {
    id: 'archer-pushup',
    viewLabel: 'Front view · Asymmetric load',
    frames: [
      {
        label: 'Wide Start',
        cue: 'Hands 1.5× shoulder width — shoulders square & hips level',
        head: { cx: 140, cy: 52, r: 9.5, look: [140, 52] },
        segments: [
          { pts: [[140, 68], [140, 108]], role: 'primary', width: 13 },
          { pts: [[140, 108], [126, 144]], role: 'back-limb', width: 8 },
          { pts: [[140, 108], [154, 144]], role: 'back-limb', width: 8 },
          { pts: [[140, 72], [86, 100], [64, 144]], role: 'secondary', width: 7 },
          { pts: [[140, 72], [194, 100], [216, 144]], role: 'front-limb', width: 7 },
        ],
        joints: [{ pt: [140, 72], tone: 'accent' }],
        badge: 'Wide tripod setup',
      },
      {
        label: 'Shift Left (80% Load)',
        cue: 'Lower chest directly over working hand while opposite arm stays straight',
        head: { cx: 92, cy: 84, r: 9.5, look: [92, 92] },
        props: [{ type: 'arrow', x1: 140, y1: 68, x2: 96, y2: 68, color: 'secondary', label: '80% weight' }],
        segments: [
          { pts: [[94, 96], [134, 114]], role: 'primary', width: 13 },
          { pts: [[134, 114], [128, 144]], role: 'back-limb', width: 8 },
          { pts: [[134, 114], [156, 144]], role: 'back-limb', width: 8 },
          { pts: [[92, 100], [72, 118], [64, 144]], role: 'secondary', width: 8 },
          { pts: [[98, 100], [216, 144]], role: 'front-limb', width: 6.5 },
        ],
        joints: [{ pt: [64, 144], tone: 'secondary' }],
        badge: 'Pause 1s on working side',
      },
    ],
  },

  'pike-hold': {
    id: 'pike-hold',
    viewLabel: 'Side view · Overhead support',
    frames: [
      {
        label: 'Active Pike Hold',
        cue: 'Steeper V-shape — push vigorously away from floor through armpits',
        head: { cx: 96, cy: 86, r: 9, look: [110, 96] },
        props: [
          { type: 'arrow', x1: 102, y1: 58, x2: 120, y2: 40, color: 'secondary', label: 'Push tall' },
        ],
        segments: [
          { pts: [[144, 34], [176, 86], [190, 146]], role: 'front-limb', width: 8.5 },
          { pts: [[84, 146], [112, 90], [144, 34]], role: 'primary', width: 12 },
        ],
        joints: [{ pt: [144, 34], tone: 'accent' }, { pt: [112, 90], tone: 'secondary' }],
        badge: 'Active shoulders',
      },
    ],
  },

  'pike-pushup': {
    id: 'pike-pushup',
    viewLabel: 'Side view · Forward tripod path',
    frames: [
      {
        label: 'Top (Inverted V)',
        cue: 'Hips high, ears aligned between upper arms',
        head: { cx: 96, cy: 82, r: 9, look: [108, 94] },
        props: [{ type: 'circle', cx: 52, cy: 144, r: 4, color: 'secondary', label: 'Head target' }],
        segments: [
          { pts: [[144, 34], [178, 92], [194, 146]], role: 'front-limb', width: 8.5 },
          { pts: [[86, 146], [112, 90], [144, 34]], role: 'primary', width: 12 },
        ],
        joints: [{ pt: [144, 34], tone: 'accent' }],
        badge: 'Start straight arms',
      },
      {
        label: 'Bottom (Triangle)',
        cue: 'Shift head FORWARD ahead of hands to form a tripod — NOT between hands!',
        head: { cx: 54, cy: 132, r: 9, look: [54, 142] },
        props: [
          { type: 'dashed', x1: 86, y1: 144, x2: 54, y2: 144, color: 'secondary', label: 'Forward!' },
        ],
        segments: [
          { pts: [[138, 48], [178, 96], [194, 146]], role: 'front-limb', width: 8.5 },
          { pts: [[86, 146], [108, 106], [76, 114], [138, 48]], role: 'primary', width: 11.5 },
        ],
        joints: [{ pt: [108, 106], tone: 'secondary' }, { pt: [54, 132], tone: 'accent' }],
        badge: 'Hairline ahead of palms',
      },
    ],
  },

  'elevated-pike': {
    id: 'elevated-pike',
    viewLabel: 'Side view · Feet elevated',
    frames: [
      {
        label: 'Elevated Setup',
        cue: 'Feet on sturdy chair/bed so torso approaches vertical overhead press',
        head: { cx: 100, cy: 96, r: 9, look: [110, 100] },
        props: [{ type: 'rect', x: 184, y: 98, w: 56, h: 50, color: 'muted', label: 'Chair / Bed' }],
        segments: [
          { pts: [[102, 146], [102, 92], [114, 48]], role: 'primary', width: 12 },
          { pts: [[114, 48], [164, 72], [202, 98]], role: 'front-limb', width: 8.5 },
        ],
        joints: [{ pt: [114, 48], tone: 'accent' }],
        badge: 'Near-vertical press',
      },
    ],
  },

  'wall-handstand': {
    id: 'wall-handstand',
    viewLabel: 'Side view · Chest-to-wall',
    frames: [
      {
        label: 'Hollow Hold',
        cue: 'Hands 6–12 in from wall · Squeeze glutes · Push tall through shoulders',
        head: { cx: 106, cy: 118, r: 8.5, look: [98, 120] },
        props: [
          { type: 'rect', x: 72, y: 14, w: 10, h: 134, color: 'muted' },
          { type: 'dashed', x1: 104, y1: 18, x2: 104, y2: G, color: 'accent', label: 'Stacked line' },
        ],
        segments: [
          { pts: [[104, 146], [104, 96], [100, 56], [90, 22]], role: 'primary', width: 11.5 },
        ],
        joints: [{ pt: [104, 96], tone: 'secondary' }, { pt: [100, 56], tone: 'accent' }],
        badge: 'No banana arch',
      },
    ],
  },

  'prone-ytw': {
    id: 'prone-ytw',
    viewLabel: 'Top-down back view · Thumbs UP',
    frames: [
      {
        label: 'Y-Raise',
        cue: 'Arms 45° overhead — thumbs UP — lift 2–4 in using lower traps',
        head: { cx: 140, cy: 52, r: 9.5 },
        segments: [
          { pts: [[124, 68], [156, 68], [152, 114], [128, 114], [124, 68]], role: 'body', width: 6 },
          { pts: [[128, 70], [88, 30]], role: 'primary', width: 8 },
          { pts: [[152, 70], [192, 30]], role: 'primary', width: 8 },
          { pts: [[132, 114], [130, 146]], role: 'back-limb', width: 8 },
          { pts: [[148, 114], [150, 146]], role: 'back-limb', width: 8 },
        ],
        joints: [{ pt: [88, 30], tone: 'secondary' }, { pt: [192, 30], tone: 'secondary' }],
        badge: 'Y · Lower traps',
      },
      {
        label: 'W-Squeeze',
        cue: 'Pull elbows down toward hips & squeeze shoulder blades firmly together',
        head: { cx: 140, cy: 52, r: 9.5 },
        props: [
          { type: 'arrow', x1: 118, y1: 86, x2: 132, y2: 86, color: 'secondary' },
          { type: 'arrow', x1: 162, y1: 86, x2: 148, y2: 86, color: 'secondary' },
        ],
        segments: [
          { pts: [[124, 68], [156, 68], [152, 114], [128, 114], [124, 68]], role: 'body', width: 6 },
          { pts: [[128, 70], [92, 86], [76, 48]], role: 'primary', width: 8 },
          { pts: [[152, 70], [188, 86], [204, 48]], role: 'primary', width: 8 },
          { pts: [[132, 114], [130, 146]], role: 'back-limb', width: 8 },
          { pts: [[148, 114], [150, 146]], role: 'back-limb', width: 8 },
        ],
        joints: [{ pt: [92, 86], tone: 'accent' }, { pt: [188, 86], tone: 'accent' }],
        badge: 'W · External rotation',
      },
    ],
  },

  'snow-angel': {
    id: 'snow-angel',
    viewLabel: 'Top-down · Hover arms 2 in off floor',
    frames: [
      {
        label: 'Arms Overhead',
        cue: 'Palms down, chin tucked — hover arms 2 inches off mat',
        head: { cx: 140, cy: 52, r: 9.5 },
        props: [
          { type: 'curve', d: 'M98 32 Q62 78 96 122', color: 'accent' },
          { type: 'curve', d: 'M182 32 Q218 78 184 122', color: 'accent' },
        ],
        segments: [
          { pts: [[126, 68], [154, 68], [152, 116], [128, 116], [126, 68]], role: 'body', width: 6 },
          { pts: [[128, 70], [110, 26]], role: 'primary', width: 7.5 },
          { pts: [[152, 70], [170, 26]], role: 'primary', width: 7.5 },
        ],
        badge: 'Zero floor touch',
      },
      {
        label: 'Sweep to Hips',
        cue: 'Rotate palms UP near hips & pinch shoulder blades hard for 2s',
        head: { cx: 140, cy: 52, r: 9.5 },
        segments: [
          { pts: [[126, 68], [154, 68], [152, 116], [128, 116], [126, 68]], role: 'body', width: 6 },
          { pts: [[128, 70], [104, 118]], role: 'secondary', width: 8 },
          { pts: [[152, 70], [176, 118]], role: 'secondary', width: 8 },
        ],
        badge: 'Palms UP · Squeeze',
      },
    ],
  },

  'towel-pull': {
    id: 'towel-pull',
    viewLabel: 'Top-down · Towel tension drill',
    frames: [
      {
        label: 'Pull & Hold',
        cue: 'Try to RIP the towel outward while pulling elbows into back pockets',
        head: { cx: 140, cy: 58, r: 9.5 },
        props: [
          { type: 'line', x1: 78, y1: 30, x2: 202, y2: 30, color: 'secondary', label: 'Taut towel' },
          { type: 'arrow', x1: 118, y1: 22, x2: 88, y2: 22, color: 'accent' },
          { type: 'arrow', x1: 162, y1: 22, x2: 192, y2: 22, color: 'accent' },
        ],
        segments: [
          { pts: [[126, 72], [154, 72], [152, 120], [128, 120], [126, 72]], role: 'body', width: 6 },
          { pts: [[128, 74], [94, 66], [84, 30]], role: 'primary', width: 8 },
          { pts: [[152, 74], [186, 66], [196, 30]], role: 'primary', width: 8 },
        ],
        badge: 'Max isometric pull',
      },
    ],
  },

  'prone-cobra': {
    id: 'prone-cobra',
    viewLabel: 'Side view · Upper-back endurance',
    frames: [
      {
        label: 'Active Hover Hold',
        cue: 'Chest 2–4 in off mat, thumbs rotated outward, eyes straight down',
        head: { cx: 70, cy: 108, r: 9, look: [66, 120] },
        props: [{ type: 'arrow', x1: 96, y1: 120, x2: 96, y2: 94, color: 'accent', label: 'Upper back lifts' }],
        segments: [
          { pts: [[142, 140], [220, 144]], role: 'front-limb', width: 9 },
          { pts: [[142, 140], [108, 134], [80, 118]], role: 'primary', width: 12.5 },
          { pts: [[84, 120], [136, 126]], role: 'secondary', width: 6.5 },
        ],
        joints: [{ pt: [80, 118], tone: 'secondary' }],
        badge: 'Long neutral neck',
      },
    ],
  },

  'assisted-squat': {
    id: 'assisted-squat',
    viewLabel: 'Side view · Doorframe support',
    frames: [
      {
        label: 'Supported Bottom',
        cue: 'Hold frame lightly with fingertips while learning full deep squat balance',
        head: { cx: 132, cy: 62, r: 9.5, look: [122, 62] },
        props: [{ type: 'rect', x: 64, y: 18, w: 8, h: 130, color: 'muted', label: 'Doorframe' }],
        segments: [
          { pts: [[112, 146], [96, 106], [148, 112]], role: 'primary', width: 9.5 },
          { pts: [[148, 112], [130, 72]], role: 'primary', width: 12.5 },
          { pts: [[126, 78], [74, 82]], role: 'secondary', width: 6.5 },
        ],
        joints: [{ pt: [148, 112], tone: 'accent' }],
        badge: 'Full heel contact',
      },
    ],
  },

  squat: {
    id: 'squat',
    viewLabel: 'Side view · Full depth squat',
    frames: [
      {
        label: 'Top (Brace)',
        cue: 'Feet slightly wider than hips, toes out 15–30°, light abs brace',
        head: { cx: 140, cy: 30, r: 9.5, look: [130, 30] },
        segments: [
          { pts: [[140, 96], [140, 146], [126, 146]], role: 'front-limb', width: 9 },
          { pts: [[140, 44], [140, 96]], role: 'primary', width: 13 },
          { pts: [[140, 50], [140, 82]], role: 'front-limb', width: 6.5 },
        ],
        badge: 'Start · Brace ribs',
      },
      {
        label: 'Bottom (Below Parallel)',
        cue: 'Sit hip crease BELOW knees · Whole foot flat · Reach arms forward',
        head: { cx: 134, cy: 62, r: 9.5, look: [122, 62] },
        props: [{ type: 'dashed', x1: 80, y1: 108, x2: 196, y2: 108, color: 'good', label: 'Parallel line' }],
        segments: [
          { pts: [[112, 146], [96, 108], [150, 116]], role: 'primary', width: 9.5 },
          { pts: [[150, 116], [134, 72]], role: 'primary', width: 13 },
          { pts: [[128, 76], [84, 78]], role: 'secondary', width: 6.5 },
          { pts: [[102, 146], [124, 146]], role: 'front-limb', width: 7 },
        ],
        joints: [
          { pt: [96, 108], tone: 'secondary' },
          { pt: [150, 116], tone: 'accent' },
        ],
        badge: 'Pause 1s · Drive up',
      },
    ],
  },

  'split-squat': {
    id: 'split-squat',
    viewLabel: 'Side view · Train-track stance',
    frames: [
      {
        label: 'Top Stance',
        cue: 'Stand hip-width left-to-right (train tracks, NOT a tightrope)',
        head: { cx: 130, cy: 30, r: 9, look: [120, 30] },
        segments: [
          { pts: [[130, 86], [104, 114], [102, 146]], role: 'primary', width: 9 },
          { pts: [[130, 86], [168, 116], [182, 146]], role: 'back-limb', width: 8.5 },
          { pts: [[130, 86], [130, 44]], role: 'primary', width: 12.5 },
        ],
        badge: 'Start tall',
      },
      {
        label: 'Bottom Kiss',
        cue: 'Drop back knee straight down to softly kiss mat — 75% weight on front leg',
        head: { cx: 122, cy: 48, r: 9, look: [112, 48] },
        segments: [
          { pts: [[126, 100], [92, 102], [94, 146]], role: 'primary', width: 9.5 },
          { pts: [[126, 100], [150, 142], [188, 144]], role: 'back-limb', width: 8.5 },
          { pts: [[126, 100], [122, 60]], role: 'primary', width: 12.5 },
        ],
        joints: [{ pt: [92, 102], tone: 'secondary' }, { pt: [150, 142], tone: 'accent' }],
        badge: 'Vertical front shin',
      },
    ],
  },

  'single-leg-bridge': {
    id: 'single-leg-bridge',
    viewLabel: 'Side view · Level pelvis',
    frames: [
      {
        label: 'Single-Leg Lift',
        cue: 'Drive ONE heel down while keeping BOTH hip bones perfectly level',
        head: { cx: 196, cy: 138, r: 9, look: [196, 128] },
        props: [{ type: 'dashed', x1: 88, y1: 88, x2: 184, y2: 134, color: 'accent' }],
        segments: [
          { pts: [[82, 146], [88, 92]], role: 'primary', width: 9 },
          { pts: [[88, 92], [132, 112], [182, 138]], role: 'primary', width: 13 },
          { pts: [[132, 112], [128, 72], [100, 60]], role: 'secondary', width: 7.5 },
        ],
        joints: [{ pt: [132, 112], tone: 'secondary' }],
        badge: '2s glute squeeze',
      },
    ],
  },

  'bulgarian-split': {
    id: 'bulgarian-split',
    viewLabel: 'Side view · Rear foot elevated',
    frames: [
      {
        label: 'Deep Control',
        cue: 'Rear foot rests lightly on chair/sofa — front leg does 90% of work',
        head: { cx: 112, cy: 48, r: 9, look: [102, 50] },
        props: [{ type: 'rect', x: 186, y: 102, w: 56, h: 46, color: 'muted', label: 'Chair / Sofa' }],
        segments: [
          { pts: [[126, 98], [86, 102], [86, 146]], role: 'primary', width: 9.5 },
          { pts: [[126, 98], [164, 116], [198, 102]], role: 'back-limb', width: 8 },
          { pts: [[126, 98], [116, 58]], role: 'primary', width: 12.5 },
        ],
        joints: [{ pt: [86, 102], tone: 'secondary' }, { pt: [126, 98], tone: 'accent' }],
        badge: 'King of zero-gear legs',
      },
    ],
  },

  pistol: {
    id: 'pistol',
    viewLabel: 'Side view · Single-leg squat',
    frames: [
      {
        label: 'Full Pistol',
        cue: 'Reach arms forward for counterbalance; lower smoothly with zero crash',
        head: { cx: 128, cy: 60, r: 9, look: [118, 60] },
        segments: [
          { pts: [[126, 146], [114, 106], [154, 118]], role: 'primary', width: 9.5 },
          { pts: [[154, 118], [64, 108]], role: 'secondary', width: 8.5 },
          { pts: [[154, 118], [130, 72]], role: 'primary', width: 12.5 },
          { pts: [[128, 76], [76, 76]], role: 'front-limb', width: 6.5 },
        ],
        joints: [{ pt: [114, 106], tone: 'secondary' }, { pt: [154, 118], tone: 'accent' }],
        badge: 'Use doorframe to learn',
      },
    ],
  },

  'dead-bug': {
    id: 'dead-bug',
    viewLabel: 'Side view · Lower back glued flat',
    frames: [
      {
        label: 'Start (90/90)',
        cue: 'Arms straight up, knees over hips — PRESS lower back flat to mat',
        head: { cx: 78, cy: 132, r: 8.5, look: [78, 122] },
        props: [{ type: 'dashed', x1: 96, y1: 146, x2: 162, y2: 146, color: 'good', label: 'No gap!' }],
        segments: [
          { pts: [[94, 138], [164, 138]], role: 'primary', width: 12.5 },
          { pts: [[102, 134], [102, 82]], role: 'front-limb', width: 6.5 },
          { pts: [[164, 134], [164, 92], [200, 92]], role: 'front-limb', width: 8.5 },
        ],
        joints: [{ pt: [130, 138], tone: 'accent' }],
        badge: 'Zero low-back arch',
      },
      {
        label: 'Extend Opposite',
        cue: 'Exhale & extend opposite arm + leg — stop BEFORE low back lifts',
        head: { cx: 78, cy: 132, r: 8.5, look: [78, 122] },
        props: [{ type: 'dashed', x1: 96, y1: 146, x2: 162, y2: 146, color: 'good', label: 'Still flat!' }],
        segments: [
          { pts: [[94, 138], [164, 138]], role: 'primary', width: 12.5 },
          { pts: [[102, 134], [48, 118]], role: 'secondary', width: 6.5 },
          { pts: [[164, 134], [228, 118]], role: 'secondary', width: 8.5 },
        ],
        joints: [{ pt: [130, 138], tone: 'accent' }],
        badge: 'Slow 3s out & back',
      },
    ],
  },

  'forearm-plank': {
    id: 'forearm-plank',
    viewLabel: 'Side view · Hard-style tension',
    frames: [
      {
        label: 'Hard-Style Plank',
        cue: 'Elbows under shoulders · Pull elbows toward toes isometrically',
        head: { cx: 66, cy: 102, r: 9, look: [56, 112] },
        props: [
          { type: 'arrow', x1: 88, y1: 136, x2: 126, y2: 136, color: 'secondary', label: 'Pull in' },
          { type: 'arrow', x1: 204, y1: 136, x2: 166, y2: 136, color: 'secondary' },
        ],
        segments: [
          { pts: [[86, 110], [86, 144], [60, 144]], role: 'front-limb', width: 7.5 },
          { pts: [[86, 110], [150, 122], [216, 138], [216, 147]], role: 'primary', width: 12 },
        ],
        joints: [{ pt: [150, 122], tone: 'accent' }],
        badge: 'Intense 30–45s beats 3m',
      },
    ],
  },

  'hollow-body': {
    id: 'hollow-body',
    viewLabel: 'Side view · Banana / dish shape',
    frames: [
      {
        label: 'Tuck (Start)',
        cue: 'Peel shoulder blades off mat while keeping lower back pressed firmly down',
        head: { cx: 80, cy: 118, r: 8.5, look: [92, 110] },
        segments: [
          { pts: [[94, 126], [116, 140], [160, 140]], role: 'primary', width: 12.5 },
          { pts: [[160, 136], [174, 102], [202, 106]], role: 'front-limb', width: 8.5 },
          { pts: [[100, 128], [136, 118]], role: 'secondary', width: 6 },
        ],
        joints: [{ pt: [134, 140], tone: 'accent' }],
        badge: 'Easier · Tuck',
      },
      {
        label: 'Full Hollow Hold',
        cue: 'Extend straight legs low & arms overhead ONLY while low back stays flat',
        head: { cx: 82, cy: 118, r: 8.5, look: [96, 112] },
        props: [{ type: 'dashed', x1: 110, y1: 146, x2: 162, y2: 146, color: 'good', label: 'Flat back' }],
        segments: [
          { pts: [[94, 124], [118, 140], [160, 140]], role: 'primary', width: 12.5 },
          { pts: [[160, 140], [228, 116]], role: 'secondary', width: 8.5 },
          { pts: [[96, 122], [44, 100]], role: 'secondary', width: 6.5 },
        ],
        joints: [{ pt: [136, 140], tone: 'accent' }],
        badge: 'Gold-standard core',
      },
    ],
  },

  'leg-raise': {
    id: 'leg-raise',
    viewLabel: 'Side view · Slow 3s descent',
    frames: [
      {
        label: 'Top (90°)',
        cue: 'Exhale & lift straight legs up — gently curl tailbone 1 in off mat',
        head: { cx: 74, cy: 132, r: 8.5, look: [74, 120] },
        segments: [
          { pts: [[92, 138], [162, 138]], role: 'primary', width: 12 },
          { pts: [[162, 138], [168, 64]], role: 'secondary', width: 9 },
          { pts: [[102, 140], [148, 144]], role: 'back-limb', width: 6 },
        ],
        badge: 'Control top curl',
      },
      {
        label: 'Bottom (Hover)',
        cue: 'Lower 3 full seconds & hover 2 in off floor — NO swinging or arching',
        head: { cx: 74, cy: 132, r: 8.5, look: [74, 120] },
        props: [{ type: 'dashed', x1: 96, y1: 146, x2: 162, y2: 146, color: 'good', label: 'Back glued' }],
        segments: [
          { pts: [[92, 138], [162, 138]], role: 'primary', width: 12 },
          { pts: [[162, 138], [232, 132]], role: 'secondary', width: 9 },
          { pts: [[102, 140], [148, 144]], role: 'back-limb', width: 6 },
        ],
        badge: 'Bend knees if back arches',
      },
    ],
  },

  'bird-dog': {
    id: 'bird-dog',
    viewLabel: 'Side view · Anti-rotation spine',
    frames: [
      {
        label: 'All-Fours Start',
        cue: 'Flat neutral tabletop spine — imagine a full cup of water on your back',
        head: { cx: 80, cy: 84, r: 9, look: [76, 98] },
        props: [{ type: 'rect', x: 134, y: 78, w: 12, h: 12, color: 'secondary', label: 'Water cup' }],
        segments: [
          { pts: [[96, 96], [96, 146]], role: 'front-limb', width: 7.5 },
          { pts: [[182, 96], [182, 146], [208, 146]], role: 'front-limb', width: 8.5 },
          { pts: [[96, 96], [182, 96]], role: 'primary', width: 12 },
        ],
        badge: 'Neutral spine',
      },
      {
        label: 'Reach & Hold 3s',
        cue: 'Reach hand forward & drive heel STRAIGHT back (hip height, don’t arch!)',
        head: { cx: 80, cy: 84, r: 9, look: [76, 98] },
        props: [{ type: 'dashed', x1: 42, y1: 96, x2: 238, y2: 96, color: 'accent', label: 'One flat line' }],
        segments: [
          { pts: [[96, 96], [96, 146]], role: 'front-limb', width: 7.5 },
          { pts: [[182, 96], [182, 146], [208, 146]], role: 'back-limb', width: 8.5 },
          { pts: [[96, 96], [182, 96]], role: 'primary', width: 12 },
          { pts: [[96, 94], [44, 94]], role: 'secondary', width: 6.5 },
          { pts: [[182, 96], [238, 96]], role: 'secondary', width: 8.5 },
        ],
        joints: [{ pt: [140, 96], tone: 'accent' }],
        badge: 'Hold 3s · Zero sway',
      },
    ],
  },

  'table-bridge': {
    id: 'table-bridge',
    viewLabel: 'Side view · Reverse table opener',
    frames: [
      {
        label: 'Reverse Table Hold',
        cue: 'Drive hips up flat · Open collarbones · Chin softly tucked',
        head: { cx: 194, cy: 82, r: 9, look: [188, 70] },
        props: [{ type: 'dashed', x1: 88, y1: 86, x2: 184, y2: 86, color: 'accent', label: 'Flat table' }],
        segments: [
          { pts: [[86, 146], [88, 92]], role: 'front-limb', width: 8.5 },
          { pts: [[184, 92], [188, 146]], role: 'front-limb', width: 7.5 },
          { pts: [[88, 92], [184, 92]], role: 'primary', width: 13 },
        ],
        joints: [{ pt: [136, 92], tone: 'accent' }, { pt: [184, 92], tone: 'secondary' }],
        badge: 'Chest + glutes active',
      },
    ],
  },
};

export function getFigureSpec(id: string): ExerciseFigureSpec {
  return EXERCISE_FIGURES[id] ?? EXERCISE_FIGURES.mountain;
}
