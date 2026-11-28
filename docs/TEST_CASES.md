# PULSE — Test Cases

**Project:** PULSE — Next-Gen Muscle Map, Guided Workout & Form-Feedback System  
**Test type:** Manual functional, integration, persistence, and browser-compatibility testing  
**Architecture:** Client-side web application (no backend)  
**Test environment:** Latest Chrome or Edge, desktop browser, project served through VS Code Live Server at `http://127.0.0.1:5500`. Allow audio and speech features when the browser requests permission.

## Test Case Summary

| ID | Feature / technology | Test objective |
|---|---|---|
| TC-01 | SVG anatomy explorer | Verify body type, view switching, and muscle selection |
| TC-02 | JavaScript exercise search and filters | Verify exercise discovery and filtering |
| TC-03 | Muscle selection and workout launch | Verify targeted workout navigation |
| TC-04 | Custom routine builder and LocalStorage | Verify custom routine creation and persistence |
| TC-05 | Workout player and state controls | Verify countdown, reps, pause, and exercise navigation |
| TC-06 | Rule-based form-feedback engine | Verify coaching tags, tempo/fatigue feedback, and recovery |
| TC-07 | Web Audio API | Verify sound effects, gym beat, and pause behavior |
| TC-08 | Web Speech API | Verify voice selection, announcements, and graceful fallback |
| TC-09 | LocalStorage profile, history, and analytics | Verify saved settings and workout statistics |
| TC-10 | YouTube embeds, keyboard shortcuts, and Canvas | Verify media guidance and workout interaction support |

---

## Detailed Test Cases

### TC-01 — Interactive SVG Anatomy Explorer
- **Technology:** HTML, JavaScript, inline SVG, CSS
- **Preconditions:** Open the application in a modern browser.
- **Steps:**
  1. Open the Interactive Muscle Map screen.
  2. Select Male, then Female.
  3. Switch between Front & Back, Front, and Back views.
  4. Click or hover over the Chest, Arms, Abs, and Quads regions.
- **Expected result:**
  - The selected body type is displayed.
  - The requested front/back view is shown.
  - The selected muscle region is highlighted.
  - The selected muscle name and related exercises are updated.
- **Actual result:** ____________________
- **Status:** Not Run

### TC-02 — Exercise Search and Difficulty Filtering
- **Technology:** JavaScript DOM manipulation and array filtering
- **Preconditions:** The anatomy explorer is loaded and exercise cards are visible.
- **Steps:**
  1. Enter `squat` in the exercise search field.
  2. Confirm that matching exercise cards are displayed.
  3. Clear the search field.
  4. Select Beginner, Intermediate, and Intense difficulty filters one at a time.
  5. Combine a muscle selection with a search term.
- **Expected result:**
  - Search results match the entered exercise name or supported cue text.
  - Each difficulty filter displays only matching exercises.
  - Combined filters narrow the results correctly.
  - Clearing the search restores the matching muscle group's exercise list.
- **Actual result:** ____________________
- **Status:** Not Run

### TC-03 — Train Selection for a Targeted Muscle Group
- **Technology:** JavaScript application state and screen navigation
- **Preconditions:** At least one muscle group is selectable in the anatomy explorer.
- **Steps:**
  1. Select the Chest muscle group.
  2. Click **Train Selection**.
  3. Review the generated workout routine.
  4. Repeat with the Quads or Core & Abs group.
- **Expected result:**
  - The workout screen opens without a page reload.
  - The selected muscle group's relevant exercises are used in the targeted routine.
  - The routine title and exercise list correspond to the selection.
- **Actual result:** ____________________
- **Status:** Not Run

### TC-04 — Custom Routine Builder and Persistence
- **Technology:** JavaScript, LocalStorage, JSON serialization
- **Preconditions:** Browser LocalStorage is enabled.
- **Steps:**
  1. Open **Edit Custom**.
  2. Add at least two exercises to a custom routine.
  3. Configure the sets, reps, or hold duration.
  4. Save the custom routine.
  5. Reload the page and open the Custom routine tab.
- **Expected result:**
  - The selected exercises and configured targets are saved.
  - The custom routine is available after reloading the page.
  - The saved routine can be reopened and edited.
  - No backend account or server database is required.
- **Actual result:** ____________________
- **Status:** Not Run

### TC-05 — Workout Player Controls and State Management
- **Technology:** JavaScript timers, DOM updates, application state
- **Preconditions:** Select a routine containing at least two exercises.
- **Steps:**
  1. Click **Start Workout** and observe the 3-2-1 countdown.
  2. Skip the countdown using **Start Immediately**.
  3. Use the rep control or Space shortcut to record a rep.
  4. Pause the workout and wait briefly.
  5. Resume the workout.
  6. Use the next-exercise control and then exit the workout.
- **Expected result:**
  - The countdown starts the workout at the correct time or is skipped on request.
  - Rep count and progress indicators update correctly.
  - Pausing stops active workout progression; resuming continues it.
  - Exercise navigation updates the current exercise.
  - Exit returns to the appropriate application screen without breaking the interface.
- **Actual result:** ____________________
- **Status:** Not Run

