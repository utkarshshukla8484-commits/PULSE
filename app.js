/* ============================================================
   app.js — PULSE Fitness Intelligence & Workout State Machine
   ------------------------------------------------------------
   Zero-Backend Client-Side Engine (v3.0):
     1. Web Audio Synthesizer (real-time waveform generation)
     2. Web Speech API (hands-free vocal coaching)
     3. Personalized MET Calorie Engine (Weight + Active vs Rest)
     4. Live Form-Feedback Panel (Tempo, Fatigue & Form-Check Rules)
     5. Guided Auto-Rep Pacer (Metronome Cadence Mode)
     6. Custom Routine Builder + 7-Day Activity & Streak Analytics
     7. HTML5 Canvas Confetti & Keyboard Shortcuts
   ============================================================ */

const STORAGE_KEYS = {
  SESSIONS: "pulse_sessions",
  PROFILE: "pulse_profile",
  CUSTOM_ROUTINE: "pulse_custom_routine",
  CUSTOM_VIDEOS: "pulse_custom_videos",
};

function getCustomVideoMap() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_VIDEOS) || "{}");
  } catch (e) {
    return {};
  }
}

function getExerciseYouTubeId(ex) {
  if (!ex) return "";
  const customMap = getCustomVideoMap();
  return customMap[ex.id] || ex.youtubeId || "";
}

function saveCustomYouTubeId(exId, ytId) {
  try {
    const map = getCustomVideoMap();
    map[exId] = ytId;
    localStorage.setItem(STORAGE_KEYS.CUSTOM_VIDEOS, JSON.stringify(map));
  } catch (e) {}
}

