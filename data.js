/* ============================================================
   data.js — PULSE Fitness Intelligence & Workout Library
   ------------------------------------------------------------
   Zero-Backend Architecture:
   Client-side routine catalog, MET calorie factors, exercise
   biomechanical rules, and deterministic coaching heuristics.
   ============================================================ */

const MUSCLE_GROUPS = {
  all: {
    id: "all",
    name: "All Muscle Groups",
    view: "both",
    tagline: "Complete bodyweight exercise wiki with live animated form guides"
  },
  chest: {
    id: "chest",
    name: "Chest (Pectorals)",
    view: "front",
    tagline: "Pressing strength for upper, mid, and lower pectoral fibers"
  },
  shoulders: {
    id: "shoulders",
    name: "Shoulders (Deltoids)",
    view: "front",
    tagline: "3D shoulder stability, anterior/lateral delts & scapular control"
  },
  arms: {
    id: "arms",
    name: "Arms (Triceps & Forearms)",
    view: "back",
    tagline: "Lockout pushing power and elbow extensor endurance"
  },
  abs: {
    id: "abs",
    name: "Core & Abs",
    view: "front",
    tagline: "Rectus abdominis, obliques, and anti-extension spine stability"
  },
  back: {
    id: "back",
    name: "Back & Traps",
    view: "back",
    tagline: "Posterior chain posture, spinal erectors, and mid-back engagement"
  },
  glutes: {
    id: "glutes",
    name: "Glutes",
    view: "back",
    tagline: "Hip extension power, pelvic stability, and explosive drive"
  },
  quads: {
    id: "quads",
    name: "Quadriceps",
    view: "front",
    tagline: "Knee extension strength, squat depth, and isometric endurance"
  },
  hamstrings: {
    id: "hamstrings",
    name: "Hamstrings",
    view: "back",
    tagline: "Posterior thigh control, deceleration, and hip hinge support"
  },
  calves: {
    id: "calves",
    name: "Calves & Cardio",
    view: "both",
    tagline: "Ankle stiffness, plyometric rebound, and conditioning stamina"
  }
};

