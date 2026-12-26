export type PoseDiagramId =
  | 'mountain'
  | 'downward-dog'
  | 'cat-cow'
  | 'plank'
  | 'cobra'
  | 'childs-pose'
  | 'warrior-two'
  | 'triangle'
  | 'low-lunge'
  | 'bridge'
  | 'malasana'
  | 'chair';

export interface YogaPose {
  id: string;
  name: string;
  sanskrit: string;
  category: 'Foundation' | 'Mobility' | 'Strength' | 'Recovery';
  level: 'Beginner' | 'Foundational' | 'All Levels';
  hold: string;
  breathCue: string;
  diagram: PoseDiagramId;
  targetArea: string[];
  howItHelps: string;
  howItIsBuilt: string;
  prerequisites: string;
  setupCues: string[];
  feelItHere: string;
  commonTraps: { mistake: string; fix: string }[];
  regression: string;
  progression: string;
  sourceRef: string;
}

export interface YogaFlow {
  id: string;
  title: string;
  duration: string;
  focus: string;
  steps: { pose: string; time: string; cue: string }[];
}

export interface BookChapter {
  num: string;
  title: string;
  meta: string;
  summary: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    body: string;
    bullets?: string[];
    callout?: { label: string; tone: 'hint' | 'trap' | 'accent'; text: string };
  }[];
}