function mountYouTubeEmbed(frameContainer, externalLinkEl, ytId) {
  if (!frameContainer || !ytId) return;
  const watchUrl = `https://www.youtube.com/watch?v=${ytId}`;
  if (externalLinkEl) {
    externalLinkEl.href = watchUrl;
  }

  // YouTube blocks iframe embeds (Error 153) on file:// origins with no HTTP Referer
  if (window.location.protocol === "file:") {
    frameContainer.innerHTML = `
      <a class="yt-file-fallback" href="${watchUrl}" target="_blank" rel="noopener noreferrer">
        <img src="https://i.ytimg.com/vi/${ytId}/hqdefault.jpg" alt="YouTube exercise preview" loading="lazy" />
        <div class="yt-file-overlay">
          <span class="yt-thumb-play">▶ Watch on YouTube</span>
          <span class="yt-file-note">Inline embed needs Live Server (http://) — click to play on YouTube</span>
        </div>
      </a>
    `;
    return;
  }

  frameContainer.innerHTML = `<iframe src="https://www.youtube.com/embed/${ytId}?autoplay=1&mute=1&rel=0&playsinline=1" title="Exercise Form Video" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
}

function clearYouTubeEmbed(frameContainer) {
  if (frameContainer) frameContainer.innerHTML = "";
}

// ---------------- App State ----------------
const state = {
  selectedRoutineKey: "full_body",
  currentExerciseIndex: 0,
  currentSet: 1,
  currentReps: 0,
  holdSecondsLeft: 0,
  holdInterval: null,
  holdRunning: false,
  restSecondsLeft: 0,
  restInterval: null,
  restTotalSeconds: 30,
  restActiveSeconds: 0,
  sessionStartTime: null,
  setStartedAt: null,
  activeSeconds: 0,
  activeTimerInterval: null,
  isPaused: false,
  currentScreen: "wiki",
  selectedMuscle: "all",
  wikiDifficulty: "all",
  wikiSearch: "",
  anatomyView: "both",
  anatomyGender: "male",
  preferredVoiceURI: "",
  activeTempRoutine: null,
  modalExerciseId: null,
  soundEnabled: true,
  voiceEnabled: true,
  beatEnabled: false,
  beatInterval: null,
  beatStep: 0,
  lang: "en", // "en" | "hi"
  weightKg: 70,
  difficultyScale: 1, // 0.8 | 1 | 1.25
  selectedFeel: "clean", // "clean" | "shaky" | "easy"
  formScore: 90,
  coachFeed: [],
  pacerActive: false,
  pacerInterval: null,
  pacerTickPhase: 0,
  halfwayAnnounced: false,
  finalPushAnnounced: false,
  readyInterval: null,
  caloriesBurned: 0,
  log: [], // { exerciseId, exerciseName, set, reps, targetReps, isHold, durationSec, feelTag, met }
  feedbackTimeout: null,
};

// ---------------- DOM References ----------------
const screens = {
  wiki: document.getElementById("screen-wiki"),
  start: document.getElementById("screen-start"),
  player: document.getElementById("screen-player"),
  rest: document.getElementById("screen-rest"),
  summary: document.getElementById("screen-summary"),
};

function showScreen(name) {
  state.currentScreen = name;
  Object.values(screens).forEach((s) => {
    if (s && s.classList.contains("active")) {
      s.classList.remove("active");
    }
  });
  if (screens[name]) screens[name].classList.add("active");

  const modeBar = document.getElementById("mode-switcher-bar");
  if (modeBar) {
    modeBar.style.display = name === "wiki" || name === "start" ? "inline-flex" : "none";
  }
  const btnWiki = document.getElementById("btn-mode-wiki");
  const btnRoutines = document.getElementById("btn-mode-routines");
  if (btnWiki) btnWiki.classList.toggle("active", name === "wiki");
  if (btnRoutines) btnRoutines.classList.toggle("active", name === "start");
}

// ---------------- Profile & Custom Routine Persistence ----------------
function loadProfileSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROFILE) || "{}");
    if (saved.weightKg && saved.weightKg >= 35 && saved.weightKg <= 180) {
      state.weightKg = Number(saved.weightKg);
    }
    if ([0.8, 1, 1.25].includes(Number(saved.difficultyScale))) {
      state.difficultyScale = Number(saved.difficultyScale);
    }
    if (saved.anatomyGender === "male" || saved.anatomyGender === "female") {
      state.anatomyGender = saved.anatomyGender;
    }
    if (saved.preferredVoiceURI) {
      state.preferredVoiceURI = saved.preferredVoiceURI;
    }
  } catch (e) {
    // fallback to defaults
  }

  const weightInput = document.getElementById("input-user-weight");
  if (weightInput) weightInput.value = state.weightKg;

  document.querySelectorAll(".diff-pill").forEach((pill) => {
    pill.classList.toggle("active", Number(pill.dataset.scale) === state.difficultyScale);
  });
  document.querySelectorAll(".gender-pill").forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.gender === state.anatomyGender);
  });
}

function saveProfileSettings() {
  try {
    localStorage.setItem(
      STORAGE_KEYS.PROFILE,
      JSON.stringify({
        weightKg: state.weightKg,
        difficultyScale: state.difficultyScale,
        anatomyGender: state.anatomyGender,
        preferredVoiceURI: state.preferredVoiceURI,
      })
    );
  } catch (e) {
    // ignore storage errors
  }
}

function getCustomRoutine() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_ROUTINE) || "null");
    if (saved && Array.isArray(saved.exercises) && saved.exercises.length > 0) {
      return saved;
    }
  } catch (e) {
    // ignore
  }
  return {
    id: "custom",
    name: "My Custom Mix",
    tagline: "Personalized zero-backend circuit built by you",
    level: "Custom",
    durationEst: "~8 mins",
    calorieEst: "~70 kcal",
    exercises: [
      makeExerciseVariant("pushups"),
      makeExerciseVariant("squats"),
      makeExerciseVariant("plank"),
      makeExerciseVariant("climber"),
    ],
  };
}

// ---------------- Web Audio API Synthesizer ----------------
let audioCtx = null;
function getAudioContext() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audioCtx = new AudioContext();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

function playSynthTone(freq, type = "sine", duration = 0.12, gainLevel = 0.15) {
  if (!state.soundEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gain.gain.setValueAtTime(gainLevel, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {
    // AudioContext blocked or not supported
  }
}

function soundRepClick(reps = 1, target = 12) {
  // Pentatonic pitch escalation as reps approach target
  const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
  const progress = target > 0 ? Math.min(1, reps / target) : 0.5;
  const idx = Math.min(scale.length - 1, Math.floor(progress * (scale.length - 1)));
  playSynthTone(scale[idx], "triangle", 0.09, 0.2);
}
function soundPacerBeat(isUp) {
  playSynthTone(isUp ? 660 : 440, "sine", 0.07, 0.11);
}
function soundHalfwayBoost() {
  playSynthTone(587.33, "triangle", 0.12, 0.22);
  setTimeout(() => playSynthTone(880.0, "sine", 0.18, 0.24), 90);
}
function soundFinalPush() {
  playSynthTone(659.25, "sawtooth", 0.08, 0.12);
  setTimeout(() => playSynthTone(783.99, "triangle", 0.12, 0.18), 80);
  setTimeout(() => playSynthTone(1046.5, "sine", 0.22, 0.22), 160);
}
function soundHypeChord() {
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
    setTimeout(() => playSynthTone(f, "triangle", 0.24, 0.2), i * 55);
  });
}
function soundTargetHit() {
  playSynthTone(784, "sine", 0.18, 0.25);
  setTimeout(() => playSynthTone(1046, "sine", 0.22, 0.25), 90);
  setTimeout(() => playSynthTone(1318.5, "triangle", 0.28, 0.22), 180);
}
function soundCountdownTick() {
  playSynthTone(440, "sine", 0.06, 0.18);
}
function soundGoChime() {
  playSynthTone(523, "sine", 0.12, 0.2);
  setTimeout(() => playSynthTone(659, "sine", 0.15, 0.25), 100);
  setTimeout(() => playSynthTone(1046, "sine", 0.3, 0.3), 220);
}
function soundVictoryFanfare() {
  const notes = [523, 659, 784, 1046, 1318.5];
  notes.forEach((note, idx) => {
    setTimeout(() => playSynthTone(note, "triangle", 0.28, 0.24), idx * 120);
  });
}

// ---------------- Synthesized Gym Beat Groove (118 BPM) ----------------
function playDrumKick(ctx) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(135, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(42, ctx.currentTime + 0.11);
  gain.gain.setValueAtTime(0.24, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.15);
}

function playDrumHat(ctx) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "square";
  osc.frequency.setValueAtTime(6200, ctx.currentTime);
  gain.gain.setValueAtTime(0.025, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.035);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.04);
}

function startWorkoutBeat() {
  clearInterval(state.beatInterval);
  if (!state.beatEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  // 118 BPM eighth-note step (~254ms)
  state.beatStep = 0;
  state.beatInterval = setInterval(() => {
    if (!state.beatEnabled || !state.soundEnabled || state.isPaused) return;
    if (state.currentScreen === "start" || state.currentScreen === "summary") return;
    const c = getAudioContext();
    if (!c) return;

    const step = state.beatStep % 8;
    if (step === 0 || step === 4 || step === 6) {
      playDrumKick(c);
    }
    if (step % 2 === 1) {
      playDrumHat(c);
    }
    if (step === 0 || step === 3) {
      playSynthTone(step === 0 ? 98 : 110, "triangle", 0.14, 0.07);
    }
    state.beatStep++;
  }, 254);
}

function stopWorkoutBeat() {
  clearInterval(state.beatInterval);
  state.beatInterval = null;
}

function triggerStagePulse() {
  const stage = document.getElementById("exercise-stage");
  if (!stage) return;
  stage.classList.remove("stage-pulse");
  void stage.offsetWidth;
  stage.classList.add("stage-pulse");
}

// ---------------- Web Speech API (Natural Voice Coach & Pronunciation Fix) ----------------
function cleanSpeechText(text) {
  if (!text) return "";
  return String(text)
    .replace(/\bpush[- ]?ups?\b/gi, "push ups")
    .replace(/\bsit[- ]?ups?\b/gi, "sit ups")
    .replace(/\bpull[- ]?ups?\b/gi, "pull ups")
    .replace(/\bwall[- ]?sit\b/gi, "wall sit")
    .replace(/\bdeltoid\b/gi, "shoulder")
    .replace(/\//g, " or ")
    .replace(/&/g, " and ")
    .replace(/(\w)-(\w)/g, "$1 $2")
    .replace(/\s+/g, " ")
    .trim();
}

function rankCoachVoice(v) {
  const name = (v.name || "").toLowerCase();
  const lang = (v.lang || "").toLowerCase();
  if (!lang.startsWith("en")) return -100;

  let score = 0;
  if (name.includes("natural") || name.includes("neural")) score += 60;
  if (name.includes("online")) score += 45;
  if (name.includes("google")) score += 40;
  if (name.includes("aria") || name.includes("jenny") || name.includes("neerja") || name.includes("sonia")) score += 30;
  if (name.includes("samantha") || name.includes("zira") || name.includes("hazel") || name.includes("rishi")) score += 20;
  if (state.lang === "hi" && (lang.includes("in") || name.includes("india") || name.includes("neerja") || name.includes("rishi"))) {
    score += 25;
  }
  if (lang === "en-us" || lang === "en-gb" || lang === "en-in") score += 10;
  if (name.includes("david") || name.includes("espeak")) score -= 10;
  return score;
}

function getAvailableEnglishVoices() {
  if (!window.speechSynthesis) return [];
  const all = window.speechSynthesis.getVoices() || [];
  const english = all.filter((v) => (v.lang || "").toLowerCase().startsWith("en"));
  return (english.length ? english : all).sort((a, b) => rankCoachVoice(b) - rankCoachVoice(a));
}

function pickBestCoachVoice() {
  const voices = getAvailableEnglishVoices();
  if (!voices.length) return null;
  if (state.preferredVoiceURI) {
    const found = voices.find((v) => v.voiceURI === state.preferredVoiceURI);
    if (found) return found;
  }
  return voices[0];
}

function populateVoiceList() {
  const sel = document.getElementById("select-coach-voice");
  if (!sel) return;
  const voices = getAvailableEnglishVoices();
  if (!voices.length) {
    sel.innerHTML = `<option value="">Default System Voice</option>`;
    return;
  }
  const best = pickBestCoachVoice();
  sel.innerHTML = voices
    .slice(0, 12)
    .map((v) => {
      const shortName = v.name
        .replace(/Microsoft |Google |Online \(Natural\) - /g, "")
        .replace(/Desktop /g, "");
      const selected = best && v.voiceURI === best.voiceURI ? "selected" : "";
      return `<option value="${v.voiceURI}" ${selected}>${shortName} (${v.lang})</option>`;
    })
    .join("");
}

if (window.speechSynthesis) {
  populateVoiceList();
  window.speechSynthesis.onvoiceschanged = populateVoiceList;
}

document.getElementById("select-coach-voice").addEventListener("change", (e) => {
  state.preferredVoiceURI = e.target.value;
  saveProfileSettings();
  speakCoach("Coach voice updated. Ready to crush push ups and squats!");
});

document.getElementById("btn-test-voice").addEventListener("click", () => {
  speakCoach("Starting Push-Ups! Keep your core tight and drive through.");
});

function speakCoach(text) {
  if (!state.voiceEnabled || !window.speechSynthesis) return;
  try {
    window.speechSynthesis.cancel();
    const cleaned = cleanSpeechText(text);
    const utterance = new SpeechSynthesisUtterance(cleaned);
    const chosenVoice = pickBestCoachVoice();
    if (chosenVoice) {
      utterance.voice = chosenVoice;
      utterance.lang = chosenVoice.lang;
    } else {
      utterance.lang = state.lang === "hi" ? "en-IN" : "en-US";
    }
    utterance.rate = 0.98;
    utterance.pitch = 1.02;
    window.speechSynthesis.speak(utterance);
  } catch (e) {
    // Voice speech fail-safe
  }
}

// ---------------- Routine & Scaling Helpers ----------------
function getScaledTargetReps(ex) {
  if (ex.isHold) return 1;
  return Math.max(4, Math.round(ex.targetReps * state.difficultyScale));
}

function getScaledHoldSeconds(ex) {
  if (!ex.isHold) return 0;
  return Math.max(15, Math.round((ex.holdSeconds || 30) * state.difficultyScale));
}

function getActiveRoutine() {
  if (state.activeTempRoutine) {
    return state.activeTempRoutine;
  }
  if (state.selectedRoutineKey === "custom") {
    return getCustomRoutine();
  }
  return WORKOUT_ROUTINES[state.selectedRoutineKey] || WORKOUT_ROUTINES.full_body;
}

function getActiveExercises() {
  return getActiveRoutine().exercises;
}

function currentExercise() {
  const list = getActiveExercises();
  return list[state.currentExerciseIndex] || list[0];
}

function estimateRoutineStats(routine) {
  let totalSec = 0;
  let estCals = 0;
  routine.exercises.forEach((ex) => {
    const sets = ex.targetSets || 3;
    const activeSetSec = ex.isHold
      ? getScaledHoldSeconds(ex)
      : getScaledTargetReps(ex) * (ex.idealSecPerRep || 2.0);
    const restSec = ex.restSeconds || 25;
    const totalExActive = activeSetSec * sets;
    const totalExRest = restSec * Math.max(0, sets - 1);
    totalSec += totalExActive + totalExRest;
    estCals += ((ex.met * 3.5 * state.weightKg) / (200 * 60)) * totalExActive;
    estCals += ((1.5 * 3.5 * state.weightKg) / (200 * 60)) * totalExRest;
  });
  return {
    mins: Math.max(2, Math.round(totalSec / 60)),
    kcal: Math.max(15, Math.round(estCals)),
  };
}

// ---------------- START SCREEN LOGIC ----------------
function renderStartScreen() {
  const routine = getActiveRoutine();
  const est = estimateRoutineStats(routine);

  const spaceIdx = routine.name.indexOf(" ");
  const titleHtml =
    spaceIdx > 0
      ? `${routine.name.slice(0, spaceIdx)}<br/>${routine.name.slice(spaceIdx + 1)}`
      : routine.name;
  document.getElementById("start-routine-title").innerHTML = titleHtml;
  document.getElementById("start-routine-sub").textContent = routine.tagline;

  const diffName =
    state.difficultyScale < 1 ? "Beginner" : state.difficultyScale > 1 ? "Pro" : routine.level;
  document.getElementById("meta-level").textContent = `⚡ ${diffName}`;
  document.getElementById("meta-duration").textContent = `⏱️ ~${est.mins} mins`;
  document.getElementById("meta-calories").textContent = `🔥 ~${est.kcal} kcal`;
  document.getElementById("meta-count").textContent = `📋 ${routine.exercises.length} Exercises`;

  // Progressive overload check from localStorage history
  const sessions = getStoredSessions();
  const prevMatch = sessions.find((s) => s.routineName === routine.name);
  const overloadBanner = document.getElementById("overload-banner");
  if (prevMatch && (prevMatch.formScore || 0) >= 88) {
    overloadBanner.style.display = "block";
    overloadBanner.textContent =
      state.lang === "hi"
        ? `📈 Pichhli baar ${routine.name} mein ${prevMatch.formScore}% Form Score tha! Aaj Intensity badhane ya +2 reps push karne ka sahi mauka hai.`
        : `📈 Last ${routine.name} session scored ${prevMatch.formScore}% form! Consider Pro intensity or pushing +2 extra reps today.`;
  } else {
    overloadBanner.style.display = "none";
  }

  const list = document.getElementById("start-exercise-list");
  list.innerHTML = routine.exercises
    .map((ex) => {
      const detail = ex.isHold
        ? `${getScaledHoldSeconds(ex)}s hold`
        : `${getScaledTargetReps(ex)} reps`;
      return `
        <li>
          <span>${ex.name}</span>
          <span class="ex-detail">${detail} &bull; ${ex.targetSets} sets</span>
          <span class="ex-muscle">${ex.muscle}</span>
        </li>
      `;
    })
    .join("");
}

// Routine tab switching
document.querySelectorAll(".routine-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".routine-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    state.selectedRoutineKey = tab.dataset.routine;
    renderStartScreen();
    playSynthTone(480, "sine", 0.08, 0.12);
  });
});

// Weight & Intensity listeners
document.getElementById("input-user-weight").addEventListener("change", (e) => {
  const val = Math.min(180, Math.max(35, Number(e.target.value) || 70));
  e.target.value = val;
  state.weightKg = val;
  saveProfileSettings();
  renderStartScreen();
});

document.querySelectorAll(".diff-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    document.querySelectorAll(".diff-pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    state.difficultyScale = Number(pill.dataset.scale) || 1;
    saveProfileSettings();
    renderStartScreen();
    playSynthTone(520, "sine", 0.06, 0.12);
  });
});

// Language switcher
document.getElementById("lang-en").addEventListener("click", () => {
  state.lang = "en";
  document.getElementById("lang-en").classList.add("active");
  document.getElementById("lang-hi").classList.remove("active");
  renderStartScreen();
});
document.getElementById("lang-hi").addEventListener("click", () => {
  state.lang = "hi";
  document.getElementById("lang-hi").classList.add("active");
  document.getElementById("lang-en").classList.remove("active");
  renderStartScreen();
});

// Topbar Sound & Voice Toggles
const btnSound = document.getElementById("btn-toggle-sound");
btnSound.addEventListener("click", () => {
  state.soundEnabled = !state.soundEnabled;
  btnSound.classList.toggle("active", state.soundEnabled);
  document.getElementById("sound-icon").textContent = state.soundEnabled ? "🔊" : "🔇";
  if (state.soundEnabled) playSynthTone(660, "sine", 0.1, 0.15);
});

const btnVoice = document.getElementById("btn-toggle-voice");
btnVoice.addEventListener("click", () => {
  state.voiceEnabled = !state.voiceEnabled;
  btnVoice.classList.toggle("active", state.voiceEnabled);
  if (state.voiceEnabled) speakCoach("Voice coach enabled.");
});

const btnBeat = document.getElementById("btn-toggle-beat");
btnBeat.addEventListener("click", () => {
  getAudioContext();
  state.beatEnabled = !state.beatEnabled;
  btnBeat.classList.toggle("active", state.beatEnabled);
  btnBeat.classList.toggle("beat-on", state.beatEnabled);
  if (state.beatEnabled) {
    startWorkoutBeat();
    playSynthTone(659.25, "triangle", 0.12, 0.16);
  } else {
    stopWorkoutBeat();
  }
});

// Start Workout -> 3-2-1 Ready Countdown
function launchRoutine(customTempRoutine = null) {
  getAudioContext();
  state.activeTempRoutine = customTempRoutine;
  const routine = getActiveRoutine();
  WORKOUT_ROUTINE = routine.exercises;

  state.currentExerciseIndex = 0;
  state.currentSet = 1;
  state.activeSeconds = 0;
  state.caloriesBurned = 0;
  state.formScore = 90;
  state.log = [];
  state.coachFeed = [];
  state.isPaused = false;

  document.getElementById("val-active-time").textContent = "00:00";
  document.getElementById("val-calories").textContent = "0";
  const btnPause = document.getElementById("btn-pause-workout");
  btnPause.textContent = "⏸️ Pause";
  btnPause.style.color = "var(--text-dim)";
  screens.player.classList.remove("is-paused");

  startReadyCountdown(routine);
}

document.getElementById("btn-start-workout").addEventListener("click", () => {
  launchRoutine(null);
});

document.getElementById("btn-exit-workout").addEventListener("click", () => {
  clearInterval(state.activeTimerInterval);
  clearInterval(state.holdInterval);
  clearInterval(state.restInterval);
  stopRepPacer();
  stopWorkoutBeat();
  setPlayerMediaMode("anim");
  state.activeTempRoutine = null;
  showScreen("wiki");
});

function startReadyCountdown(routine) {
  const overlay = document.getElementById("ready-overlay");
  const numEl = document.getElementById("ready-number");
  const exEl = document.getElementById("ready-exercise-name");
  const firstEx = currentExercise();

  exEl.textContent = firstEx.name;
  let count = 3;
  numEl.textContent = count;
  overlay.classList.add("active");
  soundCountdownTick();
  speakCoach(`Get ready for ${firstEx.name}.`);

  clearInterval(state.readyInterval);
  state.readyInterval = setInterval(() => {
    count--;
    if (count > 0) {
      numEl.textContent = count;
      soundCountdownTick();
    } else {
      beginWorkoutSession(routine);
    }
  }, 1000);
}

document.getElementById("btn-skip-ready").addEventListener("click", () => {
  beginWorkoutSession(getActiveRoutine());
});

function beginWorkoutSession(routine) {
  clearInterval(state.readyInterval);
  document.getElementById("ready-overlay").classList.remove("active");

  state.sessionStartTime = Date.now();
  startActiveTimer();
  loadExercise();
  resetCoachPanel(routine);
  showScreen("player");
  if (state.beatEnabled) startWorkoutBeat();

  soundGoChime();
  speakCoach(`Starting ${routine.name}. ${currentExercise().name}, Go!`);
}

// ---------------- ACTIVE WORKOUT TIMER & CALORIE METER ----------------
function startActiveTimer() {
  clearInterval(state.activeTimerInterval);
  state.activeTimerInterval = setInterval(() => {
    if (state.isPaused) return;

    state.activeSeconds++;
    document.getElementById("val-active-time").textContent = formatTime(state.activeSeconds);

    // Resting MET (1.5) during rest screen vs active exercise MET during player screen
    const ex = currentExercise();
    const met = state.currentScreen === "rest" ? 1.5 : ex && ex.met ? ex.met : 7.0;
    const calsPerSec = (met * 3.5 * state.weightKg) / (200 * 60);
    state.caloriesBurned += calsPerSec;
    document.getElementById("val-calories").textContent = Math.round(state.caloriesBurned);
  }, 1000);
}

// Pause / Resume Workout
const btnPause = document.getElementById("btn-pause-workout");
function togglePauseWorkout() {
  state.isPaused = !state.isPaused;
  btnPause.textContent = state.isPaused ? "▶️ Resume" : "⏸️ Pause";
  btnPause.style.color = state.isPaused ? "var(--warn)" : "var(--text-dim)";
  screens.player.classList.toggle("is-paused", state.isPaused);
  if (state.isPaused) {
    speakCoach("Workout paused.");
  } else {
    speakCoach("Resuming workout.");
  }
}
btnPause.addEventListener("click", togglePauseWorkout);

// ---------------- PLAYER SCREEN LOGIC ----------------
function setPlayerMediaMode(mode) {
  const stage = document.getElementById("exercise-stage");
  const vidWrap = document.getElementById("player-video-wrap");
  const frame = document.getElementById("player-yt-frame");
  const ext = document.getElementById("player-yt-external");
  const btnAnim = document.getElementById("btn-player-mode-anim");
  const btnVid = document.getElementById("btn-player-mode-video");

  if (mode === "video") {
    const ytId = getExerciseYouTubeId(currentExercise());
    stage.style.display = "none";
    vidWrap.style.display = "block";
    btnAnim.classList.remove("active");
    btnVid.classList.add("active");
    mountYouTubeEmbed(frame, ext, ytId);
  } else {
    stage.style.display = "flex";
    vidWrap.style.display = "none";
    btnAnim.classList.add("active");
    btnVid.classList.remove("active");
    clearYouTubeEmbed(frame);
  }
}

document.getElementById("btn-player-mode-anim").addEventListener("click", () => setPlayerMediaMode("anim"));
document.getElementById("btn-player-mode-video").addEventListener("click", () => setPlayerMediaMode("video"));

function loadExercise() {
  const ex = currentExercise();
  const routine = getActiveRoutine();
  stopRepPacer();
  setPlayerMediaMode("anim");

  state.currentReps = 0;
  state.halfwayAnnounced = false;
  state.finalPushAnnounced = false;
  state.setStartedAt = Date.now();
  setFeelSelection("clean");

  document.getElementById("player-routine-indicator").textContent = routine.name;
  document.getElementById("exercise-name").textContent = ex.name;
  document.getElementById("exercise-muscle").textContent = `Target: ${ex.muscle}`;
  document.getElementById("exercise-instructions").textContent = ex.instructions;
  document.getElementById("exercise-icon").innerHTML = EXERCISE_ICONS[ex.icon] || "";

  const cuesContainer = document.getElementById("cue-chips");
  cuesContainer.innerHTML =
    ex.cues && ex.cues.length
      ? ex.cues.map((c) => `<span class="cue-chip">🎯 ${c}</span>`).join("")
      : "";

  const totalExercises = getActiveExercises().length;
  document.getElementById("exercise-index-label").textContent = `Exercise ${
    state.currentExerciseIndex + 1
  } / ${totalExercises}`;
  document.getElementById("set-index-label").textContent = `Set ${state.currentSet} / ${ex.targetSets}`;

  const progressPct =
    ((state.currentExerciseIndex + (state.currentSet - 1) / ex.targetSets) / totalExercises) * 100;
  document.getElementById("player-progress-fill").style.width = `${progressPct}%`;

  hideFeedback();

  if (ex.isHold) {
    document.getElementById("rep-mode").style.display = "none";
    document.getElementById("hold-mode").style.display = "flex";
    setupHoldMode(ex);
  } else {
    document.getElementById("rep-mode").style.display = "flex";
    document.getElementById("hold-mode").style.display = "none";
    document.getElementById("rep-counter").textContent = "0";
    document.getElementById("rep-target").textContent = `Target: ${getScaledTargetReps(ex)}`;
    resetRepCounterColor();
  }
}

// 1-Tap Form Check Pills
function setFeelSelection(feel) {
  state.selectedFeel = feel;
  document.querySelectorAll(".feel-pill").forEach((p) => {
    p.classList.toggle("active", p.dataset.feel === feel);
  });
}
document.querySelectorAll(".feel-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    setFeelSelection(pill.dataset.feel);
    playSynthTone(520, "sine", 0.05, 0.08);
  });
});

// Rep buttons
function incrementRep() {
  const ex = currentExercise();
  const target = getScaledTargetReps(ex);
  state.currentReps++;
  bumpRepCounter();
  soundRepClick(state.currentReps, target);
}

document.getElementById("btn-rep-plus").addEventListener("click", incrementRep);

document.getElementById("btn-rep-minus").addEventListener("click", () => {
  const target = getScaledTargetReps(currentExercise());
  state.currentReps = Math.max(0, state.currentReps - 1);
  bumpRepCounter();
  soundRepClick(state.currentReps, target);
});

document.getElementById("btn-rep-quick-target").addEventListener("click", () => {
  const ex = currentExercise();
  state.currentReps = getScaledTargetReps(ex);
  bumpRepCounter();
  soundTargetHit();
});

document.getElementById("btn-rep-quick-plus5").addEventListener("click", () => {
  const target = getScaledTargetReps(currentExercise());
  state.currentReps += 5;
  bumpRepCounter();
  soundRepClick(state.currentReps, target);
});

function resetRepCounterColor() {
  const el = document.getElementById("rep-counter");
  el.style.color = "var(--accent)";
  el.style.textShadow = "0 0 36px rgba(205,251,70,0.35)";
}

function bumpRepCounter() {
  const el = document.getElementById("rep-counter");
  el.textContent = state.currentReps;
  el.classList.remove("bump");
  void el.offsetWidth;
  el.classList.add("bump");
  triggerStagePulse();

  const ex = currentExercise();
  const target = getScaledTargetReps(ex);
  if (!ex.isHold) {
    // Motivational halfway & final push cues
    const half = Math.ceil(target / 2);
    if (!state.halfwayAnnounced && target >= 6 && state.currentReps === half) {
      state.halfwayAnnounced = true;
      soundHalfwayBoost();
      speakCoach(getMotivationLine("halfway", state.lang));
    } else if (!state.finalPushAnnounced && target >= 8 && state.currentReps === target - 3) {
      state.finalPushAnnounced = true;
      soundFinalPush();
      speakCoach(getMotivationLine("finalPush", state.lang));
    }
  }

  if (!ex.isHold && state.currentReps >= target) {
    el.style.color = "var(--good)";
    el.style.textShadow = "0 0 40px rgba(111,227,163,0.5)";
    if (state.currentReps === target) {
      soundTargetHit();
    }
  } else {
    resetRepCounterColor();
  }
}

// ---------------- AUTO-REP PACER (METRONOME MODE) ----------------
const btnPacer = document.getElementById("btn-toggle-pacer");
const pacerIndicator = document.getElementById("pacer-indicator");
const pacerPhase = document.getElementById("pacer-phase");

function stopRepPacer() {
  clearInterval(state.pacerInterval);
  state.pacerActive = false;
  state.pacerTickPhase = 0;
  if (btnPacer) {
    btnPacer.classList.remove("active");
    btnPacer.textContent = "⏱️ Auto-Pace: OFF";
  }
  if (pacerIndicator) pacerIndicator.style.display = "none";
}

function startRepPacer() {
  const ex = currentExercise();
  if (ex.isHold) return;
  stopRepPacer();

  state.pacerActive = true;
  btnPacer.classList.add("active");
  btnPacer.textContent = "⏱️ Auto-Pace: ON";
  pacerIndicator.style.display = "inline-flex";

  const halfCycleMs = Math.max(450, Math.round(((ex.idealSecPerRep || 2.0) * 1000) / 2));
  pacerPhase.textContent = "CADENCE: LOWER SLOWLY...";
  soundPacerBeat(false);

  state.pacerInterval = setInterval(() => {
    if (state.isPaused || state.currentScreen !== "player") return;
    state.pacerTickPhase = (state.pacerTickPhase + 1) % 2;

    if (state.pacerTickPhase === 1) {
      pacerPhase.textContent = "CADENCE: DRIVE UP!";
      soundPacerBeat(true);
    } else {
      state.currentReps++;
      bumpRepCounter();
      pacerPhase.textContent = "CADENCE: LOWER SLOWLY...";
      soundPacerBeat(false);

      const target = getScaledTargetReps(ex);
      if (state.currentReps >= target) {
        stopRepPacer();
        speakCoach("Target reps reached! Log your set.");
      }
    }
  }, halfCycleMs);
}

btnPacer.addEventListener("click", () => {
  if (state.pacerActive) stopRepPacer();
  else startRepPacer();
});

// Skip exercise navigation
document.getElementById("btn-prev-exercise").addEventListener("click", () => {
  if (state.currentExerciseIndex > 0) {
    state.currentExerciseIndex--;
    state.currentSet = 1;
    loadExercise();
    playSynthTone(400, "sine", 0.08, 0.15);
  }
});
document.getElementById("btn-next-exercise").addEventListener("click", () => {
  const total = getActiveExercises().length;
  if (state.currentExerciseIndex < total - 1) {
    state.currentExerciseIndex++;
    state.currentSet = 1;
    loadExercise();
    playSynthTone(500, "sine", 0.08, 0.15);
  }
});

// ---------------- HOLD MODE HANDLING ----------------
function setupHoldMode(ex) {
  clearInterval(state.holdInterval);
  state.holdRunning = false;
  const totalHold = getScaledHoldSeconds(ex);
  state.holdSecondsLeft = totalHold;
  document.getElementById("btn-hold-toggle").textContent = "Start Hold";
  updateHoldRing(1);
  document.getElementById("hold-ring-time").textContent = formatTime(state.holdSecondsLeft);
}

function toggleHoldTimer() {
  const ex = currentExercise();
  const totalHold = getScaledHoldSeconds(ex);
  if (state.holdRunning) {
    clearInterval(state.holdInterval);
    state.holdRunning = false;
    document.getElementById("btn-hold-toggle").textContent = "Resume Hold";
    return;
  }

  state.holdRunning = true;
  document.getElementById("btn-hold-toggle").textContent = "Holding… (Pause)";
  speakCoach(`Hold for ${state.holdSecondsLeft} seconds.`);

  state.holdInterval = setInterval(() => {
    if (state.isPaused) return;

    state.holdSecondsLeft--;
    const fraction = state.holdSecondsLeft / totalHold;
    updateHoldRing(fraction);
    document.getElementById("hold-ring-time").textContent = formatTime(state.holdSecondsLeft);

    if (state.holdSecondsLeft === Math.ceil(totalHold / 2) && !state.halfwayAnnounced) {
      state.halfwayAnnounced = true;
      soundHalfwayBoost();
      speakCoach(getMotivationLine("halfway", state.lang));
    }

    if (state.holdSecondsLeft === 5 && !state.finalPushAnnounced) {
      state.finalPushAnnounced = true;
      soundFinalPush();
      speakCoach(getMotivationLine("finalPush", state.lang));
    }

    if (state.holdSecondsLeft <= 3 && state.holdSecondsLeft > 0) {
      soundCountdownTick();
      triggerStagePulse();
    }

    if (state.holdSecondsLeft <= 0) {
      clearInterval(state.holdInterval);
      state.holdRunning = false;
      state.currentReps = 1;
      document.getElementById("btn-hold-toggle").textContent = "Hold Complete ✓";
      soundGoChime();
      speakCoach("Great hold!");
    }
  }, 1000);
}

document.getElementById("btn-hold-toggle").addEventListener("click", toggleHoldTimer);

document.getElementById("btn-hold-reset").addEventListener("click", () => {
  setupHoldMode(currentExercise());
});

function updateHoldRing(fraction) {
  const circumference = 440;
  document.getElementById("hold-ring-fg").style.strokeDashoffset = circumference * (1 - fraction);
}

// ---------------- LIVE FORM-FEEDBACK COACH PANEL ----------------
function resetCoachPanel(routine) {
  document.getElementById("coach-tempo-pill").textContent = "Tempo: --";
  document.getElementById("coach-score-pill").innerHTML = `Form Score: <strong>${state.formScore}%</strong>`;
  state.coachFeed = [
    {
      tag: "START",
      tone: "neutral",
      text:
        state.lang === "hi"
          ? `${routine.name} shuru! Har set ke baad Form Check select karke Log karo — live biomechanical cues yahan milenge.`
          : `${routine.name} initialized! Tap a Form Check tag and log each set for real-time cadence, fatigue & posture cues.`,
    },
  ];
  renderCoachFeed();
}

function pushCoachEntry(tag, tone, text) {
  state.coachFeed.unshift({ tag, tone, text });
  if (state.coachFeed.length > 6) state.coachFeed.pop();
  renderCoachFeed();
}

function renderCoachFeed() {
  const feedEl = document.getElementById("coach-feed");
  if (!feedEl) return;
  feedEl.innerHTML = state.coachFeed
    .map(
      (item) => `
      <div class="coach-feed-item tone-${item.tone}">
        <span class="coach-feed-tag">${item.tag}</span>
        <p>${item.text}</p>
      </div>
    `
    )
    .join("");
}

document.getElementById("btn-hype-boost").addEventListener("click", () => {
  getAudioContext();
  const line = getMotivationLine("hype", state.lang);
  soundHypeChord();
  triggerStagePulse();
  speakCoach(line);
  pushCoachEntry("HYPE", "great", line);
  showFeedback({
    tone: "great",
    message: line,
    messageHi: line,
  });
});

// ---------------- LOG SET & EVALUATION ----------------
function handleLogSet() {
  const ex = currentExercise();
  const totalHold = getScaledHoldSeconds(ex);

  if (ex.isHold && state.currentReps === 0 && state.holdSecondsLeft > totalHold * 0.5) {
    showFeedback({
      tone: "warn",
      message: "Complete at least half of the hold before logging!",
      messageHi: "Hold timer thoda aur pura karo set log karne ke liye.",
    });
    return;
  }

  stopRepPacer();
  clearInterval(state.holdInterval);

  const setDurationSec = Math.max(1, Math.round((Date.now() - (state.setStartedAt || Date.now())) / 1000));
  const targetReps = getScaledTargetReps(ex);
  const loggedReps = ex.isHold ? 1 : state.currentReps;

  // Find previous set reps for the same exercise in this session
  const prevEntry = [...state.log]
    .reverse()
    .find((entry) => entry.exerciseId === ex.id && entry.exerciseName === ex.name);

  const analysis = evaluateSetCoaching({
    exercise: ex,
    repsLogged: loggedReps,
    targetReps,
    setNumber: state.currentSet,
    setDurationSec,
    feelTag: state.selectedFeel,
    prevSetReps: prevEntry ? prevEntry.reps : null,
  });

  state.formScore = Math.max(55, Math.min(100, state.formScore + analysis.scoreDelta));
  document.getElementById("coach-tempo-pill").textContent = `Tempo: ${analysis.tempoLabel}`;
  document.getElementById("coach-score-pill").innerHTML = `Form Score: <strong>${state.formScore}%</strong>`;

  state.log.push({
    exerciseId: ex.id,
    exerciseName: ex.name,
    set: state.currentSet,
    reps: loggedReps,
    targetReps,
    isHold: !!ex.isHold,
    durationSec: setDurationSec,
    feelTag: state.selectedFeel,
    met: ex.met || 7.0,
  });

  const primaryMsg = state.lang === "hi" ? analysis.base.messageHi : analysis.base.message;
  pushCoachEntry(`${ex.name} S${state.currentSet}`, analysis.base.tone, primaryMsg);

  analysis.insights.forEach((ins) => {
    pushCoachEntry("COACH", ins.tone, state.lang === "hi" ? ins.hi : ins.en);
  });

  showFeedback(analysis.base);

  if (state.voiceEnabled) {
    if (analysis.insights.length > 0 && analysis.insights[0].tone === "warn") {
      speakCoach(analysis.insights[0].en);
    } else if (analysis.base.tone === "great") {
      speakCoach("Outstanding set!");
    }
  }

  setTimeout(() => goToRestOrNext(ex, analysis.extraRestSec), 850);
}

document.getElementById("btn-log-set").addEventListener("click", handleLogSet);

function goToRestOrNext(ex, extraRestSec = 0) {
  const totalExercises = getActiveExercises().length;
  const isLastSetOfExercise = state.currentSet >= ex.targetSets;
  const isLastExercise = state.currentExerciseIndex >= totalExercises - 1;

  if (isLastSetOfExercise && isLastExercise) {
    finishSession();
    return;
  }

  startRest(ex, extraRestSec);
}

// ---------------- REST SCREEN LOGIC ----------------
function updateRestRingUI() {
  const circumference = 660;
  const fraction =
    state.restTotalSeconds > 0 ? 1 - state.restSecondsLeft / state.restTotalSeconds : 1;
  document.getElementById("rest-ring-fg").style.strokeDashoffset = circumference * fraction;
  document.getElementById("rest-ring-time").textContent = formatTime(state.restSecondsLeft);
}

function startRest(ex, extraRestSec = 0) {
  setPlayerMediaMode("anim");
  state.restTotalSeconds = (ex.restSeconds || 30) + extraRestSec;
  state.restSecondsLeft = state.restTotalSeconds;
  state.restActiveSeconds = 0;

  const circumference = 660;
  document.getElementById("rest-ring-fg").style.strokeDasharray = circumference;
  updateRestRingUI();

  const isLastSetOfExercise = state.currentSet >= ex.targetSets;
  const exercises = getActiveExercises();
  const nextLabel = isLastSetOfExercise
    ? `Next: ${exercises[state.currentExerciseIndex + 1].name} — Set 1 of ${
        exercises[state.currentExerciseIndex + 1].targetSets
      }`
    : `Next: ${ex.name} — Set ${state.currentSet + 1} of ${ex.targetSets}`;
  document.getElementById("rest-next-label").textContent = nextLabel;

  const tipEl = document.getElementById("rest-coach-tip");
  tipEl.textContent =
    extraRestSec > 0
      ? `Coach added +${extraRestSec}s recovery based on your previous set.`
      : "Shake out tension and focus on slow nasal breathing.";

  showScreen("rest");
  speakCoach(`Take a ${state.restTotalSeconds} second rest.`);

  clearInterval(state.restInterval);
  state.restInterval = setInterval(() => {
    if (state.isPaused) return;

    state.restSecondsLeft--;
    state.restActiveSeconds++;
    updateRestRingUI();

    if (state.restSecondsLeft <= 3 && state.restSecondsLeft > 0) {
      soundCountdownTick();
    }

    if (state.restSecondsLeft <= 0) {
      endRest(ex);
    }
  }, 1000);
}

document.getElementById("btn-rest-minus10").addEventListener("click", () => {
  state.restSecondsLeft = Math.max(5, state.restSecondsLeft - 10);
  state.restTotalSeconds = Math.max(state.restSecondsLeft, state.restTotalSeconds - 10);
  updateRestRingUI();
});

document.getElementById("btn-rest-plus15").addEventListener("click", () => {
  state.restSecondsLeft += 15;
  state.restTotalSeconds += 15;
  updateRestRingUI();
});

document.getElementById("btn-skip-rest").addEventListener("click", () => {
  endRest(currentExercise());
});

function endRest(ex) {
  clearInterval(state.restInterval);
  const restTaken = state.restActiveSeconds;

  const isLastSetOfExercise = state.currentSet >= ex.targetSets;
  if (isLastSetOfExercise) {
    state.currentExerciseIndex++;
    state.currentSet = 1;
  } else {
    state.currentSet++;
  }

  loadExercise();
  showScreen("player");
  soundGoChime();

  const nextEx = currentExercise();
  speakCoach(`Set ${state.currentSet} of ${nextEx.name}. Go!`);

  const restFeedback = getRestFeedback(ex, restTaken);
  showFeedback(restFeedback);
  pushCoachEntry(
    "RECOVERY",
    restFeedback.tone,
    state.lang === "hi" ? restFeedback.messageHi : restFeedback.message
  );
}

// ---------------- FEEDBACK TOAST ----------------
function showFeedback(feedback) {
  const toast = document.getElementById("feedback-toast");
  const msg = document.getElementById("feedback-message");
  const icon = document.getElementById("feedback-icon");

  toast.className = "feedback-toast show tone-" + feedback.tone;
  msg.textContent = state.lang === "hi" && feedback.messageHi ? feedback.messageHi : feedback.message;

  if (feedback.tone === "warn") icon.textContent = "!";
  else if (feedback.tone === "neutral") icon.textContent = "i";
  else icon.textContent = "✓";

  clearTimeout(state.feedbackTimeout);
  state.feedbackTimeout = setTimeout(hideFeedback, 3400);
}

function hideFeedback() {
  const toast = document.getElementById("feedback-toast");
  toast.className = "feedback-toast";
}

// ---------------- SUMMARY SCREEN ----------------
function finishSession() {
  clearInterval(state.activeTimerInterval);
  stopRepPacer();
  stopWorkoutBeat();
  setPlayerMediaMode("anim");

  const totalTimeSec =
    state.activeSeconds || Math.round((Date.now() - state.sessionStartTime) / 1000);
  const totalReps = state.log.reduce((sum, entry) => sum + (entry.isHold ? 0 : entry.reps), 0);
  const totalSets = state.log.length;
  const routine = getActiveRoutine();
  const totalCalories = Math.round(state.caloriesBurned) || Math.round((totalTimeSec / 60) * 7);

  document.getElementById("stat-total-reps").textContent = totalReps;
  document.getElementById("stat-total-sets").textContent = totalSets;
  document.getElementById("stat-total-time").textContent = formatTime(totalTimeSec);
  document.getElementById("stat-total-calories").textContent = totalCalories;
  document.getElementById("stat-form-score").textContent = `${state.formScore}%`;
  document.getElementById("summary-routine-name").textContent = `You conquered the ${routine.name} with consistent discipline.`;

  renderBreakdown();
  saveSessionToLocalStorage(
    routine.name,
    totalReps,
    totalSets,
    totalTimeSec,
    totalCalories,
    state.formScore
  );

  showScreen("summary");
  soundVictoryFanfare();
  speakCoach("Workout completed! Excellent performance.");
  launchConfetti();
}

function renderBreakdown() {
  const container = document.getElementById("summary-breakdown");
  const grouped = {};
  state.log.forEach((entry) => {
    if (!grouped[entry.exerciseName]) grouped[entry.exerciseName] = 0;
    grouped[entry.exerciseName] += entry.isHold ? 1 : entry.reps;
  });

  const maxVal = Math.max(...Object.values(grouped), 1);

  container.innerHTML = Object.entries(grouped)
    .map(([name, val]) => {
      const pct = Math.round((val / maxVal) * 100);
      return `
        <div class="breakdown-row">
          <span class="breakdown-name">${name}</span>
          <span class="breakdown-bar-track">
            <span class="breakdown-bar-fill" style="width:${pct}%;"></span>
          </span>
          <span class="breakdown-value">${val}</span>
        </div>
      `;
    })
    .join("");
}

document.getElementById("btn-restart").addEventListener("click", () => {
  state.activeTempRoutine = null;
  renderStartScreen();
  showScreen("wiki");
});
document.getElementById("btn-summary-history").addEventListener("click", () => {
  openHistoryModal();
});

// ---------------- LOCALSTORAGE CLIENT PERSISTENCE ----------------
function saveSessionToLocalStorage(
  routineName,
  totalReps,
  totalSets,
  totalTimeSec,
  calories,
  formScore
) {
  try {
    const history = JSON.parse(localStorage.getItem(STORAGE_KEYS.SESSIONS) || "[]");
    history.unshift({
      id: "session_" + Date.now(),
      date: new Date().toISOString(),
      routineName: routineName || "Full-Body Circuit",
      totalReps,
      totalSets,
      totalTimeSec,
      calories,
      formScore: formScore || 90,
    });
    localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(history));
  } catch (e) {
    console.warn("Could not write to localStorage:", e);
  }
}

function getStoredSessions() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.SESSIONS) || "[]");
  } catch (e) {
    return [];
  }
}

// ---------------- HISTORY MODAL & 7-DAY CHART ----------------
const modalHistory = document.getElementById("modal-history");

function renderWeeklyChart(sessions) {
  const container = document.getElementById("history-week-chart");
  const sub = document.getElementById("week-chart-sub");
  const days = [];
  const countsByKey = {};

  sessions.forEach((s) => {
    const d = new Date(s.date);
    const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
    countsByKey[key] = (countsByKey[key] || 0) + 1;
  });

  let weekTotal = 0;
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
    const count = countsByKey[key] || 0;
    weekTotal += count;
    days.push({
      label: d.toLocaleDateString(undefined, { weekday: "short" }).slice(0, 2),
      count,
      isToday: i === 0,
    });
  }

  const maxCount = Math.max(...days.map((d) => d.count), 1);
  sub.textContent = `${weekTotal} session${weekTotal === 1 ? "" : "s"} this week`;

  container.innerHTML = days
    .map((d) => {
      const hPct = d.count > 0 ? Math.max(18, Math.round((d.count / maxCount) * 100)) : 4;
      return `
        <div class="week-bar-col ${d.isToday ? "today" : ""}" title="${d.count} workout(s)">
          <div class="week-bar-track">
            <div class="week-bar-fill" style="height:${hPct}%; opacity:${d.count > 0 ? 1 : 0.25};"></div>
          </div>
          <span class="week-bar-label">${d.label}</span>
        </div>
      `;
    })
    .join("");
}

function openHistoryModal() {
  const sessions = getStoredSessions();
  const list = document.getElementById("history-list");

  const totalWorkouts = sessions.length;
  const lifetimeReps = sessions.reduce((sum, s) => sum + (s.totalReps || 0), 0);
  const lifetimeCalories = sessions.reduce((sum, s) => sum + (s.calories || 0), 0);
  const streakDays = getWorkoutStreakDays(sessions);

  document.getElementById("hist-total-sessions").textContent = totalWorkouts;
  document.getElementById("hist-all-reps").textContent = lifetimeReps;
  document.getElementById("hist-all-calories").textContent = lifetimeCalories;
  document.getElementById("hist-streak-days").textContent = `${streakDays}d`;

  renderWeeklyChart(sessions);

  if (sessions.length === 0) {
    list.innerHTML = `
      <div class="history-empty">
        <p>No workout sessions recorded yet.</p>
        <p style="font-size:12px; margin-top:6px; color:var(--text-muted);">
          Complete a workout session to see real-time localStorage history!
        </p>
      </div>
    `;
  } else {
    list.innerHTML = sessions
      .map((s) => {
        const d = new Date(s.date);
        const dateStr = d.toLocaleDateString(undefined, {
          month: "short",
          day: "numeric",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        });
        const scorePart = s.formScore ? ` &bull; ${s.formScore}% form` : "";
        return `
          <div class="history-item">
            <div class="hist-info">
              <span class="hist-routine">${s.routineName || "Workout Routine"}</span>
              <span class="hist-date">${dateStr}</span>
            </div>
            <div class="hist-stats">
              <span class="hist-reps">${s.totalReps} Reps &bull; ${s.calories || 0} kcal</span>
              <span class="hist-time">${formatTime(s.totalTimeSec)} active &bull; ${s.totalSets} sets${scorePart}</span>
            </div>
          </div>
        `;
      })
      .join("");
  }

  modalHistory.classList.add("active");
}

document.getElementById("btn-open-history").addEventListener("click", openHistoryModal);
document.getElementById("btn-close-history").addEventListener("click", () => modalHistory.classList.remove("active"));
document.getElementById("btn-dismiss-history").addEventListener("click", () => modalHistory.classList.remove("active"));

document.getElementById("btn-clear-history").addEventListener("click", () => {
  if (confirm("Are you sure you want to clear your local workout history?")) {
    localStorage.removeItem(STORAGE_KEYS.SESSIONS);
    openHistoryModal();
    renderStartScreen();
  }
});

// ---------------- CUSTOM ROUTINE BUILDER MODAL ----------------
const modalCustom = document.getElementById("modal-custom");

function openCustomModal() {
  const existing = getCustomRoutine();
  document.getElementById("custom-routine-name").value = existing.name || "My Custom Mix";

  const selectedMap = {};
  existing.exercises.forEach((ex) => {
    selectedMap[ex.id] = ex;
  });

  const picker = document.getElementById("custom-exercise-picker");
  picker.innerHTML = Object.values(EXERCISE_CATALOG)
    .map((ex) => {
      const savedEx = selectedMap[ex.id];
      const checked = savedEx ? "checked" : "";
      const setsVal = savedEx ? savedEx.targetSets : ex.targetSets;
      const targetVal = ex.isHold
        ? savedEx
          ? savedEx.holdSeconds
          : ex.holdSeconds
        : savedEx
        ? savedEx.targetReps
        : ex.targetReps;
      const unitLabel = ex.isHold ? "Sec" : "Reps";

      return `
        <div class="custom-ex-row" data-ex-id="${ex.id}">
          <label class="custom-ex-left">
            <input type="checkbox" class="custom-ex-check" ${checked} />
            <div>
              <div>${ex.name}</div>
              <div class="custom-ex-muscle">${ex.muscle}</div>
            </div>
          </label>
          <div class="custom-ex-inputs">
            <span>Sets</span>
            <input type="number" class="custom-ex-sets" min="1" max="8" value="${setsVal}" />
            <span>${unitLabel}</span>
            <input type="number" class="custom-ex-target" min="5" max="120" value="${targetVal}" />
          </div>
        </div>
      `;
    })
    .join("");

  modalCustom.classList.add("active");
}

document.getElementById("btn-open-custom").addEventListener("click", openCustomModal);
document.getElementById("btn-close-custom").addEventListener("click", () => modalCustom.classList.remove("active"));
document.getElementById("btn-cancel-custom").addEventListener("click", () => modalCustom.classList.remove("active"));

document.getElementById("btn-save-custom").addEventListener("click", () => {
  const nameInput = document.getElementById("custom-routine-name").value.trim() || "My Custom Mix";
  const rows = document.querySelectorAll(".custom-ex-row");
  const chosen = [];

  rows.forEach((row) => {
    const check = row.querySelector(".custom-ex-check");
    if (!check.checked) return;

    const exId = row.dataset.exId;
    const base = EXERCISE_CATALOG[exId];
    const sets = Math.min(8, Math.max(1, Number(row.querySelector(".custom-ex-sets").value) || 3));
    const target = Math.min(120, Math.max(4, Number(row.querySelector(".custom-ex-target").value) || 12));

    chosen.push(
      makeExerciseVariant(
        exId,
        base.isHold
          ? { targetSets: sets, holdSeconds: target }
          : { targetSets: sets, targetReps: target }
      )
    );
  });

  if (chosen.length === 0) {
    alert("Please select at least 1 exercise for your custom routine.");
    return;
  }

  const customObj = {
    id: "custom",
    name: nameInput,
    tagline: "Personalized zero-backend circuit built by you",
    level: "Custom",
    exercises: chosen,
  };

  try {
    localStorage.setItem(STORAGE_KEYS.CUSTOM_ROUTINE, JSON.stringify(customObj));
  } catch (e) {
    console.warn("Could not save custom routine:", e);
  }

  modalCustom.classList.remove("active");
  document.querySelectorAll(".routine-tab").forEach((t) => t.classList.remove("active"));
  document.getElementById("tab-custom-routine").classList.add("active");
  state.selectedRoutineKey = "custom";
  renderStartScreen();
  playSynthTone(660, "sine", 0.12, 0.2);
});

// ---------------- FACULTY / INFO MODAL LOGIC ----------------
const modalInfo = document.getElementById("modal-info");
document.getElementById("btn-open-info").addEventListener("click", () => modalInfo.classList.add("active"));
document.getElementById("btn-close-info").addEventListener("click", () => modalInfo.classList.remove("active"));
document.getElementById("btn-dismiss-info").addEventListener("click", () => modalInfo.classList.remove("active"));

const modalExerciseDetail = document.getElementById("modal-exercise-detail");
function closeWikiModal() {
  modalExerciseDetail.classList.remove("active");
  clearYouTubeEmbed(document.getElementById("wiki-yt-frame"));
}
document.getElementById("btn-close-wiki-modal").addEventListener("click", closeWikiModal);

[modalHistory, modalInfo, modalCustom, modalExerciseDetail].forEach((m) => {
  m.addEventListener("click", (e) => {
    if (e.target === m) {
      if (m === modalExerciseDetail) closeWikiModal();
      else m.classList.remove("active");
    }
  });
});

// ---------------- KEYBOARD SHORTCUTS ----------------
document.addEventListener("keydown", (e) => {
  const tag = (e.target && e.target.tagName) || "";
  if (tag === "INPUT" || tag === "TEXTAREA") return;
  if (
    modalHistory.classList.contains("active") ||
    modalInfo.classList.contains("active") ||
    modalCustom.classList.contains("active") ||
    modalExerciseDetail.classList.contains("active") ||
    document.getElementById("ready-overlay").classList.contains("active")
  ) {
    return;
  }

  if (state.currentScreen === "player") {
    if (e.code === "Space") {
      e.preventDefault();
      if (currentExercise().isHold) toggleHoldTimer();
      else incrementRep();
    } else if (e.code === "Enter") {
      e.preventDefault();
      handleLogSet();
    } else if (e.key === "p" || e.key === "P") {
      e.preventDefault();
      togglePauseWorkout();
    }
  } else if (state.currentScreen === "rest") {
    if (e.key === "s" || e.key === "S" || e.code === "Space") {
      e.preventDefault();
      endRest(currentExercise());
    } else if (e.key === "p" || e.key === "P") {
      e.preventDefault();
      togglePauseWorkout();
    }
  }
});

// ---------------- HTML5 CANVAS CONFETTI PHYSICS ----------------
function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const confettiCount = 100;
  const confetti = [];
  const colors = ["#cdfb46", "#6fe3a3", "#ffffff", "#ff8a5c", "#60cdff"];

  for (let i = 0; i < confettiCount; i++) {
    confetti.push({
      x: canvas.width / 2 + (Math.random() * 200 - 100),
      y: canvas.height * 0.4 + (Math.random() * 100 - 50),
      w: Math.random() * 10 + 6,
      h: Math.random() * 6 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 16,
      vy: (Math.random() - 0.9) * 18,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 12,
      opacity: 1,
    });
  }

  let animationFrame;
  function update() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;

    confetti.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.45;
      p.vx *= 0.98;
      p.rotation += p.rotationSpeed;
      p.opacity -= 0.007;

      if (p.opacity > 0 && p.y < canvas.height + 20) {
        alive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.globalAlpha = Math.max(0, p.opacity);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
    });

    if (alive) {
      animationFrame = requestAnimationFrame(update);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      cancelAnimationFrame(animationFrame);
    }
  }

  update();
}

// ---------------- Helpers ----------------
function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = Math.floor(totalSeconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

// ---------------- MUSCLEWIKI ANATOMY & EXERCISE EXPLORER ----------------
document.getElementById("btn-mode-wiki").addEventListener("click", () => {
  showScreen("wiki");
  playSynthTone(520, "sine", 0.06, 0.1);
});
document.getElementById("btn-mode-routines").addEventListener("click", () => {
  state.activeTempRoutine = null;
  renderStartScreen();
  showScreen("start");
  playSynthTone(520, "sine", 0.06, 0.1);
});

function getFilteredWikiExercises() {
  const q = state.wikiSearch.trim().toLowerCase();
  return Object.values(EXERCISE_CATALOG).filter((ex) => {
    const muscleMatch =
      state.selectedMuscle === "all" ||
      ex.muscleGroup === state.selectedMuscle ||
      (ex.secondaryGroups && ex.secondaryGroups.includes(state.selectedMuscle));
    const diffMatch =
      state.wikiDifficulty === "all" || ex.difficulty === state.wikiDifficulty;
    const textMatch =
      !q ||
      ex.name.toLowerCase().includes(q) ||
      ex.muscle.toLowerCase().includes(q) ||
      (ex.cues && ex.cues.some((c) => c.toLowerCase().includes(q)));
    return muscleMatch && diffMatch && textMatch;
  });
}

function selectWikiMuscle(muscleKey) {
  state.selectedMuscle = muscleKey || "all";

  // Sync SVG region active state across Front & Back maps
  document.querySelectorAll(".muscle-region").forEach((el) => {
    el.classList.toggle("active", el.dataset.muscle === state.selectedMuscle);
  });

  // Sync quick muscle pills
  document.querySelectorAll(".muscle-pill").forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.muscle === state.selectedMuscle);
  });

  const info = MUSCLE_GROUPS[state.selectedMuscle] || MUSCLE_GROUPS.all;
  document.getElementById("wiki-selected-badge").textContent =
    state.selectedMuscle === "all" ? "Full Catalog" : info.view.toUpperCase() + " FOCUS";
  document.getElementById("wiki-muscle-title").textContent = info.name;
  document.getElementById("wiki-muscle-sub").textContent = info.tagline;

  renderWikiGrid();
}

function renderWikiGrid() {
  const grid = document.getElementById("wiki-exercise-grid");
  const matches = getFilteredWikiExercises();

  if (matches.length === 0) {
    grid.innerHTML = `<div class="history-empty"><p>No exercises match that filter. Try clearing the search box.</p></div>`;
    return;
  }

  grid.innerHTML = matches
    .map((ex) => {
      const targetStr = ex.isHold
        ? `${getScaledHoldSeconds(ex)}s hold`
        : `${getScaledTargetReps(ex)} reps`;
      return `
        <div class="wiki-ex-card" data-ex-id="${ex.id}">
          <div class="wiki-ex-top">
            <span class="wiki-diff-badge ${ex.difficulty}">${ex.difficulty}</span>
            <span class="wiki-met-badge">🔥 ${ex.met} MET</span>
          </div>
          <div class="wiki-ex-stage" data-action="guide" data-ex-id="${ex.id}" title="Click for animated form guide">
            <svg viewBox="0 0 200 200">${EXERCISE_ICONS[ex.icon] || ""}</svg>
          </div>
          <div>
            <h3 class="wiki-ex-name">${ex.name}</h3>
            <p class="wiki-ex-muscle">${ex.muscle}</p>
            <p class="wiki-ex-meta">${targetStr} &bull; ${ex.targetSets} sets &bull; ${ex.restSeconds}s rest</p>
          </div>
          <div class="wiki-ex-actions">
            <button class="wiki-btn-guide" data-action="guide" data-ex-id="${ex.id}">Guide</button>
            <button class="wiki-btn-video" data-action="video" data-ex-id="${ex.id}" title="Watch YouTube form video">🎬 Video</button>
            <button class="wiki-btn-train" data-action="train" data-ex-id="${ex.id}">▶ Train</button>
          </div>
        </div>
      `;
    })
    .join("");
}

function setWikiModalMediaMode(mode) {
  const svgEl = document.getElementById("wiki-modal-svg");
  const vidWrap = document.getElementById("wiki-video-wrap");
  const frame = document.getElementById("wiki-yt-frame");
  const ext = document.getElementById("wiki-yt-external");
  const btnAnim = document.getElementById("btn-wiki-mode-anim");
  const btnVid = document.getElementById("btn-wiki-mode-video");

  if (mode === "video") {
    const ex = EXERCISE_CATALOG[state.modalExerciseId];
    const ytId = getExerciseYouTubeId(ex);
    svgEl.style.display = "none";
    vidWrap.style.display = "block";
    btnAnim.classList.remove("active");
    btnVid.classList.add("active");
    mountYouTubeEmbed(frame, ext, ytId);
  } else {
    svgEl.style.display = "block";
    vidWrap.style.display = "none";
    btnAnim.classList.add("active");
    btnVid.classList.remove("active");
    clearYouTubeEmbed(frame);
  }
}

document.getElementById("btn-wiki-mode-anim").addEventListener("click", () => setWikiModalMediaMode("anim"));
document.getElementById("btn-wiki-mode-video").addEventListener("click", () => setWikiModalMediaMode("video"));

document.getElementById("btn-save-custom-yt").addEventListener("click", () => {
  if (!state.modalExerciseId) return;
  const input = document.getElementById("input-custom-yt");
  const parsed = parseYouTubeId(input.value);
  if (!parsed) {
    alert("Please paste a valid YouTube link or 11-character video ID.");
    return;
  }
  saveCustomYouTubeId(state.modalExerciseId, parsed);
  setWikiModalMediaMode("video");
  playSynthTone(660, "sine", 0.12, 0.2);
});

function openExerciseWikiModal(exId, startInVideo = false) {
  const ex = EXERCISE_CATALOG[exId];
  if (!ex) return;
  state.modalExerciseId = exId;

  document.getElementById("wiki-modal-title").textContent = ex.name;
  document.getElementById("wiki-modal-muscle").textContent = `${ex.muscle} • ${ex.difficulty}`;
  document.getElementById("wiki-modal-svg").innerHTML = EXERCISE_ICONS[ex.icon] || "";

  const targetText = ex.isHold
    ? `${getScaledHoldSeconds(ex)}s hold`
    : `${getScaledTargetReps(ex)} reps`;
  document.getElementById("wiki-modal-meta").innerHTML = `
    <strong>${targetText}</strong> &times; ${ex.targetSets} sets<br/>
    Rest: ${ex.restSeconds}s &bull; Burn: ${ex.met} MET
  `;

  document.getElementById("wiki-modal-instructions").textContent = ex.instructions;
  document.getElementById("wiki-modal-cues").innerHTML = (ex.cues || [])
    .map((c) => `<span class="cue-chip">🎯 ${c}</span>`)
    .join("");
  document.getElementById("wiki-modal-mistake").textContent =
    state.lang === "hi" && ex.formTipShakyHi ? ex.formTipShakyHi : ex.formTipShaky;

  const ytId = getExerciseYouTubeId(ex);
  document.getElementById("input-custom-yt").value = ytId ? `https://www.youtube.com/watch?v=${ytId}` : "";

  modalExerciseDetail.classList.add("active");
  setWikiModalMediaMode(startInVideo ? "video" : "anim");
}