const EXERCISE_CATALOG = {
  pushups: {
    id: "pushups",
    name: "Push-Ups",
    icon: "pushup",
    youtubeId: "rruHM_sB2Hc",
    muscleGroup: "chest",
    secondaryGroups: ["shoulders", "arms", "abs"],
    difficulty: "Beginner",
    targetReps: 12,
    targetSets: 3,
    restSeconds: 30,
    idealSecPerRep: 2.2,
    met: 8.0,
    muscle: "Chest & Triceps",
    instructions:
      "Place hands shoulder-width apart, keep body in a rigid plank line. Lower chest until it hovers just above the ground and drive up explosively.",
    cues: ["Elbows at 45° angle", "Squeeze glutes & core", "Exhale on press"],
    formTipShaky: "Tuck elbows to 45° and brace abs so your lower back doesn't sag.",
    formTipShakyHi: "Elbows ko 45° par rakho aur core tight karo taaki kamar neeche na jhuke."
  },
  squats: {
    id: "squats",
    name: "Air Squats",
    icon: "squat",
    youtubeId: "aclHkVaku9U",
    muscleGroup: "quads",
    secondaryGroups: ["glutes", "hamstrings"],
    difficulty: "Beginner",
    targetReps: 15,
    targetSets: 3,
    restSeconds: 30,
    idealSecPerRep: 2.3,
    met: 7.5,
    muscle: "Quads & Glutes",
    instructions:
      "Stand with feet shoulder-width apart. Send hips back and down like sitting into a low chair, keep chest upright, and stand up.",
    cues: ["Knees track over toes", "Weight in heels & mid-foot", "Full hip extension"],
    formTipShaky: "Keep heels planted and push knees slightly outward instead of caving inward.",
    formTipShakyHi: "Heels zameen par jamaye rakho aur ghutno ko andar girne se bachao."
  },
  lunges: {
    id: "lunges",
    name: "Alternating Lunges",
    icon: "lunge",
    youtubeId: "7_NGwKDULQ8",
    muscleGroup: "hamstrings",
    secondaryGroups: ["quads", "glutes"],
    difficulty: "Intermediate",
    targetReps: 12,
    targetSets: 3,
    restSeconds: 30,
    idealSecPerRep: 2.5,
    met: 7.0,
    muscle: "Hamstrings & Balance",
    instructions:
      "Step forward with one leg, lower hips until both knees are bent at roughly 90 degrees. Push back up through front heel.",
    cues: ["Torso tall & upright", "Front knee behind toe", "Light tap of rear knee"],
    formTipShaky: "Widen your stance slightly hip-width for better balance and keep torso upright.",
    formTipShakyHi: "Pairon mein thoda gap rakho balance ke liye aur upper body seedhi rakho."
  },
  plank: {
    id: "plank",
    name: "Plank Hold",
    icon: "plank",
    youtubeId: "5gU3pyrkv-E",
    muscleGroup: "abs",
    secondaryGroups: ["shoulders", "back"],
    difficulty: "Beginner",
    targetReps: 1,
    targetSets: 3,
    restSeconds: 20,
    isHold: true,
    holdSeconds: 40,
    met: 4.5,
    muscle: "Core Stability",
    instructions:
      "Rest on forearms and toes. Maintain a straight horizontal line from shoulders to ankles without sagging hips.",
    cues: ["Pull belly button to spine", "Don't let hips arch", "Breathe steadily"],
    formTipShaky: "Squeeze glutes and quads together to stop hips from dropping.",
    formTipShakyHi: "Glutes aur thighs ko squeeze rakho taaki hips neeche na girein."
  },
  jjacks: {
    id: "jjacks",
    name: "Jumping Jacks",
    icon: "jack",
    youtubeId: "bT2iY8IjEU0",
    muscleGroup: "calves",
    secondaryGroups: ["shoulders", "quads"],
    difficulty: "Beginner",
    targetReps: 25,
    targetSets: 3,
    restSeconds: 25,
    idealSecPerRep: 1.0,
    met: 8.5,
    muscle: "Cardio & Calves",
    instructions:
      "Jump feet wide while raising arms overhead, then instantly jump back to starting position in a brisk rhythm.",
    cues: ["Land softly on balls of feet", "Synchronize arms & legs", "Steady breathing"],
    formTipShaky: "Land softly on the balls of your feet with slight knee bend to protect joints.",
    formTipShakyHi: "Panjo par halka land karo aur ghutne thode soft rakho."
  },
  crunches: {
    id: "crunches",
    name: "Bicycle Crunches",
    icon: "crunch",
    youtubeId: "hP-ol0LxLZ8",
    muscleGroup: "abs",
    secondaryGroups: ["quads"],
    difficulty: "Intermediate",
    targetReps: 16,
    targetSets: 3,
    restSeconds: 25,
    idealSecPerRep: 1.8,
    met: 6.5,
    muscle: "Obliques & Lower Abs",
    instructions:
      "Lie back, rotate opposite elbow to touch opposite knee while extending the other leg out straight in a fluid bicycle pedal motion.",
    cues: ["Rotate from core, not neck", "Extend opposite leg 45°", "Slow controlled tempo"],
    formTipShaky: "Avoid pulling on your neck — rotate from your ribcage and slow down the pedal.",
    formTipShakyHi: "Gardan mat kheencho — pet ki muscles se twist karo aur speed thodi slow rakho."
  },
  shouldertap: {
    id: "shouldertap",
    name: "Plank Shoulder Taps",
    icon: "shouldertap",
    youtubeId: "KPmxxLufrKY",
    muscleGroup: "shoulders",
    secondaryGroups: ["abs", "arms"],
    difficulty: "Intermediate",
    targetReps: 20,
    targetSets: 3,
    restSeconds: 25,
    idealSecPerRep: 1.6,
    met: 6.5,
    muscle: "Shoulders & Anti-Rotation",
    instructions:
      "In high plank position, tap left shoulder with right hand, then switch sides while preventing hips from swaying.",
    cues: ["Wide feet base for stability", "Zero hip rocking", "Solid hand push"],
    formTipShaky: "Step feet wider apart to lock hips in place when lifting one hand.",
    formTipShakyHi: "Pairon ko thoda chauda rakho taaki haath uthate waqt hips na hilein."
  },
  armcircles: {
    id: "armcircles",
    name: "Deltoid Arm Rotations",
    icon: "armcircles",
    youtubeId: "HMxqtrsNz60",
    muscleGroup: "shoulders",
    secondaryGroups: ["back"],
    difficulty: "Beginner",
    targetReps: 30,
    targetSets: 3,
    restSeconds: 20,
    idealSecPerRep: 0.9,
    met: 5.0,
    muscle: "Shoulder Endurance",
    instructions:
      "Arms held straight out at T-position, draw tight circular rotations forward and reverse.",
    cues: ["Keep arms parallel to ground", "Pinch shoulder blades", "No sagging"],
    formTipShaky: "Drop shoulders away from ears and keep elbows locked straight.",
    formTipShakyHi: "Kandhe kaano se door rakho aur haath bilkul seedhe rakho."
  },
  legraise: {
    id: "legraise",
    name: "Lying Leg Raises",
    icon: "legraise",
    youtubeId: "JB2oyawG9KI",
    muscleGroup: "abs",
    secondaryGroups: ["quads"],
    difficulty: "Intermediate",
    targetReps: 12,
    targetSets: 3,
    restSeconds: 30,
    idealSecPerRep: 2.6,
    met: 6.0,
    muscle: "Lower Abdominals",
    instructions:
      "Lie flat with hands under glutes. Lift straight legs to 90 degrees and lower slowly without touching floor.",
    cues: ["Lower back pressed to floor", "Controlled descent", "Toes pointed up"],
    formTipShaky: "Press lower back firmly into the mat; bend knees slightly if back arches.",
    formTipShakyHi: "Kamar ko floor se chipka kar rakho; zaroorat ho toh ghutne halka mod lo."
  },
  climber: {
    id: "climber",
    name: "Mountain Climbers",
    icon: "climber",
    youtubeId: "-XOP3Wca5YQ",
    muscleGroup: "abs",
    secondaryGroups: ["shoulders", "quads", "calves"],
    difficulty: "Intense",
    targetReps: 24,
    targetSets: 3,
    restSeconds: 25,
    idealSecPerRep: 0.9,
    met: 8.5,
    muscle: "Metabolic Core & Hip Flexors",
    instructions:
      "From high plank, drive knees forward toward chest in an alternating rapid sprint pace.",
    cues: ["Hips stay low and level", "Explosive knee drive", "Rhythmic breathing"],
    formTipShaky: "Keep shoulders stacked directly over wrists and stop hips from bouncing up.",
    formTipShakyHi: "Kandhe kalai ke upar rakho aur hips ko zyada upar mat uchhalo."
  },
  wallsit: {
    id: "wallsit",
    name: "Wall Sit Hold",
    icon: "wallsit",
    youtubeId: "e7TqEqjTAI0",
    muscleGroup: "quads",
    secondaryGroups: ["glutes", "calves"],
    difficulty: "Intermediate",
    targetReps: 1,
    targetSets: 3,
    restSeconds: 25,
    isHold: true,
    holdSeconds: 40,
    met: 5.5,
    muscle: "Isometric Quad Burn",
    instructions:
      "Back flat against wall, slide down until thighs are parallel to ground at 90 degrees.",
    cues: ["Hands off thighs", "Knees above ankles", "Breathe through burn"],
    formTipShaky: "Keep hands off your knees and press your lower back flat against the wall.",
    formTipShakyHi: "Haath thighs par mat rakho aur poori peeth deewar se lagaye rakho."
  },
  highknees: {
    id: "highknees",
    name: "High Knee Sprint",
    icon: "highknees",
    youtubeId: "4EOk65QP6Pk",
    muscleGroup: "calves",
    secondaryGroups: ["quads", "abs"],
    difficulty: "Intense",
    targetReps: 30,
    targetSets: 3,
    restSeconds: 25,
    idealSecPerRep: 0.7,
    met: 9.0,
    muscle: "Calves & Explosive Power",
    instructions:
      "Drive knees up to waist height rapidly while pumping opposite arms.",
    cues: ["Spring on balls of feet", "Keep chest upright", "Sprint pace"],
    formTipShaky: "Stay tall without leaning backward and pump arms briskly at 90 degrees.",
    formTipShakyHi: "Peechhe mat jhuko, seedhe khade rehkar haath tezi se chalao."
  },
  glutebridge: {
    id: "glutebridge",
    name: "Glute Bridges",
    icon: "glutebridge",
    youtubeId: "lLw6us93Vqs",
    muscleGroup: "glutes",
    secondaryGroups: ["hamstrings", "back"],
    difficulty: "Beginner",
    targetReps: 15,
    targetSets: 3,
    restSeconds: 25,
    idealSecPerRep: 2.4,
    met: 5.5,
    muscle: "Glutes & Hamstrings",
    instructions:
      "Lie on your back with knees bent and feet flat. Drive through heels to lift hips into a straight shoulder-to-knee line and squeeze glutes at the top.",
    cues: ["Drive through heels", "2-sec squeeze at top", "Avoid lower-back hyperextension"],
    formTipShaky: "Tuck your ribs down slightly so you lift with your glutes instead of arching your lower back.",
    formTipShakyHi: "Heels se push karo aur kamar modne ke bajaye glutes ko squeeze karo."
  },
  superman: {
    id: "superman",
    name: "Superman Extensions",
    icon: "superman",
    youtubeId: "z6PJMT2y8GQ",
    muscleGroup: "back",
    secondaryGroups: ["glutes", "shoulders"],
    difficulty: "Beginner",
    targetReps: 14,
    targetSets: 3,
    restSeconds: 25,
    idealSecPerRep: 2.5,
    met: 5.0,
    muscle: "Lower Back & Traps",
    instructions:
      "Lie face down with arms extended overhead. Simultaneously lift chest, arms, and legs off the mat while squeezing your upper back and glutes.",
    cues: ["Keep neck neutral", "Squeeze shoulder blades", "Pause 1 sec at top"],
    formTipShaky: "Look down at the mat to keep your cervical spine neutral instead of craning your neck up.",
    formTipShakyHi: "Neeche mat ki taraf dekho taaki gardan par strain na aaye, aur slow lift karo."
  },
  tricepdip: {
    id: "tricepdip",
    name: "Floor Tricep Dips",
    icon: "tricepdip",
    youtubeId: "y4gHJ8OjxTg",
    muscleGroup: "arms",
    secondaryGroups: ["shoulders", "chest"],
    difficulty: "Intermediate",
    targetReps: 14,
    targetSets: 3,
    restSeconds: 30,
    idealSecPerRep: 2.0,
    met: 6.5,
    muscle: "Triceps & Rear Delts",
    instructions:
      "Sit with knees bent, hands planted behind hips with fingers facing forward. Lift hips slightly and bend elbows straight back to lower and press up.",
    cues: ["Point elbows straight back", "Keep chest lifted", "Full lockout at top"],
    formTipShaky: "Keep elbows tucked straight behind you rather than flaring outward to protect shoulders.",
    formTipShakyHi: "Elbows ko peechhe ki taraf bend karo, bahar mat failao."
  },
  sumosquat: {
    id: "sumosquat",
    name: "Sumo Squats",
    icon: "sumosquat",
    youtubeId: "kjlfpqXnyL8",
    muscleGroup: "glutes",
    secondaryGroups: ["quads", "hamstrings"],
    difficulty: "Beginner",
    targetReps: 16,
    targetSets: 3,
    restSeconds: 25,
    idealSecPerRep: 2.3,
    met: 7.0,
    muscle: "Inner Thighs & Glutes",
    instructions:
      "Take a wide stance with toes pointed outward at 45 degrees. Lower hips straight down keeping torso tall, then press through heels and squeeze glutes at the top.",
    cues: ["Wide stance, toes out 45°", "Knees track over toes", "Squeeze inner thighs & glutes"],
    formTipShaky: "Keep chest lifted and push your knees outward so they don't collapse inward.",
    formTipShakyHi: "Chest seedhi rakho aur ghutno ko bahar ki taraf push karo."
  },
  donkeykick: {
    id: "donkeykick",
    name: "Donkey Kicks",
    icon: "donkeykick",
    youtubeId: "BwW-tyvs6JY",
    muscleGroup: "glutes",
    secondaryGroups: ["hamstrings", "abs"],
    difficulty: "Beginner",
    targetReps: 16,
    targetSets: 3,
    restSeconds: 20,
    idealSecPerRep: 2.0,
    met: 5.5,
    muscle: "Glutes Sculpt & Hamstrings",
    instructions:
      "Start on all fours with hands under shoulders and knees under hips. Keeping knee bent at 90 degrees, drive one heel toward the ceiling and lower with control.",
    cues: ["Keep 90° knee bend", "Core braced, flat lower back", "Squeeze glute at top"],
    formTipShaky: "Avoid arching your lower back at the top — stop once your thigh is parallel to the floor.",
    formTipShakyHi: "Kamar ko zyada mat modo — sirf glute se heel upar lift karo."
  },
  kneepushup: {
    id: "kneepushup",
    name: "Incline / Knee Push-Ups",
    icon: "kneepushup",
    youtubeId: "LRwwEMOQHts",
    muscleGroup: "chest",
    secondaryGroups: ["arms", "shoulders", "abs"],
    difficulty: "Beginner",
    targetReps: 14,
    targetSets: 3,
    restSeconds: 25,
    idealSecPerRep: 2.1,
    met: 6.0,
    muscle: "Chest, Arms & Posture",
    instructions:
      "Place knees on the mat with a straight line from head to knees, hands slightly wider than shoulders. Lower chest steadily and press back up smoothly.",
    cues: ["Straight line head to knees", "Elbows angled 45°", "Smooth controlled press"],
    formTipShaky: "Keep hips tucked forward in line with your torso instead of sticking glutes back.",
    formTipShakyHi: "Hips ko peechhe mat chhodo, shoulders se ghutno tak ek seedhi line rakho."
  },
  sideplank: {
    id: "sideplank",
    name: "Side Plank Hip Dips",
    icon: "sideplank",
    youtubeId: "Slwyvxyb_xk",
    muscleGroup: "abs",
    secondaryGroups: ["glutes", "shoulders"],
    difficulty: "Intermediate",
    targetReps: 14,
    targetSets: 3,
    restSeconds: 25,
    idealSecPerRep: 2.2,
    met: 5.8,
    muscle: "Waist, Obliques & Hip Tone",
    instructions:
      "Support yourself on one forearm with hips stacked sideways. Lower your bottom hip gently toward the mat and lift high by squeezing your side waist.",
    cues: ["Elbow directly under shoulder", "Hips stacked vertically", "Squeeze obliques on lift"],
    formTipShaky: "Keep your top shoulder stacked back so your torso doesn't roll forward.",
    formTipShakyHi: "Upar wala kandha peechhe rakho taaki body aage ki taraf na jhuke."
  }
};


