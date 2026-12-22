# Full video prompt

Fill in the topic and duration. The short message in `README.md` is normally enough.

Read `kurzgesagt_style/SKILL.md` thoroughly and inspect ALL study images inside `kurzgesagt_style/refs/` before writing any code.

Using the animation system, templates, and reference style you studied, create an original animated video strictly in **code only** (one of one, 100% in that style):
- Topic: [YOUR TOPIC]
- Duration: [e.g., 30s / 3 min]

RULES
1. **Code Only & High Craft:** Build a modular, reusable, deterministic, fully editable animation system (`rigs/`, `sets/`, `compositor/`, `templates/`). Create **separate character drawings/models for front, three-quarter, profile, and rear views**. **Avoid generic stick figures, basic geometric placeholders, stiff puppet animation, simplistic backgrounds, and static images disguised as animation.** Do NOT use AI-generated images, AI-generated videos, imported reference frames, or screenshots as production assets. Prioritize visual fidelity over development speed—no unnecessary visual simplification.
2. **Voiceover FIRST (zero drift):** Write the script matching `SKILL.md`'s hook structure, pacing, emotional progression, sentence mechanics, and timing map (1 clear visual beat per spoken idea; zero bullet-card slides). Generate **separate per-scene WAV files first**, measure exact durations with `ffprobe`, concatenate with clean breath pauses, and drive every scene's `[t0, t1]` strictly from real WAV durations (no `atempo` stretching).
3. **True Unique FPS & Live Animation:** Render **true unique frames** at the exact reference FPS (parallel workers/chunks for long videos—never duplicate 10 fps into 30 fps). Animate **anticipation and follow-through**, **facial expressions and emotional transitions**, **hand poses and character interaction with physical objects**, **impact frames, motion streaks, and particle effects** where appropriate, moving props/water/vehicles, and parallax planes.
4. **Full Camera Choreography:** Match the reference's **camera angles, framing, lens feel, dolly/tracking/push-ins, zooms, rack-focus blur, parallax depth, continuous transitions, and consistent screen direction/eyelines across cuts**—never default to flat centered static cameras.
5. **Unique Cast, Original Scenes & Real Maps/3D:** Never recycle literal scenes from the reference or reuse one generic figure across different named people/groups. Use the style's visual-metaphor kit and signature asset/UI kit, real vector geography (`geopandas`/Natural Earth) for maps, and pure-code 3D builders wherever the style/script calls for 3D.
6. **Audio Discipline:** Clean hard cuts by default; reserve whooshes/risers strictly for major resets/transitions (~1 every 15–35s) and duck music cleanly under the narrator.
7. **Separate Critique Agent:** Use a **separate critique agent** to compare rendered frames side-by-side against `refs/`—checking muted visual clarity, audio-only flow, phrase-to-shot match, hand/prop/foot contacts, rigging, textures, lighting, camera, motion timing, VFX, storytelling, and overall 1-of-1 fidelity. Do NOT award yourself a perfect score without visual evidence; output `pass / revise / unverified` findings with exact timestamps, correct every significant discrepancy inside shared modules, repeat the review, and export the finished MP4 and fully editable source code ZIP.
