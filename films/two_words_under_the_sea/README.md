# Two Words Under the Sea (60 s, 1920x1080, 30 fps)
Original code-only film. Land shapes: Natural Earth (public domain). No AI images, no reference frames.
```bash
npm i playwright @fontsource/montserrat @fontsource/figtree @fontsource/share-tech-mono @fontsource/federo d3-geo d3-array && npx playwright install chromium
pip install kokoro-onnx soundfile numpy faster-whisper      # voice model files go to tts/ (only to change the narration)
bash compositor/check.sh                # syntax and double names
node compositor/still.js s09@58.3       # one frame -> out/
node compositor/render.js 5             # all frames
python audio/mix.py && bash compositor/assemble.sh && python compositor/pops.py
```
`PLAN.md` idea, comparison table, continuity | `scenes/` s01-s09 | `rigs/` people | `sets/s_sea.js` city, sea animals, ships, cable | `audio/voice.py` script | `audio/score.py` music and effects

Facts: the Portugal-Brazil cable is about 5,900-6,000 km long with a round trip under 60 ms, so about 0.03 s one way for the light itself. A real chat message also passes servers and phones and takes longer. Cables carry about 97-99% of data between continents. Around 200 faults happen a year, mostly from fishing and anchors. In the deep sea a cable is about as wide as a garden hose, and its fibers are about as thin as a hair. The people, the ship and the sea animals are invented, and sizes and depths in the pictures are simplified.