function quickTrainExercise(exId) {
  const ex = EXERCISE_CATALOG[exId];
  if (!ex) return;
  closeWikiModal();
  launchRoutine({
    id: "quick_" + exId,
    name: `${ex.name} Focus`,
    tagline: `Targeted ${ex.muscle} drill`,
    level: ex.difficulty,
    exercises: [makeExerciseVariant(exId)],
  });
}

document.getElementById("btn-wiki-quick-train").addEventListener("click", () => {
  if (state.modalExerciseId) quickTrainExercise(state.modalExerciseId);
});

document.getElementById("btn-wiki-add-custom").addEventListener("click", () => {
  if (!state.modalExerciseId) return;
  const ex = EXERCISE_CATALOG[state.modalExerciseId];
  const custom = getCustomRoutine();
  if (!custom.exercises.some((item) => item.id === ex.id)) {
    custom.exercises.push(makeExerciseVariant(ex.id));
    try {
      localStorage.setItem(STORAGE_KEYS.CUSTOM_ROUTINE, JSON.stringify(custom));
    } catch (e) {}
  }
  closeWikiModal();
  playSynthTone(660, "sine", 0.12, 0.2);
  alert(`${ex.name} added to your Custom Routine!`);
});

document.getElementById("btn-train-muscle").addEventListener("click", () => {
  const matches = getFilteredWikiExercises();
  if (!matches.length) return;
  const info = MUSCLE_GROUPS[state.selectedMuscle] || MUSCLE_GROUPS.all;
  const picked = matches.slice(0, 5).map((ex) => makeExerciseVariant(ex.id));
  launchRoutine({
    id: "muscle_" + state.selectedMuscle,
    name: state.selectedMuscle === "all" ? "Full Body Mix" : `${info.name} Blast`,
    tagline: info.tagline,
    level: "Targeted",
    exercises: picked,
  });
});