function parseYouTubeId(input) {
  if (!input) return "";
  const trimmed = String(input).trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  const match = trimmed.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : "";
}

function makeExerciseVariant(baseKey, overrides = {}) {
  const base = EXERCISE_CATALOG[baseKey];
  return { ...base, ...overrides };
}

const WORKOUT_ROUTINES = {
  full_body: {
    id: "full_body",
    name: "Full-Body Circuit",
    tagline: "Total strength & metabolic conditioning",
    level: "All Levels",
    durationEst: "~12 mins",
    calorieEst: "~95 kcal",
    exercises: [
      makeExerciseVariant("pushups"),
      makeExerciseVariant("squats"),
      makeExerciseVariant("lunges"),
      makeExerciseVariant("plank"),
      makeExerciseVariant("jjacks"),
      makeExerciseVariant("crunches")
    ]
  },

  upper_body: {
    id: "upper_body",
    name: "Upper Body Blast",
    tagline: "Hypertrophy for chest, shoulders & arms",
    level: "Intermediate",
    durationEst: "~10 mins",
    calorieEst: "~85 kcal",
    exercises: [
      makeExerciseVariant("pushups", {
        name: "Standard Push-Ups",
        targetReps: 14,
        muscle: "Chest & Shoulders",
        instructions: "Shoulder-width grip, full depth chest to floor, drive lock-out at top.",
        cues: ["Core locked", "Neutral cervical spine", "Controlled descent"]
      }),
      makeExerciseVariant("shouldertap"),
      makeExerciseVariant("plank", {
        name: "Isometric Forearm Plank",
        holdSeconds: 45,
        muscle: "Core & Shoulder Girdle",
        instructions: "Pack shoulders down, engage lats, and hold firm neutral posture.",
        cues: ["Active shoulder protraction", "Breathe into ribcage", "Squeeze quads"]
      }),
      makeExerciseVariant("armcircles"),
      makeExerciseVariant("tricepdip"),
      makeExerciseVariant("superman")
    ]
  },

  core_abs: {
    id: "core_abs",
    name: "Core & Abs Shredder",
    tagline: "Targeted abdominal stability & flexion",
    level: "Intense",
    durationEst: "~9 mins",
    calorieEst: "~75 kcal",
    exercises: [
      makeExerciseVariant("plank", {
        name: "High Plank Hold",
        holdSeconds: 50,
        met: 5.0,
        muscle: "Transverse Abdominis",
        instructions: "Lock in full core bracing, distribute weight evenly through palms and toes.",
        cues: ["Tuck pelvis slightly", "Push floor away", "Firm glute squeeze"]
      }),
      makeExerciseVariant("crunches", {
        targetReps: 20,
        met: 7.0,
        muscle: "Internal/External Obliques",
        instructions: "Slow, focused rotation bringing elbow toward contralateral knee.",
        cues: ["Pause at peak contraction", "Do not pull cervical spine", "Full extension"]
      }),
      makeExerciseVariant("legraise"),
      makeExerciseVariant("climber")
    ]
  },

  lower_body: {
    id: "lower_body",
    name: "Legs & Glutes Power",
    tagline: "Quad, hamstring and posterior chain focus",
    level: "Intermediate",
    durationEst: "~11 mins",
    calorieEst: "~90 kcal",
    exercises: [
      makeExerciseVariant("squats", {
        name: "Deep Tempo Squats",
        targetReps: 16,
        met: 7.8,
        idealSecPerRep: 2.8,
        muscle: "Quads & Glute Max",
        instructions: "3 seconds down, 1 second pause at bottom parallel depth, explode upward.",
        cues: ["Chest proud", "Drive knees outward", "Drive through ground"]
      }),
      makeExerciseVariant("lunges", {
        name: "Walking / Stationary Lunges",
        targetReps: 14,
        met: 7.5,
        muscle: "Glutes & Hamstrings",
        instructions: "Deep 90-degree bend with front shin nearly vertical, power through front heel.",
        cues: ["Keep core braced", "Vertical torso angle", "Explosive rebound"]
      }),
      makeExerciseVariant("wallsit"),
      makeExerciseVariant("glutebridge"),
      makeExerciseVariant("highknees")
    ]
  },

  sculpt_tone: {
    id: "sculpt_tone",
    name: "Sculpt & Tone Flow",
    tagline: "Glutes, waist, posture & lean upper-body toning",
    level: "All Levels",
    durationEst: "~11 mins",
    calorieEst: "~80 kcal",
    exercises: [
      makeExerciseVariant("kneepushup"),
      makeExerciseVariant("sumosquat"),
      makeExerciseVariant("donkeykick"),
      makeExerciseVariant("sideplank"),
      makeExerciseVariant("glutebridge"),
      makeExerciseVariant("plank", {
        holdSeconds: 35
      })
    ]
  }
};

