# PULSE — Next-Gen Muscle Map, Guided Workout & Form-Feedback System

> **Batch Mini Project (v4.0)**  
> A zero-backend, 100% client-side interactive fitness web application combining a **MuscleWiki-style Front & Back Anatomy Explorer (Male & Female)**, **19 animated bodyweight exercises**, **click-to-play YouTube form demos**, a **rule-based Live Form-Feedback Coach**, **Web Audio synth + 118 BPM gym beat**, **Natural Web Speech coaching**, and **`localStorage` analytics**.

---

## 🚀 Key Highlights & Features

### 1. Interactive MuscleWiki-Style Anatomy Explorer (Male & Female)
- **Dual Front & Back SVG Body Maps** (`ANATOMY_SVG_FRONT`, `ANATOMY_SVG_BACK`, `ANATOMY_SVG_FEMALE_FRONT`, `ANATOMY_SVG_FEMALE_BACK`) with `♂️ Male` / `♀️ Female` body-type switcher and `Front & Back` / `Front` / `Back` view filters.
- **10 Interactive Muscle Regions**: Hover or click `Chest`, `Shoulders`, `Arms`, `Core & Abs`, `Back`, `Glutes`, `Quads`, `Hamstrings`, or `Calves` to highlight symmetrical muscles and filter the exercise encyclopedia.
- **1-Click "Train Selection"**: Launches a targeted guided workout for the selected muscle group directly into the workout player.

### 2. 19 Animated Exercises + YouTube Video Form Guides
- **5 Targeted Workout Routines** + **Custom Routine Builder**:
  - ⚡ **Full-Body Circuit** (All Levels, 6 exercises)
  - 💪 **Upper Body Blast** (Intermediate, 6 exercises)
  - 🔥 **Core & Abs Shredder** (Intense, 4 exercises)
  - 🦵 **Legs & Glutes Power** (Intermediate, 5 exercises)
  - ✨ **Sculpt & Tone Flow** (All Levels — Glutes, Waist & Tone: Knee Push-Ups, Sumo Squats, Donkey Kicks, Side Plank Hip Dips, Glute Bridges, Plank)
  - 🛠️ **Custom Routine Builder** (Pick from all 19 exercises, configure sets/reps/holds, saved in `localStorage`)
- **On-Click YouTube Video Player**:
  - Watch exercise demos inside the **Form Guide Modal** or toggle **`🎬 Video Demo`** directly inside the **Workout Player**.
  - Paste & save your own custom YouTube (`watch?v=`, `youtu.be/`, `shorts/`) link per exercise (`pulse_custom_videos` in `localStorage`).
  - Automatic thumbnail fallback card when launched over `file://` (for full inline iframe playback, use VS Code Live Server or any `http://` host).

### 3. Live Form-Feedback Coach Panel (Client-Side Rule Engine)
- **Persistent Live Coach Panel** inside the workout player displaying a live **Form Score (`%`)**, **Tempo (`s/rep`)**, and coaching diagnostics feed.
- **Deterministic Coaching Heuristics** (`evaluateSetCoaching` in `data.js`):
  - **Tempo / Speed Detection**: Flags rushed reps vs. controlled eccentric cadence.
  - **Set-to-Set Fatigue Rule**: Detects 30%+ rep drop compared to the previous set and automatically adds `+15s` recovery rest.
  - **1-Tap Form Check Tags** (`✓ Clean`, `⚡ Shaky`, `🔥 Easy`): Delivers exercise-specific biomechanical corrections in **English** or **Hinglish**.
  - **Progressive Overload Alerts**: Recommends scaling intensity or `+2` reps based on past session Form Scores.

### 4. Guided Auto-Rep Pacer, Web Audio Synth & 118 BPM Gym Beat
- **Auto-Rep Pacer (`⏱️ Auto-Pace`)**: Guides rep cadence (`LOWER SLOWLY...` / `DRIVE UP!`) synced with audio beats and increments reps automatically.
- **Native Web Audio Synthesizer**: Zero MP3 assets — real-time oscillators (`sine`, `triangle`, `square`) generate pentatonic rep-pitch escalation, halfway power chimes, final-push surges, **⚡ Hype Boost** chords, and victory fanfares.
- **Toggleable 118 BPM Gym Beat (`🎵 Beat`)**: Synthesized kick, hi-hat, and bass groove that automatically pauses when the workout is paused.
- **Natural Web Speech API Coach**: Smart voice ranking (`Natural` / `Neural` / `Google` voices preferred) with a pronunciation normalizer (`Push-Ups` → `push ups`) + voice picker & test button.