document.getElementById("wiki-exercise-grid").addEventListener("click", (e) => {
  const target = e.target.closest("[data-action]");
  if (!target) return;
  const exId = target.dataset.exId;
  if (target.dataset.action === "guide") {
    openExerciseWikiModal(exId, false);
  } else if (target.dataset.action === "video") {
    openExerciseWikiModal(exId, true);
  } else if (target.dataset.action === "train") {
    quickTrainExercise(exId);
  }
});

document.getElementById("wiki-search-input").addEventListener("input", (e) => {
  state.wikiSearch = e.target.value || "";
  renderWikiGrid();
});

document.querySelectorAll(".wiki-diff-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    document.querySelectorAll(".wiki-diff-pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    state.wikiDifficulty = pill.dataset.diff;
    renderWikiGrid();
  });
});

document.querySelectorAll(".view-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    document.querySelectorAll(".view-pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    state.anatomyView = pill.dataset.view;

    const stage = document.getElementById("anatomy-stage");
    const frontWrap = document.getElementById("anatomy-wrap-front");
    const backWrap = document.getElementById("anatomy-wrap-back");

    frontWrap.style.display = state.anatomyView === "back" ? "none" : "flex";
    backWrap.style.display = state.anatomyView === "front" ? "none" : "flex";
    stage.classList.toggle("single-view", state.anatomyView !== "both");
  });
});

