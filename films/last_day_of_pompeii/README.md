# The Last Day of Pompeii (62 s, 1920x1080, 30 fps)

Original code-only film. No AI images, no reference frames, no imported art. Every frame is a pure function of time.

## Rebuild
```bash
npm i playwright @fontsource/montserrat @fontsource/figtree @fontsource/share-tech-mono @fontsource/federo && npx playwright install chromium
pip install kokoro-onnx soundfile numpy faster-whisper geopandas
# voice model (Apache 2.0): kokoro-v1.0.onnx + voices-v1.0.bin -> tts/   |   Natural Earth ne_10m_land.geojson -> geo/land.json
python audio/voice.py            # one WAV per scene -> timing.json (ffprobe durations, no time stretching)
python audio/words.py            # word times
python geo/coast.py              # Bay of Naples coast -> geo/coast.json
node compositor/still.js s05@29.6            # one frame -> out/
node compositor/render.js 5                  # all frames, 5 workers. A range: node compositor/render.js 5 830 925
python audio/mix.py && bash compositor/assemble.sh
```
Steps 1-3 are already done; their results are included.

## Where to edit
| Folder | Content |
|---|---|
| `rigs/` | cast colours and builds, limbs and hands, heads and bodies with separate front, three-quarter, profile and rear drawings, walk and run cycles with locked feet |
| `sets/` | bakery, street, Vesuvius, props. `setMood()` recolours a whole set (noon, ash, dusk, night, dawn, ruin) |
| `fx/` | eruption column, pumice, ash layers, surge, flakes |
| `templates/` | shot tools (camera, clock, clip, shake) and page shell |
| `scenes/` | s01 to s08, times are film seconds |
| `compositor/` | timeline and transitions, still tool, parallel renderer, assembly |
| `audio/` | voice, word times, synthesised score and effects, ducking |

New topic: change the text in `audio/voice.py`, run it, then rewrite `scenes/` against the new `timing.json`.

## Facts and limits
- Around 1 PM start, pumice fall for about 17-18 hours, about 1.5 m of pumice by about 1 AM, deadly current shortly after 7 AM: see the source list in the chat.
- Column height is given as 30-34 km; the film says 30. Population estimates differ; the film uses 12,000.
- 81 carbonised loaves were found in 1862 in the oven of the bakery of Modestus. Whether they were baking or stored there is not known. The film's scene of the baker is a reconstruction, and the family is invented.
- The film gives no calendar date, because August and October are both argued for.
- The map shows the modern coastline (Natural Earth, public domain). The coast in AD 79 was different.