### 5. Personalization, Streaks & Analytics (`localStorage`)
- **Personalized MET Calorie Engine**: Scales energy expenditure by user **Body Weight (kg)**, **Intensity (`0.8x` / `1.0x` / `1.25x`)**, and **Active Exercise MET vs. Resting MET (`1.5`)**.
- **History & Streak Dashboard**: Tracks lifetime sessions, reps, calories, **Day Streak**, and a **Last 7 Days Activity Bar Chart**.
- **3-2-1 Get Ready Countdown**, **HTML5 Canvas Confetti**, and **Keyboard Shortcuts** (`Space` = +1 Rep / Hold, `Enter` = Log Set, `P` = Pause, `S` = Skip Rest).

---

## 📁 File Structure & Responsibilities

| File | Type | Purpose |
| :--- | :--- | :--- |
| [**`index.html`**](index.html) | Markup | Semantic structure for MuscleWiki Explorer, Guided Routines, Workout Player, Live Coach Panel, Rest & Summary screens, and Modals. |
| [**`style.css`**](style.css) | Styling | Cyber-athletic glassmorphism tokens, interactive anatomy map glows, 19 custom SVG avatar keyframe loops, responsive grids, and charts. |
| [**`data.js`**](data.js) | Data & Logic | `MUSCLE_GROUPS`, 19-exercise `EXERCISE_CATALOG` with `youtubeId`s, `WORKOUT_ROUTINES`, `evaluateSetCoaching()`, streak & bilingual motivation engine. |
| [**`icons.js`**](icons.js) | Vector Art | 19 animated SVG athletic exercise avatars + Male & Female Front/Back clickable SVG anatomy body maps. |
| [**`app.js`**](app.js) | Controller | State machine, MuscleWiki explorer, YouTube embed controller, Web Audio synth + 118 BPM beat, Web Speech voice selector, `localStorage` CRUD, and confetti engine. |

---

## 🖥️ How to Run & Present

### Option 1: Live Server (Recommended — Required for Inline YouTube Embeds)
1. Open this folder in VS Code.
2. Right-click `index.html` → **"Open with Live Server"**.
3. Browse to `http://127.0.0.1:5500`.

### Option 2: Direct Offline Launch
- Double-click [`index.html`](index.html) in any modern browser.
- All animations, timers, coaching rules, Web Audio synth, and `localStorage` persistence work 100% offline.

---

## 🎓 Faculty Presentation & Viva Guide

### Q1: Why is this project designed with "Zero Backend"?
> **Answer**: 
> - **Data Privacy**: Workout history, body weight, and custom routines never leave the user's browser.
> - **Zero Latency**: State transitions, audio synthesis, SVG animations, and form-feedback evaluation execute instantaneously without network or API delays.
> - **Portable Static Hosting**: Runs directly via `file://` or any static host (GitHub Pages, Vercel, Netlify).

### Q2: How does the Live Form-Feedback Panel work without sensors or a camera?
> **Answer**: 
> - `evaluateSetCoaching()` in `data.js` combines four client-side signals: (1) logged reps vs. scaled target, (2) elapsed set duration (`seconds/rep` tempo heuristic), (3) set-to-set rep drop percentage for fatigue detection, and (4) user-selected Form Check tags (`Clean`, `Shaky`, `Easy`) mapped to exercise-specific biomechanical corrections.

### Q3: How does the LocalStorage persistence work?
> **Answer**: 
> - Browser `window.localStorage` stores serialized JSON under four keys: `pulse_sessions` (workout logs & 7-day streaks), `pulse_profile` (weight, intensity, Male/Female map preference, coach voice), `pulse_custom_routine`, and `pulse_custom_videos`.

### Q4: How do the sound effects and gym beat work without MP3 files?
> **Answer**: 
> - Using the browser's native **Web Audio API** (`AudioContext`), `OscillatorNode` and `GainNode` synthesize pentatonic rep tones, power chords, and a 118 BPM kick/hi-hat/bass loop mathematically in real time.

### Q5: How are the anatomy maps and exercises animated?
> **Answer**: 
> - All Male/Female front-and-back muscle maps and 19 exercise avatars are inline SVG vector graphics in `icons.js`. Hardware-accelerated CSS keyframe animations in `style.css` drive joint/limb motion and pause cleanly via `.is-paused` (`animation-play-state: paused`).