// Default fallback routine pointer
let WORKOUT_ROUTINE = WORKOUT_ROUTINES.full_body.exercises;

/* ------------------------------------------------------------
   RULE-BASED FORM-FEEDBACK & LIVE COACHING ENGINE
   ------------------------------------------------------------
   Evaluates user-logged reps, set duration (tempo), set-to-set
   fatigue, and self-reported feel ('clean' | 'shaky' | 'easy').
   ------------------------------------------------------------ */
function getFormFeedback(exercise, repsLogged, targetOverride) {
  const target = targetOverride || exercise.targetReps;
  const ratio = target > 0 ? repsLogged / target : 1;

  if (repsLogged <= 0) {
    return {
      tone: "warn",
      message: "Set skipped or 0 reps logged — even a partial set promotes muscle stimulus!",
      messageHi: "Set skip mat karo — thoda bhi try karna fayda karta hai."
    };
  }
  if (ratio < 0.6) {
    return {
      tone: "warn",
      message: `Under target (${repsLogged}/${target}). Lower tempo next set to ensure full range of motion.`,
      messageHi: `Target se kam (${repsLogged}/${target}) — agle set mein pace slow rakh ke poore reps try karo.`
    };
  }
  if (ratio < 0.9) {
    return {
      tone: "neutral",
      message: `Very close to target (${repsLogged}/${target})! Lock in your breathing and push for 1–2 more reps.`,
      messageHi: `Target ke kaafi close (${repsLogged}/${target})! Form pe focus rakhte hue 1–2 reps aur push karo.`
    };
  }
  if (ratio <= 1.15) {
    return {
      tone: "good",
      message: `Solid set! Execution right on target (${repsLogged}/${target} reps). Maintain this cadence!`,
      messageHi: `Solid set! Target ke bilkul aas-paas (${repsLogged}/${target}) — form consistent rakho.`
    };
  }
  return {
    tone: "great",
    message: `Outstanding! Exceeded target (${repsLogged}/${target} reps). Progressive overload unlocked!`,
    messageHi: `Target se zyada (${repsLogged}/${target})! Agli baar thoda difficulty badha sakte ho.`
  };
}