export const YOGA_POSES: YogaPose[] = [
  {
    id: 'mountain',
    name: 'Mountain Pose',
    sanskrit: 'Tadasana',
    category: 'Foundation',
    level: 'All Levels',
    hold: '30–60s (5–8 breaths)',
    breathCue: 'Slow nasal inhale expanding lower ribs; steady exhale dropping shoulders.',
    diagram: 'mountain',
    targetArea: ['Postural stack', 'Core bracing', 'Foot tripod'],
    howItHelps:
      'Teaches your body what effortless upright posture actually feels like — reducing daily neck strain, slouching, and lower-back fatigue while standing or waiting.',
    howItIsBuilt:
      'Vertical skeletal stacking: ankle → knee → hip → ribcage → ear on one plumb line. Intrinsic foot muscles grip evenly while quads, glutes, and deep abs provide light 20% tone.',
    prerequisites: 'None — safe on Day 1 for anyone who can stand comfortably.',
    setupCues: [
      'Feet hip-width apart (more stable than toes touching). Spread toes and press evenly through big toe mound, pinky mound, and heel.',
      'Soften knees 2% — never hyper-lock them backward.',
      'Gently tuck tailbone so ribs stack directly over pelvis (no lower-back sway).',
      'Draw chin slightly back so ears sit directly over shoulders; palms face forward or inward.',
    ],
    feelItHere: 'Balanced pressure across all four corners of both feet, mild tone in thighs and lower abs, long neck.',
    commonTraps: [
      { mistake: 'Flaring lower ribs forward & arching low back', fix: 'Exhale gently and knit front bottom ribs down toward hip bones.' },
      { mistake: 'Shrugging shoulders up toward ears', fix: 'Lift shoulders once, roll them back, then let shoulder blades slide down into back pockets.' },
    ],
    regression: 'Stand with heels, glutes, shoulder blades, and back of head lightly touching a wall for instant alignment feedback.',
    progression: 'Raise arms overhead (Urdhva Hastasana) keeping ribs stacked down, or lift heels to balance on the balls of feet.',
    sourceRef: 'Light on Yoga · Yoga Anatomy (Kaminoff)',
  },
  {
    id: 'cat-cow',
    name: 'Cat–Cow',
    sanskrit: 'Marjaryasana–Bitilasana',
    category: 'Mobility',
    level: 'All Levels',
    hold: '8–12 slow cycles',
    breathCue: 'Inhale into Cow (chest lifts); exhale into Cat (spine rounds, push floor).',
    diagram: 'cat-cow',
    targetArea: ['Thoracic spine', 'Pelvic tilt control', 'Wrist prep'],
    howItHelps:
      'Wakes up a stiff back within 60 seconds, relieves desk-slump upper-back tightness, and teaches you how to control pelvic tilt — essential before squats, planks, and lunges.',
    howItIsBuilt:
      'Alternates full spinal flexion (Cat: abs + serratus contract to round spine) and controlled extension (Cow: spinal erectors + mid-back glide chest forward) inside a gentle four-point load.',
    prerequisites: 'None — if kneeling bothers your knees, place a folded towel underneath or do it seated in a chair.',
    setupCues: [
      'Wrists directly under shoulders, knees directly under hips. Spread fingers wide and grip the mat slightly.',
      'Cow (inhale): tilt pelvis forward, drop belly gently, pull chest forward between upper arms (don’t crank neck straight up).',
      'Cat (exhale): tuck tailbone under first, wave the rounding up mid-back, push hands down to separate shoulder blades.',
      'Move one vertebra at a time — slower beats bigger.',
    ],
    feelItHere: 'Smooth wave of mobility along the mid and upper back, subtle abdominal contraction at the top of Cat.',
    commonTraps: [
      { mistake: 'Cranking only the lower back and neck', fix: 'Initiate from the tailbone and deliberately round/lift the mid-back between shoulder blades.' },
      { mistake: 'Dumping weight into wrists', fix: 'Press strongly through knuckles and base of index finger; curl fingers slightly like suction cups.' },
    ],
    regression: 'Perform seated on a chair with hands on knees, or place folded towel under knees.',
    progression: 'Hover knees 1 inch off the floor (Bear Cat–Cow) for core and shoulder load.',
    sourceRef: 'Yoga Anatomy (Kaminoff) · Science of Yoga (Swanson)',
  },
  {
    id: 'downward-dog',
    name: 'Downward-Facing Dog',
    sanskrit: 'Adho Mukha Svanasana',
    category: 'Foundation',
    level: 'Beginner',
    hold: '5–8 slow breaths',
    breathCue: 'Steady nasal breathing; each exhale lengthens spine from wrists to tailbone.',
    diagram: 'downward-dog',
    targetArea: ['Shoulders', 'Hamstrings', 'Calves', 'Full spine decompression'],
    howItHelps:
      'Decompresses your entire spine after sitting, strengthens overhead shoulder endurance, and stretches tight calves and hamstrings simultaneously — making it one of the highest-return moves in yoga.',
    howItIsBuilt:
      'An inverted V closed-chain load: arms press overhead into flexion (deltoids, serratus, triceps), pelvis hinges forward into hip flexion, and hamstrings/calves lengthen along the posterior chain.',
    prerequisites: 'Comfortable light wrist load (try hands on a wall or counter first if wrists hurt).',
    setupCues: [
      'Start in a high plank to measure ideal length — then push hips up and back WITHOUT moving hands or feet.',
      'Press firmly through the base of index fingers and thumbs; rotate upper arms slightly outward.',
      'BEND YOUR KNEES generously so your tailbone points high and your spine stays straight.',
      'Let head hang relaxed between upper arms; gaze toward knees or shins.',
    ],
    feelItHere: 'Long diagonal line from wrists through shoulders to hips; moderate stretch in calves and back of thighs.',
    commonTraps: [
      { mistake: 'Locking legs straight and rounding the upper/lower back', fix: 'Bend knees 20–40° and lift heels. A flat spine beats heels on the floor every single time.' },
      { mistake: 'Hands too close to feet (narrow A-frame)', fix: 'Shift forward to plank once to calibrate true length — heels are supposed to hover at first.' },
      { mistake: 'Wrist pain from flat palms', fix: 'Shift weight back toward hips, claw fingertips gently, or roll the front edge of your mat under your palms.' },
    ],
    regression: 'Hands elevated on a sturdy table, chair, or wall (Half Downward Dog) to unload wrists and open shoulders easily.',
    progression: 'Pedal heels one at a time, then lift one leg into Three-Legged Dog keeping both hips square.',
    sourceRef: 'Light on Yoga · Yoga With Adriene Foundations',
  },
  {
    id: 'childs-pose',
    name: 'Child’s Pose',
    sanskrit: 'Balasana',
    category: 'Recovery',
    level: 'All Levels',
    hold: '45–90s',
    breathCue: 'Breathe into the BACK of your ribcage — feel your lower back expand on each inhale.',
    diagram: 'childs-pose',
    targetArea: ['Lower back decompression', 'Hips', 'Ankles', 'Nervous system reset'],
    howItHelps:
      'Acts as a safe reset button mid-workout or before bed — relieves compressed lower-back muscles, gently opens tight hips, and calms breathing automatically.',
    howItIsBuilt:
      'Deep passive hip flexion and ankle plantarflexion with a long gently flexed spine; resting the forehead signals the nervous system to drop muscular guarding.',
    prerequisites: 'None — if knees feel tight, tuck a rolled towel behind the knee crease or rest torso on a pillow.',
    setupCues: [
      'Big toes touch; take knees wide (easier for hips/belly) or keep knees together (deeper low-back stretch).',
      'Sink hips back toward heels. If they hover, tuck a folded blanket between thighs and calves.',
      'Walk arms forward with soft elbows, or rest arms back beside shins if shoulders feel pinched.',
      'Rest forehead on mat, folded hands, or a cushion so neck completely lets go.',
    ],
    feelItHere: 'Gentle release across lower back, inner thighs, and tops of ankles.',
    commonTraps: [
      { mistake: 'Forcing hips to heels despite knee pain', fix: 'Place a rolled towel behind the knee crease to reduce extreme flexion immediately.' },
      { mistake: 'Pinching the neck by lifting head to look ahead', fix: 'Support forehead so the back of the neck stays long and effortless.' },
    ],
    regression: 'Put a pillow under your torso/chest and forehead (Supported Child’s Pose).',
    progression: 'Active Child’s Pose: tent fingertips and lift forearms off mat to build shoulder flexion strength.',
    sourceRef: 'Light on Yoga · Science of Yoga',
  },
  {
    id: 'plank',
    name: 'High Plank',
    sanskrit: 'Phalakasana',
    category: 'Strength',
    level: 'Foundational',
    hold: '20–60s',
    breathCue: 'Shallow steady ribs breathing — do not hold your breath.',
    diagram: 'plank',
    targetArea: ['Anterior core', 'Serratus anterior', 'Quads & glutes'],
    howItHelps:
      'Builds deep trunk stiffness that protects your lower back during push-ups, carrying groceries, and daily lifting — directly bridging yoga and calisthenics.',
    howItIsBuilt:
      'Anti-extension isometric: gravity pulls hips downward while rectus abdominis, transverse abs, quads, and glutes hold the pelvis tucked neutral. Serratus anterior stabilizes shoulder blades flat.',
    prerequisites: 'Able to hold a kneeling plank for 20s without lower-back discomfort.',
    setupCues: [
      'Wrists stacked under shoulders, fingers spread gripping floor.',
      'Push the floor away so the space between shoulder blades gently rounds slightly (active shoulders).',
      'Squeeze quads, lightly squeeze glutes, and pull belt buckle toward lower ribs.',
      'Look 6–12 inches ahead of fingertips so neck aligns with spine.',
    ],
    feelItHere: 'Deep tension in abs, upper chest/serratus, front thighs — ZERO pressure in lower back.',
    commonTraps: [
      { mistake: 'Hips sagging toward the mat', fix: 'Immediately tuck tailbone and squeeze glutes; if impossible, drop to knees.' },
      { mistake: 'Collapsing shoulder blades together (winging)', fix: 'Push hands firmly down into the floor to engage serratus anterior.' },
    ],
    regression: 'Knees down with hips tucked straight (not butt sticking up), or hands elevated on a counter.',
    progression: 'Shift weight slightly forward past wrists, or lift one foot 2 inches off floor for 10s.',
    sourceRef: 'Overcoming Gravity · Yoga Anatomy',
  },
  {
    id: 'cobra',
    name: 'Low Cobra',
    sanskrit: 'Bhujangasana',
    category: 'Mobility',
    level: 'Beginner',
    hold: '3–5 slow breaths (x2–3)',
    breathCue: 'Inhale to glide chest forward and up; exhale to soften shoulders away from ears.',
    diagram: 'cobra',
    targetArea: ['Upper back extensors', 'Chest opening', 'Spine endurance'],
    howItHelps:
      'Directly reverses rounded "tech-neck" shoulders by teaching your upper-back muscles to lift your chest actively without compressing your lower back.',
    howItIsBuilt:
      'Active thoracic extension: spinal erectors, rhomboids, and lower traps lift the sternum while grounded toenails and lightly engaged glutes anchor the pelvis to prevent lumbar pinching.',
    prerequisites: 'None — start with Sphinx Pose (forearms flat) if your lower back feels stiff.',
    setupCues: [
      'Lie face down with tops of feet pressing into the mat (all 10 toenails grounded).',
      'Place palms under shoulders, hugging elbows straight back beside ribcage.',
      'Before lifting, lightly engage glutes and press pubic bone into the floor to protect low back.',
      'Lift chest using back muscles first — test by lifting hands 1 inch off floor; if you crash down, you pushed too hard with arms.',
    ],
    feelItHere: 'Warm activation along upper/mid back muscles and open collarbones — NOT pinching in the lower lumbar.',
    commonTraps: [
      { mistake: 'Straightening arms fast and jamming the lower back', fix: 'Keep elbows bent and close to ribs. Height does not equal a better backbend.' },
      { mistake: 'Looking straight up at the ceiling', fix: 'Gaze slightly forward on the mat so back of neck stays smooth and long.' },
    ],
    regression: 'Sphinx Pose: forearms flat on mat, elbows under shoulders — super gentle thoracic extension.',
    progression: 'Full Cobra (keep pubic bone grounded, gently extend elbows while shoulders stay pulled down).',
    sourceRef: 'Light on Yoga · Science of Yoga (Swanson)',
  },
  {
    id: 'low-lunge',
    name: 'Low Lunge',
    sanskrit: 'Anjaneyasana',
    category: 'Mobility',
    level: 'Beginner',
    hold: '45s per side',
    breathCue: 'Exhale to gently tuck tailbone and deepen front-of-hip stretch.',
    diagram: 'low-lunge',
    targetArea: ['Hip flexors (psoas/iliacus)', 'Front thigh', 'Balance'],
    howItHelps:
      'Unlocks tight hip flexors from hours of desk sitting or driving — which immediately eases dull lower-back tightness and lets you squat and walk with a freer stride.',
    howItIsBuilt:
      'Posterior pelvic tilt paired with gentle hip extension isolates the psoas and rectus femoris on the rear leg while the front ankle, quad, and glute stabilize balance.',
    prerequisites: 'None — always pad the rear knee with a folded towel or doubled mat if sensitive.',
    setupCues: [
      'Front knee stacks directly above or slightly behind ankle; all toes point straight forward.',
      'Back knee rests on mat (pad with folded towel or mat edge if sensitive).',
      'Scissor legs gently toward each other for stability before rising.',
      'CRITICAL: Tuck your pelvis slightly under BEFORE shifting hips forward.',
    ],
    feelItHere: 'Deep, unmistakable stretch along the front of the BACK hip and upper thigh.',
    commonTraps: [
      { mistake: 'Sinking forward with an arched lower back', fix: 'Back hips up 2 inches, tuck tailbone firmly, squeeze back glute, then glide forward only 1 inch.' },
      { mistake: 'Front knee wobbling inward', fix: 'Press big toe down and lightly guide front knee in line with second/third toe.' },
    ],
    regression: 'Keep hands resting on front thigh or chair beside you for balance.',
    progression: 'Reach arms up overhead keeping ribs down, or gently reach back hand toward back foot for a quad stretch.',
    sourceRef: 'Yoga Anatomy · Breathe and Flow',
  },
  {
    id: 'warrior-two',
    name: 'Warrior II',
    sanskrit: 'Virabhadrasana II',
    category: 'Strength',
    level: 'Foundational',
    hold: '30–45s per side',
    breathCue: 'Steady breath while holding tension in legs and softness in shoulders.',
    diagram: 'warrior-two',
    targetArea: ['Quads', 'Inner thighs', 'Hip external rotation', 'Endurance'],
    howItHelps:
      'Builds resilient knee-and-hip endurance, opens tight inner thighs, and trains calm breathing while your legs are working hard — great carryover for hiking and running.',
    howItIsBuilt:
      'Wide split-stance isometric: front hip externally rotates and bends near 90° (quad + glute medius work), back leg extends strongly anchoring lateral ankle stability, torso stays vertically balanced.',
    prerequisites: 'Comfortable holding a shallow bodyweight split stance without sharp knee pain.',
    setupCues: [
      'Take a wide stance (roughly 3.5–4 feet). Front toes face straight ahead; back foot angled slightly inward (~15°).',
      'Front heel roughly aligns with the arch of your back foot.',
      'Bend front knee to track over the 2nd–3rd toe (never collapsing inward). Keep back leg straight and press into its outer edge.',
      'Torso stays strictly vertical over hips — don’t lean forward. Extend arms T-shape, gaze over front fingertips.',
    ],
    feelItHere: 'Strong work in front thigh and glute, active stretch across inner thighs, open chest.',
    commonTraps: [
      { mistake: 'Front knee collapsing inward past big toe', fix: 'Actively press front knee outward until you can see your big toe inside the knee.' },
      { mistake: 'Leaning torso forward toward the front leg', fix: 'Pull back hand slightly backward to center torso directly over pelvis.' },
    ],
    regression: 'Shorten your stance and hold a shallower knee bend (hands on hips if arms tire).',
    progression: 'Sink front thigh closer to parallel with floor while keeping outer back foot anchored flat.',
    sourceRef: 'Light on Yoga · Yoga With Adriene',
  },
  {
    id: 'triangle',
    name: 'Triangle Pose',
    sanskrit: 'Trikonasana',
    category: 'Mobility',
    level: 'Foundational',
    hold: '30–45s per side',
    breathCue: 'Inhale to lengthen both sides of torso; exhale to open chest slightly toward sky.',
    diagram: 'triangle',
    targetArea: ['Hamstrings', 'Inner thighs', 'Obliques', 'Lateral spine'],
    howItHelps:
      'Opens stiff side-waists, inner thighs, and hamstrings simultaneously while training your core (obliques) to support a long sideways hinge safely.',
    howItIsBuilt:
      'Lateral pelvic tilt over a straight (2% micro-bent) front leg lengthens adductors and hamstrings while the top-side obliques hold the torso suspended sideways without collapsing forward.',
    prerequisites: 'No need to touch the floor! Resting your hand on your upper shin or a chair makes this Day-1 accessible.',
    setupCues: [
      'From Warrior II stance, straighten front leg with a tiny 2% micro-bend (don’t lock knee backward).',
      'Shift hips back toward the rear foot while reaching front arm far forward.',
      'Hinge straight sideways (like sliding between two panes of glass). Rest bottom hand lightly on shin or ankle.',
      'Top arm reaches straight up; rotate ribcage open. Gaze down (easiest on neck) or straight ahead.',
    ],
    feelItHere: 'Clean stretch down inner front thigh, hamstring, and top side-waist.',
    commonTraps: [
      { mistake: 'Forcing hand to floor by collapsing torso forward', fix: 'Slide bottom hand HIGHER up your shin until both shoulders stack vertically.' },
      { mistake: 'Hyperextending front knee', fix: 'Engage front quad and keep a micro-bend; press down through ball of front big toe.' },
    ],
    regression: 'Rest bottom hand on a chair seat or upper shin; keep gaze down toward front foot.',
    progression: 'Float bottom hand 1 inch off shin for 10s to build active oblique strength.',
    sourceRef: 'Light on Yoga · Yoga Anatomy',
  },
  {
    id: 'chair',
    name: 'Chair Pose',
    sanskrit: 'Utkatasana',
    category: 'Strength',
    level: 'Foundational',
    hold: '20–45s',
    breathCue: 'Short calm nasal breaths — jaw unclenched even as legs burn.',
    diagram: 'chair',
    targetArea: ['Quads', 'Glutes', 'Upper back posture', 'Ankle mobility'],
    howItHelps:
      'Rapidly builds leg stamina and teaches proper hip-back squat mechanics — making climbing stairs and standing up from low chairs feel effortless.',
    howItIsBuilt:
      'Bilateral closed-chain squat hold: quads and glutes resist gravity while mid-back extensors and lower traps hold arms elevated without letting the lower back over-arch.',
    prerequisites: 'Comfortable descending into a shallow quarter squat without sharp knee pain.',
    setupCues: [
      'Feet hip-width apart (more joint-friendly than feet squeezed together), toes pointing straight ahead.',
      'Push hips BACK first like sitting onto a low stool behind you — keep shins as vertical as comfortable.',
      'Weight sits evenly across mid-foot and heels so you can still wiggle your toes.',
      'Lift chest forward and draw bottom ribs slightly inward. Arms overhead or hands at chest.',
    ],
    feelItHere: 'Immediate heat in quads and glutes, steady work in mid-back holding arms up.',
    commonTraps: [
      { mistake: 'Deeply arching lower back (duck butt)', fix: 'Gently draw tailbone slightly down and engage lower abs.' },
      { mistake: 'Shoulders cramped up against ears', fix: 'Bring hands into prayer position at chest or take arms wider into a V-shape.' },
    ],
    regression: 'Wall Sit: press back flat against a wall at 45–60° knee angle for zero balance fatigue.',
    progression: 'Lift heels slightly onto balls of feet for extra calf and ankle stability.',
    sourceRef: 'Science of Yoga · Yoga Anatomy',
  },
  {
    id: 'bridge',
    name: 'Bridge Pose',
    sanskrit: 'Setu Bandhasana',
    category: 'Strength',
    level: 'All Levels',
    hold: '30–45s (x2–3)',
    breathCue: 'Exhale while pressing heels down to lift; steady belly/rib breathing at top.',
    diagram: 'bridge',
    targetArea: ['Glutes', 'Hamstrings', 'Anterior hip opening', 'Spinal stability'],
    howItHelps:
      'Wakes up "sleepy" glutes after sitting all day, strengthens the back side of your body to protect your lower back, and opens the front of your chest and hips gently.',
    howItIsBuilt:
      'Supine hip extension: gluteus maximus and hamstrings drive pelvis upward into a straight ramp while core prevents lower-back hyperextension. Feet anchored parallel protect knees.',
    prerequisites: 'None — gentle and knee-friendly for almost all beginners.',
    setupCues: [
      'Lie on your back, knees bent, feet hip-width apart and flat, roughly close enough to graze heels with fingertips.',
      'Keep feet parallel. Gaze straight UP — NEVER turn your head left or right while lifted!',
      'Press through heels and balls of big toes equally; squeeze glutes to lift hips into a straight ramp.',
      'Relax throat and jaw; leave a small gap between chin and chest.',
    ],
    feelItHere: 'Strong squeeze in glutes and light opening across the front of thighs and chest.',
    commonTraps: [
      { mistake: 'Knees splaying wide apart', fix: 'Imagine gently squeezing a rolled towel between your inner thighs.' },
      { mistake: 'Driving up with lower back instead of glutes', fix: 'Lower hips 20%, tuck tailbone slightly, squeeze glutes hard, then re-lift.' },
    ],
    regression: 'Keep lift modest (half height) with hands flat beside hips for support.',
    progression: 'Bridge March: hold hips completely level while lifting one foot 2 inches off mat for 3s; alternate sides.',
    sourceRef: 'Convict Conditioning · Light on Yoga',
  },
  {
    id: 'malasana',
    name: 'Deep Squat',
    sanskrit: 'Malasana',
    category: 'Mobility',
    level: 'All Levels',
    hold: '30–90s',
    breathCue: 'Slow, wide exhales into pelvic floor and lower back.',
    diagram: 'malasana',
    targetArea: ['Ankles', 'Hips', 'Pelvic floor', 'Lower back release'],
    howItHelps:
      'Restores natural human resting mobility in ankles, knees, hips, and lower back — counteracting decades of sitting exclusively in chairs.',
    howItIsBuilt:
      'Full triple flexion (ankle dorsiflexion + knee flexion + deep hip flexion/abduction). Elevating heels reduces the ankle requirement so hips can open smoothly right on Day 1.',
    prerequisites: 'None — slide a rolled towel or book under BOTH heels if they pop off the floor.',
    setupCues: [
      'Feet slightly wider than hips, toes turned out 15–30° to fit your hip socket anatomy.',
      'Lower hips between heels. Slide a rolled towel under both heels if needed — completely valid!',
      'Press upper arms gently inside knees so knees track nicely over toes.',
      'Lift breastbone tall toward thumbs while keeping tailbone heavy toward ground.',
    ],
    feelItHere: 'Deep grounded opening in hips, groin, ankles, and decompressing release in low back.',
    commonTraps: [
      { mistake: 'Falling backward because ankles are tight', fix: 'Elevate heels on a folded towel/book — instant fix while ankles adapt over weeks.' },
      { mistake: 'Feet forced strictly parallel causing hip pinching', fix: 'Turn toes out 20–30° and widen stance.' },
    ],
    regression: 'Hold onto a doorframe or sturdy chair leg in front of you while lowering into the squat.',
    progression: 'Remove heel elevation over time; practice lifting one arm straight up while rotating chest open.',
    sourceRef: 'Yoga Anatomy · Science of Yoga',
  },
];