function mountAnatomyMaps() {
  const isFemale = state.anatomyGender === "female";
  document.getElementById("anatomy-front-mount").innerHTML = isFemale
    ? ANATOMY_SVG_FEMALE_FRONT
    : ANATOMY_SVG_FRONT;
  document.getElementById("anatomy-back-mount").innerHTML = isFemale
    ? ANATOMY_SVG_FEMALE_BACK
    : ANATOMY_SVG_BACK;

  const hoverLabel = document.getElementById("anatomy-hover-label");
  document.querySelectorAll(".muscle-region").forEach((region) => {
    const muscleId = region.dataset.muscle;
    region.classList.toggle("active", muscleId === state.selectedMuscle);

    region.addEventListener("mouseenter", () => {
      document.querySelectorAll(`.muscle-region[data-muscle="${muscleId}"]`).forEach((r) => {
        r.classList.add("hovered");
      });
      const mInfo = MUSCLE_GROUPS[muscleId];
      if (mInfo) hoverLabel.textContent = mInfo.name;
    });

    region.addEventListener("mouseleave", () => {
      document.querySelectorAll(`.muscle-region[data-muscle="${muscleId}"]`).forEach((r) => {
        r.classList.remove("hovered");
      });
      const activeInfo = MUSCLE_GROUPS[state.selectedMuscle];
      hoverLabel.textContent =
        state.selectedMuscle === "all" ? "Hover or tap a muscle" : activeInfo.name;
    });

    region.addEventListener("click", () => {
      const next = state.selectedMuscle === muscleId ? "all" : muscleId;
      selectWikiMuscle(next);
      playSynthTone(580, "triangle", 0.08, 0.14);
    });
  });
}

document.querySelectorAll(".gender-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    document.querySelectorAll(".gender-pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    state.anatomyGender = pill.dataset.gender === "female" ? "female" : "male";
    saveProfileSettings();
    mountAnatomyMaps();
    playSynthTone(540, "sine", 0.07, 0.12);
  });
});

function initMuscleWiki() {
  mountAnatomyMaps();

  // Quick muscle filter pills
  const pillBar = document.getElementById("muscle-pill-bar");
  pillBar.innerHTML = Object.values(MUSCLE_GROUPS)
    .map(
      (m) => `
      <button class="muscle-pill ${m.id === state.selectedMuscle ? "active" : ""}" data-muscle="${m.id}">
        ${m.id === "all" ? "All" : m.name.split(" ")[0]}
      </button>
    `
    )
    .join("");

  pillBar.addEventListener("click", (e) => {
    const pill = e.target.closest(".muscle-pill");
    if (!pill) return;
    selectWikiMuscle(pill.dataset.muscle);
    playSynthTone(520, "sine", 0.06, 0.12);
  });

  selectWikiMuscle("all");
}

// Initialize start & wiki views on boot
loadProfileSettings();
renderStartScreen();
initMuscleWiki();
showScreen("wiki");