### TC-06 — Rule-Based Live Form-Feedback Coach
- **Technology:** JavaScript coaching rules and workout metrics
- **Preconditions:** Start a routine and open the Live Coach panel.
- **Steps:**
  1. Complete a set and select the **Clean** form tag.
  2. Complete another set and select **Shaky**.
  3. Select **Easy** in another set.
  4. Log a later set with substantially fewer reps than the previous set.
  5. Observe the form score, tempo, coaching messages, and rest recommendation.
  6. Switch feedback language between English and Hinglish.
- **Expected result:**
  - Each form tag produces the appropriate exercise-specific coaching feedback.
  - The panel updates its form score and tempo information.
  - A rep drop of 30% or more compared with the previous set triggers the fatigue rule and adds 15 seconds of recovery rest.
  - Feedback language changes when the language control is used.
  - The panel presents rule-based guidance; it does not claim to measure body posture using a camera or sensor.
- **Actual result:** ____________________
- **Status:** Not Run

### TC-07 — Web Audio Synthesizer and Gym Beat
- **Technology:** Web Audio API, AudioContext, OscillatorNode, GainNode
- **Preconditions:** Use a browser that supports Web Audio API. Start the workout through a user interaction.
- **Steps:**
  1. Enable the Sound control.
  2. Record a rep and listen for the synthesized rep sound.
  3. Enable the 118 BPM Beat control.
  4. Pause the workout and observe the beat.
  5. Resume the workout.
  6. Disable Sound and Beat.
- **Expected result:**
  - Rep and workout events produce synthesized audio when sound is enabled.
  - The gym beat plays while enabled during an active workout.
  - The beat pauses when the workout is paused and resumes when the workout resumes.
  - Disabling the controls stops their respective audio output.
  - No external MP3 file is required for synthesized effects.
- **Actual result:** ____________________
- **Status:** Not Run

### TC-08 — Web Speech Voice Coach and Compatibility
- **Technology:** Web Speech API, SpeechSynthesis, SpeechSynthesisUtterance
- **Preconditions:** Use a browser with speech synthesis support and at least one available system voice, if possible.
- **Steps:**
  1. Enable Voice Coach.
  2. Open the voice selector and choose an available voice.
  3. Click the voice **Test** button.
  4. Start a workout and trigger a coaching announcement.
  5. Disable Voice Coach and trigger another announcement.
  6. If possible, repeat in a browser where speech synthesis is unavailable or has no available voices.
- **Expected result:**
  - Available voices populate the selector.
  - The Test button speaks using the selected voice.
  - Workout announcements are spoken when voice coaching is enabled.
  - Disabling voice coaching prevents further announcements.
  - If speech support is unavailable, the rest of the application remains usable without crashing.
- **Actual result:** ____________________
- **Status:** Not Run

### TC-09 — Profile Settings, Workout History, and Analytics
- **Technology:** LocalStorage, JSON, JavaScript calculations and charts
- **Preconditions:** Browser LocalStorage is enabled.
- **Steps:**
  1. Set a valid body weight and select an intensity level.
  2. Change the anatomy preference and coach voice, where available.
  3. Reload the page and verify the saved settings.
  4. Complete a workout and open History.
  5. Review session count, reps, calories, streak, and the last-seven-days activity chart.
  6. Inspect the browser's LocalStorage for the PULSE storage keys.
- **Expected result:**
  - Valid profile settings persist after reload.
  - A completed session is added to workout history.
  - Analytics reflect the recorded workout data.
  - Calorie estimates respond to body weight and selected intensity.
  - Workout/profile data remains stored locally in the browser.
- **Actual result:** ____________________
- **Status:** Not Run

### TC-10 — Exercise Video Guides, Keyboard Shortcuts, and Completion Animation
- **Technology:** YouTube iframe embeds, JavaScript keyboard events, HTML5 Canvas
- **Preconditions:** Serve the project through Live Server for inline YouTube playback. Browser network access is available for YouTube.
- **Steps:**
  1. Open an exercise Form Guide and select its video demo.
  2. Open the video demo from the Workout Player.
  3. Test a valid custom YouTube link, if the custom-video option is available.
  4. During an active workout, test Space, Enter, P, and S shortcuts individually.
  5. Complete a workout and observe the summary screen.
  6. Repeat the video check using a direct `file://` launch if desired.
- **Expected result:**
  - A valid YouTube demo opens in the intended modal or player view when supported.
  - A custom video link is saved and associated with its exercise.
  - Space records a rep/hold action, Enter logs a set, P toggles pause, and S skips rest, according to the documented shortcut behavior.
  - Workout completion displays the summary and Canvas confetti animation.
  - When inline embedding is unavailable (for example, direct `file://` launch or a blocked embed), the application shows its fallback instead of breaking.
- **Actual result:** ____________________
- **Status:** Not Run

---

## Test Execution Notes
- These are manual test cases; **Not Run** means the test has not yet been executed and is not a pass/fail result.
- Record the browser, operating system, date, actual result, and Pass/Fail status when executing each case.
- Audio and speech behavior may vary by browser, operating-system voices, autoplay restrictions, and user permissions.
- YouTube playback requires network access and may be affected by embed restrictions or regional availability.
- Clear the browser's LocalStorage only when you intentionally want to test a fresh-user state; doing so deletes locally saved PULSE profile and workout data.
