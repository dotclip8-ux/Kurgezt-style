# engine: the upgraded animation system

This is the newest and best code of the skill. Prefer it over the small kit in SKILL.md section 9 for any film with people. Every fix from `## Verified Lessons` is already inside.

**It contains parts, not a story.** Do not reuse `sets_examples/`, the demo scenes or the cast as they are. Design a new cast, new sets and new shots for each topic.

```bash
npm i playwright @fontsource/montserrat @fontsource/figtree @fontsource/share-tech-mono @fontsource/federo d3-geo d3-array && npx playwright install chromium
pip install kokoro-onnx soundfile numpy faster-whisper        # voice model files go to tts/ (kokoro-v1.0.onnx, voices-v1.0.bin)
python audio/voice.py && python audio/words.py                # 1. voice first -> timing.json, words.json
# your own recording instead of voice.py (no voice model needed), then run words.py:
#   python audio/own_voice.py s01.wav s02.wav ...            one file per scene
#   python audio/own_voice.py narration.mp3 0 12.5 20.1      one long file + the second where each scene starts
bash compositor/check.sh   # syntax and double names, run before every render
node compositor/still.js s01@1.0 film@4.2                     # 2. build scenes/, check stills
node compositor/render.js 4 && python audio/mix.py            # 3. all frames, then sound (needs audio/score.py)
bash compositor/assemble.sh && python compositor/pops.py      # 4. film + glitch scan
```

| Folder | Use |
|---|---|
| `rigs/` | `fig(name,{x,y,S,view,emo,hl,hr,hk,held,hat,rl,sit,...})` with separate front, tq, profile, rear drawings; `gait`, `stride` (feet locked), `suit` clothes (`plain`, `print`), hair `curl`, `long`, `beanie`, `glasses` (see `crew`, `techie`, `child2` in `cast.js`), emotion `beam` (big smile that shows under a moustache), `puff` (swollen face), `reach` (two hands meet), `em` (blend emotions), `blink`. `cast.js`: palettes and builds. Add your own |
| `rigs_examples/` | bacteria, guard cell and virus characters. **Not loaded.** Shows how to build non-human cast |
| `sets/` | `setMood()` + `tn()`: one drawing in noon, ash, dusk, night, dawn, ruin light. `globe()`, `alongLL()`: put cities, routes and moving points on the globe. `earth(x,y,r,T)`: globe with real Natural Earth land (needs `geo/globe.json`, included). `deeps()`, `reef()` (`s_depth.js`): depth layers for open water or sky |
| `sets_examples/` | how a detailed interior, street and props are built. **Not loaded.** Study only |
| `fx/` | billowing clouds, column, falling stones, mounds, ground wave, flakes |
| `templates/` | `qpath` (point on a drawn curve, for anything that travels along a line), `stars`, `dark` (light hole), camera, shake, clip, clock tag, blur, pose blending, page shell; `shots`, `xfade`, `iris`, `push`, `lab`, `bigT` (`t_shots.js`: many shots per scene, timed labels) |
| `scenes/` | one file per scene: `S.s01 = T => svg` |
| `compositor/` | timeline with joins, still tool, parallel renderer, contact sheets, glitch scan |
| `audio/` | voice, word times, instruments and effects (`mix.py`), your music and cues (`score.py`) |
