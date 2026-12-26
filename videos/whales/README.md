# How Whales Live in the Ocean

5 min 26 s, 1920x1080, 30 fps. Narration is `voice_in/narration.wav`, used unchanged. All pictures and all music are built by the code in this folder.

## Rebuild

```bash
npm install                      # playwright, fonts, d3
npx playwright install chromium  # skip if a browser is already installed
pip install numpy soundfile      # ffmpeg must be on the PATH
cp voice_in/narration.wav audio/narration.wav
bash compositor/check.sh
node compositor/render.js 4      # 9771 frames into out/frames
python audio/mix.py              # out: audio/mix.wav
bash compositor/assemble.sh      # out: out/film.mp4
python compositor/pops.py        # glitch scan
```

A single picture: `node compositor/still.js s09@154.8` (chapter and film time in seconds).

## Where things are

| What | File |
|---|---|
| Shot plan, cast, continuity | `PLAN.md` |
| Chapters (one per file, film time in seconds) | `scenes/s01.js` to `s16.js` |
| Chapter transitions | `compositor/timeline.js` |
| Whales, diver, ancestor, sea life | `rigs/whale.js`, `rigs/life.js` |
| Water, sky, floor | `sets/s_ocean.js` |
| Badges, labels, shot switcher | `templates/t_ocean.js` |
| Music and effects | `audio/score.py`, `audio/mix.py` |
| Chapter times and word times | `timing.json`, `words.json` |
| Credits and YPP proof | `credits.txt`, `ypp-proof.md` |