function getRestFeedback(exercise, restTakenSeconds) {
  const recommended = exercise.restSeconds;
  if (restTakenSeconds < recommended * 0.5) {
    return {
      tone: "warn",
      message: `Rest cut short (${restTakenSeconds}s vs ${recommended}s recommended). Allow ATP-CP energy replenishment.`,
      messageHi: `Bahut jaldi wapas aa gaye (${restTakenSeconds}s) — muscles ko thoda aur rest do.`
    };
  }
  if (restTakenSeconds > recommended * 1.8) {
    return {
      tone: "neutral",
      message: `Extended rest (${restTakenSeconds}s). Stay warm and keep your heart rate primed for the next set!`,
      messageHi: `Lamba rest ho gaya (${restTakenSeconds}s) — momentum banaye rakhne ke liye thoda jaldi shuru karo.`
    };
  }
  return {
    tone: "good",
    message: `Optimal recovery timing (~${restTakenSeconds}s). Heart rate primed for peak output!`,
    messageHi: `Rest timing perfect thi (~${restTakenSeconds}s) — isi rhythm ko maintain rakho.`
  };
}

function evaluateSetCoaching({
  exercise,
  repsLogged,
  targetReps,
  setNumber,
  setDurationSec,
  feelTag = "clean",
  prevSetReps = null
}) {
  const base = exercise.isHold
    ? {
        tone: "good",
        message: "Hold logged! Core brace and posture stability maintained.",
        messageHi: "Hold complete — core aur posture bilkul stable rakhi!"
      }
    : getFormFeedback(exercise, repsLogged, targetReps);

  const insights = [];
  let scoreDelta = 0;
  let extraRestSec = 0;
  let tempoLabel = exercise.isHold ? "Isometric" : "Manual";

  // 1. Volume / Target scoring
  if (exercise.isHold) {
    scoreDelta += 3;
  } else {
    const ratio = targetReps > 0 ? repsLogged / targetReps : 1;
    if (ratio >= 1.1) scoreDelta += 5;
    else if (ratio >= 0.9) scoreDelta += 3;
    else if (ratio >= 0.6) scoreDelta -= 2;
    else scoreDelta -= 6;
  }

  // 2. Tempo / Cadence rule (only if user took meaningful time or logged reps fast)
  if (!exercise.isHold && repsLogged >= 4 && setDurationSec > 0) {
    const secPerRep = setDurationSec / repsLogged;
    const ideal = exercise.idealSecPerRep || 2.0;
    tempoLabel = `${secPerRep.toFixed(1)}s/rep`;

    if (secPerRep < Math.max(0.45, ideal * 0.45)) {
      scoreDelta -= 5;
      insights.push({
        tone: "warn",
        en: `Fast tempo (${secPerRep.toFixed(1)}s/rep). Slow the lowering phase for better control.`,
        hi: `Bahut tez reps (${secPerRep.toFixed(1)}s/rep) — neeche aate waqt thoda control rakho.`
      });
    } else if (secPerRep >= ideal * 0.7 && secPerRep <= ideal * 2.0) {
      scoreDelta += 3;
      insights.push({
        tone: "good",
        en: `Controlled cadence (${secPerRep.toFixed(1)}s/rep) — optimal time under tension.`,
        hi: `Perfect speed (${secPerRep.toFixed(1)}s/rep) — muscles par sahi tension aa raha hai.`
      });
    }
  }

  // 3. Set-to-set fatigue rule
  if (!exercise.isHold && setNumber > 1 && prevSetReps && prevSetReps > 0) {
    const dropPct = Math.round(((prevSetReps - repsLogged) / prevSetReps) * 100);
    if (dropPct >= 30) {
      scoreDelta -= 4;
      extraRestSec = 15;
      insights.push({
        tone: "warn",
        en: `Fatigue drop (-${dropPct}% vs Set ${setNumber - 1}). Adding +15s recovery rest.`,
        hi: `Fatigue dikh raha hai (-${dropPct}% pichhle set se) — +15s extra rest add kar diya.`
      });
    } else if (repsLogged >= prevSetReps) {
      scoreDelta += 2;
      insights.push({
        tone: "good",
        en: `Zero stamina drop across Set ${setNumber} — strong muscular endurance!`,
        hi: `Set ${setNumber} mein bhi stamina solid hai — koi drop nahi!`
      });
    }
  }

  // 4. Self-check form tag rule
  if (feelTag === "shaky") {
    scoreDelta -= 4;
    extraRestSec = Math.max(extraRestSec, 10);
    insights.push({
      tone: "warn",
      en: exercise.formTipShaky || "Reset your posture and tighten your core before next set.",
      hi: exercise.formTipShakyHi || "Agle set se pehle posture reset karo aur core tight rakho."
    });
  } else if (feelTag === "easy") {
    scoreDelta += 4;
    insights.push({
      tone: "great",
      en: exercise.isHold
        ? "Felt easy! Try adding +10s to your next hold or squeeze harder."
        : "Felt easy! Push +2 extra reps or add a 2-sec pause at the bottom.",
      hi: exercise.isHold
        ? "Aasan laga? Agli baar +10s zyada hold karo!"
        : "Aasan laga? Agle set mein +2 extra reps ya slow tempo try karo!"
    });
  } else {
    scoreDelta += 2;
  }

  return {
    base,
    insights,
    scoreDelta,
    extraRestSec,
    tempoLabel
  };
}

