# She Is the Spaceship (60 s, 1920x1080, 30 fps)
Original code-only film. Land shapes: Natural Earth (public domain). No AI images, no reference frames.
```bash
npm i playwright @fontsource/montserrat @fontsource/figtree @fontsource/share-tech-mono @fontsource/federo d3-geo d3-array && npx playwright install chromium
pip install kokoro-onnx soundfile numpy faster-whisper      # voice model files go to tts/ (only to change the narration)
node compositor/still.js s08@52.6       # one frame -> out/
node compositor/render.js 5             # all frames
python audio/mix.py && bash compositor/assemble.sh && python compositor/pops.py
```
`PLAN.md` idea, comparison table, continuity | `scenes/` s01-s08 | `rigs/` people and micro-organisms | `sets/` space, station, globe | `audio/voice.py` script | `audio/score.py` music and effects

Facts: about 38 trillion bacteria in a 70 kg adult (estimate). Weight-bearing bones can lose about 1% a month without countermeasures. Dormant herpes viruses were shed by 14 of 23 station astronauts in one study, mostly without symptoms. Crews exercise about 2 hours a day. Dried *Deinococcus* pellets survived 3 years outside the station (Tanpopo). The heroine is invented.