export const YOGA_FLOWS: YogaFlow[] = [
  {
    id: 'desk-reset',
    title: 'Desk & Upper-Back Reset',
    duration: '6 min',
    focus: 'Reverse sitting posture, wake glutes & decompress spine',
    steps: [
      { pose: 'Mountain Pose (Tadasana)', time: '45s', cue: 'Stack ears over shoulders; exhale ribs down.' },
      { pose: 'Cat–Cow', time: '60s', cue: '8 slow waves focusing on mid-back movement.' },
      { pose: 'Downward Dog (bent knees)', time: '45s', cue: 'Push floor away; lengthen wrists to tailbone.' },
      { pose: 'Low Lunge (Left & Right)', time: '45s each', cue: 'Tuck tailbone first before gliding forward.' },
      { pose: 'Low Cobra', time: '45s', cue: 'Lift with back muscles, keep neck long.' },
      { pose: 'Child’s Pose', time: '60s', cue: 'Expand back ribs on each slow inhale.' },
    ],
  },
  {
    id: 'morning-flow',
    title: 'Clean Morning Mobility Flow',
    duration: '10 min',
    focus: 'Gentle full-body joint lubrication & nervous system wake-up',
    steps: [
      { pose: 'Cat–Cow', time: '60s', cue: 'Warm spine with steady nasal breath.' },
      { pose: 'Downward Dog Pedal', time: '60s', cue: 'Alternate bending knees to wake calves & hamstrings.' },
      { pose: 'Low Lunge → Half Split (R/L)', time: '90s each', cue: 'Rock smoothly between hip flexor & hamstring.' },
      { pose: 'Warrior II (R/L)', time: '45s each', cue: 'Ground back foot outer edge; steady breath.' },
      { pose: 'Chair Pose', time: '40s', cue: 'Weight in heels, neutral lower back.' },
      { pose: 'Deep Squat (Malasana)', time: '60s', cue: 'Prop heels if needed; lift chest.' },
      { pose: 'Bridge Pose', time: '45s', cue: 'Activate glutes, open front of hips.' },
    ],
  },
  {
    id: 'hips-hamstrings',
    title: 'Tight Hips & Hamstrings',
    duration: '10 min',
    focus: 'Targeted lower-body range without aggressive forcing',
    steps: [
      { pose: 'Deep Squat (Malasana)', time: '60s', cue: 'Use towel under heels if needed.' },
      { pose: 'Low Lunge (R/L)', time: '60s each', cue: 'Squeeze back glute lightly to intensify hip stretch.' },
      { pose: 'Triangle Pose (R/L)', time: '45s each', cue: 'Micro-bend front knee; bottom hand light on shin.' },
      { pose: 'Bridge Pose (2 sets)', time: '45s each', cue: 'Strengthen posterior chain right after stretching.' },
      { pose: 'Child’s Pose (Wide Knee)', time: '90s', cue: 'Exhale slowly; let inner thighs soften.' },
    ],
  },
  {
    id: 'evening-unwind',
    title: 'Evening Joint Unwind',
    duration: '8 min',
    focus: 'Downshift nervous system & relieve lumbar tension',
    steps: [
      { pose: 'Cat–Cow (Slow)', time: '60s', cue: 'Make exhales slightly longer than inhales.' },
      { pose: 'Child’s Pose', time: '90s', cue: 'Rest forehead; breathe into lower back.' },
      { pose: 'Low Lunge (Easy)', time: '45s each', cue: 'Hands on front thigh; zero strain.' },
      { pose: 'Bridge Hold (Gentle)', time: '45s', cue: 'Supportive lift, unclench jaw.' },
      { pose: 'Supported Quiet Rest (Savasana)', time: '2 min', cue: 'Let feet fall open; natural soft breathing.' },
    ],
  },
];