function getWorkoutStreakDays(sessions) {
  if (!sessions || !sessions.length) return 0;
  const dayKeys = new Set(
    sessions.map((s) => {
      const d = new Date(s.date);
      return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
    })
  );

  let streak = 0;
  const cursor = new Date();
  const todayKey = `${cursor.getFullYear()}-${cursor.getMonth()}-${cursor.getDate()}`;
  if (!dayKeys.has(todayKey)) {
    cursor.setDate(cursor.getDate() - 1);
  }

  while (true) {
    const key = `${cursor.getFullYear()}-${cursor.getMonth()}-${cursor.getDate()}`;
    if (!dayKeys.has(key)) break;
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

/* ------------------------------------------------------------
   BILINGUAL MOTIVATIONAL VOICE & HYPE LIBRARY
   ------------------------------------------------------------ */
const MOTIVATION_LINES = {
  halfway: {
    en: [
      "Halfway there! Keep your breathing steady and push!",
      "50 percent done! Stay locked in on your form!",
      "Halfway mark hit — don't slow down now!"
    ],
    hi: [
      "Aadha set ho gaya! Rukna mat, pace banaye rakho!",
      "50 percent complete! Form tight rakho aur push karo!",
      "Bahut badhiya! Bas aadha aur bacha hai, chalte raho!"
    ]
  },
  finalPush: {
    en: [
      "Final reps! Empty the tank and finish strong!",
      "Almost there! Lock your core and drive through!",
      "Last push — make every rep count!"
    ],
    hi: [
      "Aakhri kuch reps! Poori jaan laga do!",
      "Bas khatam hone wala hai — strong finish karo!",
      "Last push! Har ek rep clean nikaalo!"
    ]
  },
  hype: {
    en: [
      "You're stronger than your excuses. Let's crush this set!",
      "Discipline beats motivation every single day. Keep moving!",
      "Control the tempo, own the burn, unlock beast mode!",
      "Every rep builds a better version of you. Stay relentless!"
    ],
    hi: [
      "Aaj rukna nahi hai — har rep ke saath stronger ban rahe ho!",
      "Thakan sirf dimaag mein hoti hai, muscles abhi aur kar sakti hain!",
      "Beast mode on! Apna best set nikaalo abhi!",
      "Consistency hi asli power hai — chalo ek aur solid set!"
    ]
  }
};

function getMotivationLine(category, lang = "en") {
  const pool = MOTIVATION_LINES[category] || MOTIVATION_LINES.hype;
  const list = pool[lang === "hi" ? "hi" : "en"] || pool.en;
  return list[Math.floor(Math.random() * list.length)];
}