export const YOGA_BOOK_CHAPTERS: BookChapter[] = [
  {
    num: '1',
    title: 'Alignment Over Flexibility',
    meta: '3 min read · Biomechanics',
    summary: 'A pose isn’t a contest to touch your toes — it’s a joint-loading shape that builds usable range and strength.',
    keyTakeaways: [
      'Stack load-bearing joints (wrist over elbow, knee over ankle) before chasing deeper range.',
      'A bent-knee flat-spine Downward Dog beats straight legs with a rounded back every time.',
      'Mild stretch sensation = good (4–6/10). Sharp joint pinch or numbness = stop and adjust immediately.',
    ],
    sections: [
      {
        heading: 'The 3-Rule Safety Filter',
        body: 'In both Yoga Anatomy (Leslie Kaminoff) and Science of Yoga (Ann Swanson), effective practice comes down to sensation quality and skeletal stacking — not mimicking magazine photos.',
        bullets: [
          'Joints first: never hyper-lock knees or elbows under weight; keep a 2% active micro-bend.',
          'Pain signal test: muscle belly stretch/fatigue is normal. Pinching inside the front of the hip, wrist crease, or outer knee means adjust the angle or regress.',
          'Breath test: if you have to hold your breath or clench your jaw to hold a pose, back out 20% until smooth nasal breathing returns.',
        ],
        callout: {
          label: 'Common Myth',
          tone: 'trap',
          text: '“I’m too inflexible to do yoga.” — Bent knees, rolled towels under heels, and wall support let stiff bodies train the exact same target tissues safely.',
        },
      },
      {
        heading: 'Props You Already Own (No Purchase Needed)',
        body: 'Zero-equipment yoga works perfectly with household items:',
        bullets: [
          'Rolled bath towel → under heels in Deep Squat, under knees in Low Lunge, or behind knees in Child’s Pose.',
          'Thick hardcover book → brings the floor up in Triangle Pose so your spine stays long.',
          'Blank wall → alignment mirror for Mountain Pose, hands-up Downward Dog, and supported Wall Sits.',
        ],
      },
    ],
  },
  {
    num: '2',
    title: 'How to Breathe Inside Poses',
    meta: '3 min read · Mechanics',
    summary: 'Using breath mechanics to create space during stretching and bracing stability during strength holds.',
    keyTakeaways: [
      'Inhale gently expands and prepares the ribcage; exhale drops tension and deepens safe range.',
      'Backbends & chest openers feel better on inhales; forward folds & twists deepen on exhales.',
      'Keep mouth closed and breathe calmly through the nose during holding postures.',
    ],
    sections: [
      {
        heading: 'Matching Breath to Movement Direction',
        body: 'Follow this simple rule drawn from classic Hatha sequencing (Light on Yoga):',
        bullets: [
          'Opening / Lifting / Extending (Cow, Cobra, Arms Up) → INHALE.',
          'Folding / Rounding / Twisting / Deepening (Cat, Child’s Pose, Forward Fold) → EXHALE.',
          'Holding a demanding shape (Warrior II, Plank, Chair) → Steady nasal breath, keeping lower ribs lightly braced.',
        ],
      },
      {
        heading: 'Why Long Exhales Unlock Tight Muscles',
        body: 'Muscles guard against sudden stretching through the stretch reflex. When you slowly exhale (e.g., 3s in / 5s out) while holding a lunge or squat, nervous-system tone drops slightly, letting the muscle release safely without forcing.',
        callout: {
          label: 'Quick Cue',
          tone: 'hint',
          text: 'Never bounce in yoga holds. Reach your edge at 6/10 intensity, hold still, and soften on the exhale.',
        },
      },
    ],
  },
  {
    num: '3',
    title: 'The 4 Essential Movement Families',
    meta: '4 min read · Sequencing',
    summary: 'How to build a smart 10-minute home sequence without guessing — hit one pose from each family.',
    keyTakeaways: [
      'Every balanced practice covers: Spine mobility, Hip opening, Standing/Core strength, and Recovery.',
      'Follow warm → peak → cool order: mobilize first, challenge second, decompress last.',
      'Frequency beats marathon sessions: 10 minutes 5×/week beats one 90-minute Sunday session.',
    ],
    sections: [
      {
        heading: 'Plug-and-Play Sequence Formula',
        body: 'Whenever you want to improvise your own 10-minute session on the floor, pick 1 pose per slot:',
        bullets: [
          '1. Warm Spine (1–2 min): Cat–Cow or gentle standing side bends.',
          '2. Wake Legs & Core (2–3 min): Downward Dog → Low Lunge → Plank.',
          '3. Build Heat / Strength (3 min): Warrior II, Chair Pose, or Triangle Pose.',
          '4. Counterpose & Ground (2 min): Bridge Pose (active glutes) → Malasana or Child’s Pose.',
        ],
      },
      {
        heading: 'Fixing the Modern Desk Body',
        body: 'Long hours sitting shorten hip flexors, round the upper back forward, and turn glutes “sleepy.” Prioritizing just three poses daily counteracts most desk stiffness:',
        bullets: [
          'Low Lunge (with tailbone tuck!) → wakes tight front hips.',
          'Low Cobra → re-activates mid/upper back posture muscles.',
          'Bridge Pose → fires glutes directly opposite tight hip flexors.',
        ],
        callout: {
          label: 'On-Point Rule',
          tone: 'accent',
          text: 'Pair flexibility with active strength (after stretching hips in Low Lunge, do 20s of Bridge Pose). Strength locks in new mobility so it actually sticks tomorrow.',
        },
      },
    ],
  },
  {
    num: '4',
    title: 'Wrist, Knee & Lower-Back Fixes',
    meta: '3 min read · Troubleshooting',
    summary: 'Fast, exact adjustments for the three most common complaints that make beginners quit.',
    keyTakeaways: [
      'Wrists: grip the floor with knuckles and shift weight back — don’t dump passively into wrist creases.',
      'Knees: check tracking (over 2nd–3rd toe) and pad knees generously in kneeling poses.',
      'Lower back: tuck tailbone lightly in lunges/planks and bend knees freely in folds and Downward Dog.',
    ],
    sections: [
      {
        heading: 'Wrist Pain in Plank or Downward Dog',
        body: 'Most wrist soreness happens when 100% of body weight sinks vertically into the heel of the palm with flat, lazy fingers.',
        bullets: [
          'Press actively through the index knuckle + thumb base (“L-shape”) and curl fingertips slightly into the mat.',
          'Elevate hands on the folded edge of your mat (heels higher than fingers) to reduce wrist extension angle.',
          'Do 30 seconds of gentle wrist circles and finger pulses before floor work.',
        ],
      },
      {
        heading: 'Lower-Back Pinching',
        body: 'Lower back discomfort usually means it is compensating for tight hamstrings, tight hip flexors, or unengaged abs/glutes.',
        bullets: [
          'In Forward Fold / Downward Dog → bend your knees more.',
          'In Cobra → lower your chest height and press pubic bone down gently.',
          'In Plank / Low Lunge → tuck your tailbone lightly and exhale bottom ribs inward.',
        ],
      },
    ],
  },
];
