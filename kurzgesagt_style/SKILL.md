---
name: kurzgesagt-style
description: Director's bible for making new explainer videos in the flat-vector Kurzgesagt look, using code only (SVG/Canvas rendered to frames, 1920x1080, 30 fps). Covers script structure, palettes, character rigs, camera, transitions, UI kit, timing, sound and critique. Use it when someone asks for an animated science, history, space or biology explainer in this style.
---

# Kurzgesagt style: director's bible

**References (all three were scanned from start to end):**

| Code | File | Length | Look it teaches |
|---|---|---|---|
| CIV | `Kurzgesagt – In a Nutshell - We Finally Know More About Humanity’s First Civilization.mkv` | 17:30 | people, history, maps, isometric towns, day/night |
| NEP | `Kurzgesagt – In a Nutshell - Something Is Very Wrong Inside Neptune.webm` | 14:00 | space, danger, visor POV, HUD, gradients, grain |
| DIE | `Kurzgesagt – In a Nutshell - Dying Is Complicated.webm` | 14:00 | body, cells, character molecules, light against dark |

Source folder: https://drive.google.com/drive/folders/12Tdh46rHEU_xDI61zWBFiS_SO06TDbCJ

Time codes are written `CIV 3:22`. `study-047` means `refs/study-047.jpg`. **[OBS]** = seen or measured in the reference. **[RECIPE]** = my proposed way to code it. **[UNMEASURED]** = not known, do not state it as fact.

## Contents

- [Core rules card](#core-rules-card)
- [How to use this skill](#how-to-use-this-skill)
- [New topic, new scenes](#new-topic-new-scenes-strict) and the [`engine/` folder](#the-engine-folder)
- [0. Medium](#0-medium)
- [1. Script and transcript timing map](#1-script-and-transcript-timing-map)
- [2. Observed playback samples](#2-observed-playback-samples)
- [3. Art, light and colour](#3-art-light-and-colour)
- [4. Model sheet](#4-model-sheet)
- [5. Visual metaphors and UI kit](#5-visual-metaphors-and-ui-kit)
- [6. Environments and camera](#6-environments-and-camera)
- [7. Animation, timing and VFX](#7-animation-timing-and-vfx)
- [8. Sound](#8-sound)
- [9. Templates (tested code)](#9-templates-tested-code)
- [10. Critique brief](#10-critique-brief)
- [11. Evidence limits](#11-evidence-limits)
- [Verified Lessons](#verified-lessons): real bugs, root causes and the rules that fixed them
- `refs/shotlist.md`: every shot with time, camera, study file and narration. `refs/transcript.md`: full transcript.

## Core rules card

1. Render 1920×1080, full frame, no letterbox, 30 fps. Every frame is a pure function of time. Never use `Math.random()`.
2. Everything is flat 2D vector shapes. No black outlines on people, props or places. Edges come from colour contrast.
3. Shadow is a second flat shape in a *different hue*, not a darker grey: skin `#D9422C` → `#C32626`, hair `#4E177B` → `#2E0C4B`.
4. One light idea per shot. Rim light is an offset copy of the silhouette *behind* the figure, 8–25 px, on the side of the light. It is not an outline (the three allowed contours are in section 3).
5. Pick one background gradient per shot (2–4 stops) and keep 70% of the frame inside one colour family. Put the subject in the opposite temperature.
6. Limbs are tubes with round ends and soft bends. Faces have two dot eyes, two capsule brows and one small mouth stroke.
7. Texture is short horizontal pills, 12 px high with full round ends, in groups of 3–8. No photo textures.
8. Every abstract idea in the script becomes one physical picture. If a sentence has no picture, rewrite the sentence.
9. Show one new idea per beat. A beat lasts 3–8 s. Something moves in every beat, even if it is only drift, blinking or smoke.
10. Prefer to *transform* over cutting. Match shape, pose or position across the change.
11. Big moves use `cubic-bezier(.75,.07,.32,.89)` for 0.8 s, or `(.69,.10,.24,.89)` for 1.2 s. Never linear, never bouncy.
12. Only small things overshoot (labels, circles): 0 → 1.17 → 1.0 in 0.45 s. Characters and cameras do not bounce.
13. Hold the picture still for 0.5–2 s after a big move so the viewer can read it.
14. Labels are solid boxes with a small pointer triangle and white bold sans text, 1–3 words. Each stays at least 1.5 s. A label says only words and numbers from the script. Never subtitle the narration.
15. Use at least three depth planes. Far planes are paler and closer to the sky colour. Near planes are dark and may blur. Open water, sky and space need them too: far shapes, a middle group and near specks or corner plants, each at its own speed (`deeps`, `reef`).
16. Change shot size on every cut: wide → medium → insert → wide. Never two similar framings in a row.
17. Colour carries the story: warm means alive, safe or active; cold purple means dead or dangerous; black means unknown.
18. Put a small joke in the *picture* (speech bubble, silly face) while the narrator stays calm and serious.
19. Sound effects only for things that visibly happen. Leave real silence before the hook and near the end.
20. Make new characters, props and names. Never copy the channel's name, logo, bird mascots, stickers, sponsor cards, any reference frame or any reference scene into the output.

## How to use this skill

1. Read the rules card and **Verified Lessons**, then section 1. Write the script first, as a table: `line | picture | shot size | camera | transition out`.
2. Pick the colour world for each chapter from section 3 and the matching study frames.
3. Open the study frames that are closest to each planned shot. `refs/shotlist.md` lists them. For movement, open the `motion-##.jpg` strip, because stills do not show timing.
4. Start from `engine/` (or paste the small kit from section 9), build each shot as `S.name = t => svgString`, and render frames.
5. Put each output frame beside its study frame and run section 10. Fix and render again.
6. Add every bug you found and fixed to **Verified Lessons**.

**Look at all study images before writing code. Start with these 30 frames:** 001, 017, 023, 025, 034, 042, 047, 053, 075, 089, 109, 125, 129, 141, 149, 213 (CIV) · 271, 292, 327, 349, 401, 411, 431, 478 (NEP) · 532, 558, 590, 626, 645, 690 (DIE). Then motion-01, 02, 04, 05, 07, 16, 21.

**Study only, never copy:** some frames contain the channel's bird mascot (for example 626, top right), sponsor pages, product shots or logos. Take timing, colour and construction from the frames, not characters or brand items.

The kit gives correct *construction*. It does not give enough *detail* by itself. A finished wide shot in the reference has about 60–300 separate shapes, so add props, plants, rocks, small people and pills until yours is as dense as the study frame.

### New topic, new scenes (strict)

The references teach **how** to draw, move, light and tell. They never supply **what** is shown. For every new film:

1. Write the story and picture list from the topic *before* opening the study frames, then use the frames only for colour, construction, density and timing.
2. Do not rebuild a scene from `refs/`, from the examples in section 9 or from an earlier film. Same subject is allowed only if the topic needs it (a volcano film needs a volcano); then change at least the place, the camera, the action and the cast.
3. Design a new cast: other builds, hair, clothes, colours and names. The baker's family, the astronaut and robot, the bacteria with suitcases, the paper boat of light and the cable ship crew belong to old examples.
4. Pick a new main metaphor and a new time or depth marker. Do not repeat the oven, the doorway of light, the flame bubbles, the game menu, the body as a spaceship or a message travelling through a cable.
5. Before rendering, write a `PLAN.md` with the continuity list and the table `my shot | closest reference or old shot | what is different`. If "what is different" is empty or only a colour, design the shot again.

What *should* stay the same: flat shapes, coloured shadows, palette logic, type, label shapes, easing curves, pacing and sound rules.

### The `engine/` folder

`engine/` holds the newest code: characters with four real views, hands, seated poses, locked feet, moods, clouds and debris, sound mixer and parallel renderer, with every fix from Verified Lessons inside. Start from it (see `engine/README.md`). Section 9 is a smaller kit in a few blocks, useful for space, biology, maps and diagrams; `engine/core/kit.js` already contains those same functions.

## 0. Medium

**Characters: 2D. Environments: 2D, with 2.5D layered parallax in moving shots.** I looked at every shot. [OBS]

- Flat fills, no perspective change on faces or bodies when the camera moves, and parallax between separate layers. An ad section in CIV (16:52) shows a studio screen with a layer list and speed graphs, which fits 2D layer animation software. The exact program is [UNMEASURED].
- Isometric towns (study-125, 176, 221) are drawings on a 2:1 grid (edges measured at 26.2–26.8°). They pan but never turn.
- **3D-looking exceptions**, all with flat colours: turning planets with bands sliding over a sphere (NEP 1:43, study-431), the planet split into nested half shells (NEP 9:16, motion-23), and the obsidian crystal that turns (CIV 6:36). A real mesh or a 2D trick would look the same here, so the method is [UNMEASURED].
- There is no pixel grid, no paint texture and no cel line art.
- Live-action appears only in shop and sponsor sections. Do not copy those.

**Stack** [RECIPE]: SVG strings built in JavaScript, one function per shot, rendered with headless Chromium and joined with ffmpeg. The marbled liquid is drawn on a small Canvas inside the SVG. Use Three.js with `MeshBasicMaterial` only if a planet must really turn.

## 1. Script and transcript timing map

Read `refs/transcript.md` next to `refs/shotlist.md` before writing.

### Structure shared by the three videos [OBS]

| Window | Story work | How to adapt |
|---|---|---|
| **0:00–0:12** | Hook. CIV: "You probably think you know human history, but you don't." NEP: "You know nothing about Neptune. No one does." DIE: "Your heart beats one last time." (NEP and DIE put a shop ad first; leave that out) | One sentence that takes away a certainty or starts the event *now*. Picture: tiny subject, much black |
| **0:12–0:45** | Say why it is strange or hidden, and give one comparison the viewer can feel (history as dark matter, a lonely approach, blood stops) | One metaphor. It will be the frame for the whole video |
| **0:45–1:15** | Promise and honesty: "educated speculation". Title or question | Say what you will do together: "Let's …" Admit what nobody knows |
| **1:15–2:50** | The one rule the viewer needs (12,000-year calendar; sound needs a dense medium; oxygen and ATP) | Teach **one** tool only. Use a diagram and an object from daily life |
| **2:50–60%** | Ordered journey. CIV by time, NEP by depth, DIE by minutes since the heart stopped | Choose one axis and show it: progress bar, depth plate or timeline |
| **about 65%** | Biggest turn. CIV: the climate disaster (10:54). NEP: "Or maybe none of this is true" (9:50). DIE: gut bacteria break out (9:06) | Break your own pattern. New colour world, new chapter card |
| **75–90%** | Calm after the storm. The order becomes something new: writing, a new kind of matter, last living cells | Slower pictures. Bring back early images |
| **Last 45 s of story** | One small human thing, then an open thought. CIV: first name in history on a beer receipt. NEP: "What a beautiful gift to have so many secrets left to uncover." DIE: the exact moment "remains a mystery" | End on a feeling and a picture, not a summary |

### Tools that keep people watching

- **Physical demonstration:** the storm on a small street (NEP 2:09), the number of cells as dots (DIE 1:42), thunder you can compare by ear (NEP 4:02).
- **Honest gaps:** "We don't know exactly why", "Nobody knows what lies beyond this point". About every 60–90 s in CIV and NEP. The gap makes the next picture feel earned.
- **Escalation:** CIV goes camp → village → town → war → climate → city. NEP goes 50 km → 100 → 200 → 5,000 → 10,000. DIE goes seconds → 20 minutes → 1 hour → 24 hours → weeks. Each step is larger *and* has a new colour.
- **Repeated test object:** the archaeologist seen from behind (CIV), astronaut + robot (NEP), the boy and his glowing soul (DIE). The same figure enters every new place, so the viewer can judge size and mood.
- **Second version:** NEP plays the whole fall twice with a different ending. The first half of the second fall reuses the same shots on purpose.
- **Callback:** CIV shows its first sunset, field and valley again at 15:31 with "all the forgotten ones".
- **Dry joke:** the voice says "Oh well" while an ice dam breaks; a cell says "Oxygen is for weaklings."

### Sentence mechanics [measured on the story parts, ads left out]

| | CIV | NEP | DIE |
|---|---|---|---|
| Words in the story | 2,378 | 1,538 | 1,728 |
| Pace with pauses | 151 wpm | 136 wpm | 152 wpm |
| Median sentence | 13 words | 11 words | 13 words |
| Short / long (10% / 90%) | 6 / 24 | 4 / 21 | 5 / 23 |
| Pauses over 1 s | 30 | 42 | 16 |
| Pauses over 2 s | 0 | 14 | 1 |
| "you, your" / "we, our" | 11 / 49 | 23 / 23 | 96 / 2 |

- Present tense, active verbs, concrete nouns. History is told as if it happens now.
- Pick the speaker position from the topic: **you** for the body and danger, **we** for shared history.
- Pattern: long sentence that builds, then a very short one that lands. "They count the grain, distribute resources, collect taxes … " → "It's not much."
- Lists of three with a twist in the third.
- Every number gets a scale: "200 times higher than at the bottom of the Mariana Trench".
- One picture change for every 8–20 words.

### Short original outline (example of the pattern, new topic)

**"Your Tooth Kept a Diary"** (about 7 min, speaker position: you, axis: from birth to today, bar on screen)

| Time | Story | Picture |
|---|---|---|
| 0:00 | "There is a witness in your mouth. It has never forgotten anything." | black; one white tooth lights up like a moon |
| 0:15 | Bones rebuild themselves; enamel does not | a town of bone cells repairs walls, next to one silent white tower |
| 1:00 | The rule: enamel grows in daily layers | a tiny worker adds one glass tile each day; pull back: thousands |
| 2:00 | Birth leaves a line | the tile row jumps, a dark band runs round the whole tower |
| 3:00 | A fever, a move to a new town, a hungry winter | each event changes the colour of the tiles |
| 4:30 | Turn: scientists read a stranger 5,000 years old | lens opens on a tile, and we stand in her valley |
| 5:45 | What it cannot tell: her name, her voice | her figure is drawn, the face stays empty |
| 6:30 | "Tonight you will add nothing. It is already written." | the viewer's figure sleeps; one tooth glows; slow fade |

## 2. Observed playback samples

| Time | Visible evidence | Directing decision |
|---|---|---|
| CIV 0:01–0:11 (study-001) | Black screen. A torch fades in on one small person; ruins and blue ghosts appear only when the camera pulls back | Start tiny and dark. The light reveals scale, so curiosity comes before facts |
| CIV 0:49 (motion-04, study-017) | A man and child share a drink. A slanted wipe turns them into skeletons in the same pose | Make time and death visible with one match, with no text |
| CIV 2:10 (study-034) | A white doorway shrinks to a dot; "Year 2026" becomes "Year 12,026" | Turn a number change into distance |
| CIV 3:42–4:10 (motion-12, 13) | One 30 s sideways track passes mason, carver, carriers, then night | One long take shows a whole society. Dark foreground stones hide the joins |
| CIV 9:43 (motion-02) | An axe is held, lightning flashes twice, it swings, then a cut on the same arc to a farmer's hoe | Violence is hinted and turned into work by one match cut |
| CIV 10:06 (study-180) | The narrator figure ducks arrows and axes that come out of darkness | A joke body reacts for the viewer |
| NEP 0:12 (study-268) | Silence, black, a small planet | Real quiet resets the ear after the ad |
| NEP 3:03 (motion-16, study-327, 328) | Front close-up. Eyes move left and right; a bolt reflects on the visor; one blink; the eyes open wide | Show the threat in the reflection, not directly |
| NEP 4:04 (study-349) | Thunder on Earth, then on Neptune, as two sound players | Compare by *listening*. The narration stops |
| NEP 7:20 (study-401) | Extreme profile eye; a depth map is drawn inside the visor | Human scale and data share one frame |
| NEP 8:00 (motion-21, study-419) | Whiteout, a hand blocks the glare, eyes open slowly, the mouth opens | Quiet acting. About 5 s with one gesture |
| NEP 8:07 | Tiny figures, then giant black letters SUPERIONIC ICE fill the frame | Very small to very large, back to back |
| DIE 0:13 (motion-27) | A white-hot heart beats and the light goes out | Open with the exact event. The light is the life |
| DIE 1:42 (study-558) | A dot grid; 80% of the dots turn red | One dot = 30 billion cells. The unit is written small in the corner |
| DIE 2:27 (motion-30) | The body is an X-ray with a glowing brain. Purple skin grows over it from the outside in about 1.5 s. The eyes stop half open with grey irises | Colour does the acting |
| DIE 6:28 (study-626) | A dead face lies in profile and a timeline bar is laid over it | The chart and the consequence are on screen together |
| DIE 12:30 (motion-34) | A small lit soul leaves a dark face and flies for about 8 s over dark purple, a star flash, then about 2 s of empty dark | End by leaving. No summary card |

## 3. Art, light and colour

### Measured colour samples [OBS]

Native 1920×1080 frame, pixel in brackets. Video compression can move a value by 1–3 steps.

| Mood | Background and main fills | Accents |
|---|---|---|
| **Dusk, outside** CIV 3:22 study-047 | sky `#4A899F` (1850,4) → `#7C7F90` (1850,400) → orange horizon; far rock `#465993` (722,1079), `#3B3C73` (428,1079); path `#B43E15` (609,899), `#EA6615` (1845,1079) | plum edge `#6A2851` (34,631), leaf `#136F3B` (1449,730) |
| **Dry day** CIV 12:02 study-213 | sky `#FDE068` (971,0) → `#FECC4B` (1896,738); ground `#F3992A`, `#DC721D` (750,1079) | cloth `#F1D6B6` (1475,750) / `#ECBA7F` (513,724), cloud `#FBF6B1` (0,63) |
| **Green field** CIV 5:02 study-089 | `#9BE36C` (1900,4) → `#E8D354` (1900,200) → `#FFCD4C` (1900,400) | leaf `#098751` (1381,797), dark leaf `#005135`, near leaf `#002C44` (1834,1051), soil `#E65300` |
| **Night fire** CIV 4:11 | `#271F70` (1279,0), `#1F3B69` (0,573), `#1E2052` (1919,900) | lit stone `#BA440B` (908,177), `#992C1F`, fire `#FD9C00` (1280,1014) |
| **Interior** CIV 8:32 study-141 | `#320E30` (1329,403), `#6C182C` (1919,597), `#501028` (1760,75) | skull `#FFECD7` (1067,618) / `#F2A67F`, rim `#D17319` (1761,1000) |
| **Isometric town** CIV 7:22 study-125 | top `#FFECD7` (281,543), left `#EE9D79` (98,973), right `#B65D6B` (0,967), ground `#B36F00` (1919,924) | banner `#CE3738` (605,125) |
| **Map** CIV 1:52 study-025 | sea `#00B1B1` (1737,318), inner shade `#009595` (91,96), frame cream `#FCF3DC`, gold `#FFCE61` (61,1046), coral dash `#EE874B` (1719,54) | coast blue `#006FB3` (536,235), land `#43A347` (345,372), banner `#121843` (1196,832) |
| **Timeline board** CIV 1:35 study-023 | `#1E2B2D` (270,121) → `#115253` → `#0D6465` (1637,120) | after `#79AF41`, before `#236278`, tags `#813383`, `#AA3B00`, `#217D4F` |
| **Chapter card** CIV 2:58 | `#000C17` (0,556), pattern `#110B43`, `#17096A` (151,84) | title `#FDFEFF` with orange-brown glow `#5B2A18` |
| **Space** NEP 0:40 | `#01000B` (554,0) → `#0D0634` (1199,1027); planet `#01B4BD` (1743,723), `#005F84`, `#0D0CAB` | streak `#66CFFC`, `#C5FBEC` (785,649) |
| **Storm** NEP 1:53 | `#01002F` (0,479), `#0700A5` (315,73), `#00365A` (587,164) | opening `#01FCBA` (1516,183), `#93FCF0`, violet `#691BEA`, `#8492FD` |
| **Lava gas** NEP 6:44 | `#DC6B0D` (312,1023), `#CD4B15` (982,149), `#FAA701` (395,0) | `#C31C2B`, `#931254` (1475,772) |
| **Diagram** NEP 9:22 study-431 | `#000000` (1919,0) → `#0B004B` (661,1002) with a faint blue grid in the lower half | header `#08554F`, white lines |
| **Body, inside** DIE 0:15 | `#000015`, `#16054C`, `#2A0973` (1269,811), `#6422CC` (1394,579), `#8531F6` (583,358) | hot heart `#FDFDFD` → yellow → red |
| **Night stage** DIE 0:46 | `#493ADA` (100,4) → `#271E92` (100,400) → `#090652` (100,800) → `#00023F` (100,1000) | bones white / `#A9D1FA` |
| **Cream stage** DIE 0:42 study-535 | `#FCF0A4` (60,4) → `#FDF7C0` (60,600) → `#FEFBD0` (60,1000) | skin orange, dark red hair |
| **Cells** DIE 7:29 | `#FBCA3B` (1128,553), `#FED662` (446,299), `#FDA71C`, `#FE8200`, wall `#650D79` (1827,975) | outer `#FD8192`, `#DA3D98`, label `#FC4500` |
| **Hospital** DIE 6:42 study-630 | `#4CB1D8` (455,297), `#095DA7`, `#0E86CD` | sheet `#C1A2E9`, pillow `#C94AD9`, coat `#DCE5F1` |

Colour worlds per video [OBS]: CIV is orange, teal and purple. NEP goes from teal to purple to red to white, one colour per depth layer. DIE is always **warm = alive, purple = dead**, and the same drawing is recoloured to show death.

### Line, edge and shadow

- **No outlines.** Three exceptions, all on purpose: a dark plate around skeletons on a dark ground (`study-017`, about 14–20 px, near black); a white or yellow contour on a glowing or highlighted thing (`study-411`, `study-401`); drawn-line art such as rock carvings and sparks.
- **Cel shading:** 2 tones on small figures, 3 on close-ups. The shadow has a hard edge and follows the body shape. The far arm and far leg are fully in the shadow colour (`study-047`).
- **Hair shadow:** a thin crescent of skin shadow colour under the hairline (`study-213`).
- **Neck** is always in the shadow colour.
- **Contact shadow:** one flat ellipse, the ground hue made darker, 30–45% opacity, about 1.5× as wide as the feet. No blur.
- **Objects from above** drop a hard shadow offset down and slightly right (`study-133`).
- **Gradients** are allowed on skies, stages, glow, large limbs in special light (`study-411`) and faded leg ends. They are not used on ordinary skin or cloth.
- **Rim light:** an offset copy of the whole silhouette behind the figure. Measured 9 px at medium size (`study-141`) and about 25 px, `#FBFC84`, in a close two-shot (`study-411`).
- **Highlight on wet or gel things:** a pale round-ended stroke that follows the inner edge and breaks at a corner (`study-645`).

### Texture

- Horizontal pills and dots on rock, brick and earth. Angled pills on cloth. Broken pills on far water.
- **Grain** is seen only in NEP, as a *noise dissolve* on glow edges and wave bands (`study-292`, `study-327`). [RECIPE] `feTurbulence` baseFrequency about 0.8, thresholded, used as the mask of a radial gradient. Keep it off faces.
- Background blobs: large soft shapes in a colour 3–6% away from the ground.

### Type

| Use | Look [OBS] | Free substitute [RECIPE] |
|---|---|---|
| Banner, map label, CIV tags | bold wide geometric sans, white | Montserrat 700 |
| DIE and bubble labels | bold round geometric sans, white | Figtree 600 |
| NEP HUD, leader lines | square monospaced tech font | Share Tech Mono |
| NEP scenario titles | heavy art-nouveau display serif, gradient fill, star glints | Limelight |
| Chapter cards | CIV thin carved letters with warm glow; DIE condensed round capitals in magenta | Federo; Saira Condensed 700 |

The real font names are [UNMEASURED]. Narration is **never** captioned. Small grey notes (about 24 px) may sit at the bottom right.

## 4. Model sheet

Unit **D = top of hair to chin**. In native close-up `study-213`, D ≈ 458 px. All values are read from ruler overlays on native frames, ±0.02 D.

### Adult, CIV rig [OBS]

| Part | Size in D | Note |
|---|---|---|
| Whole body | **4.8** (682 px at D = 142, `study-047`) | NEP and DIE teens 4.4–5.3 |
| Face width | 0.58 | round, a little narrower at the chin |
| Hair width | 0.87 | wider than the face on both sides |
| Eyes | dots, Ø 0.11, centres 0.25 apart | about 0.33 above the chin |
| Brows | capsules 0.17 × 0.06 | about 0.105 above the eye centre |
| Mouth | stroke 0.135 × 0.044, round ends | shadow-skin colour |
| Nose | none on small rigs | |
| Ears | circles Ø 0.20, 0.31 from the centre line | same colour as the face |
| Neck | 0.26 wide, round lower end over the collar | |
| Shoulders | 1.23 wide | sloping |
| Arm | 0.38 at the shoulder → 0.30 at the wrist | one smooth tube |
| Leg | 0.42 → 0.33 | knee is a soft bend |
| Tunic | collar to hem 2.1 | hem 1.3 wide |
| Hem to sole | 1.6 | |

### Three rig families [OBS]

- **A. Simple (CIV, small people in DIE):** dot eyes, no nose. Use for crowds, history and wide shots.
- **B. Astronaut (NEP):** white eyeballs 0.25 × 0.18 of the face width, iris with a pale streak, soft under-eye shadow, small nose highlight, tiny mouth (`study-327`). The visor is a rounded trapezoid, wider at the top: white glare top left, yellow crescent bottom right, dark blue ring, two grey-green outer rings.
- **C. Thermal boy (DIE):** oval eyes 0.33 × 0.25 of the face width, centres 0.58 apart, ringed iris with two white dots, capsule nose, open mouth with a white upper tooth bar. The face is built from 4–5 inset bands from red to white (`study-532`).

### Views

| View | Rule |
|---|---|
| **Front** | symmetrical head, both ears, both arms equally lit. Study-327, 532 |
| **Three-quarter** (default) | move the features 0.03–0.05 D towards the look direction, hide part of the far ear, far limbs in shadow colour, torso stays almost frontal. The head is nearly always tilted 5–10°. Study-047, 089, 141, 213 |
| **Profile** | flat forehead, small round nose bump, one eye, one brow, ear in the middle of the head, hair mass behind. Beard is a block. Study-271 (pilot), 401 (extreme close-up). Study-249 is a *lost* profile: turned slightly away, features hidden behind hair, ear and beard |
| **Rear** | no features. Hair covers the head; you may see a cheek and ear edge, as in study-034. Shoulders and sleeves carry the pose. Used for the viewer's stand-in |

### Hair, clothes, props

- Hair is 2–4 overlapping lumps: a dark back mass and lighter front curls. A bun, beard, braid or dreadlock is one more lump or tube.
- Tunic: one shape, angled pill print clipped inside, dark belt with **two hanging tails** that swing late. Folds are not drawn. At most show one hem band or a shoulder wrap.
- Trousers (DIE): wide tubes with a gathered end, drawstring, bare round feet.
- **Silhouette contrast:** pair a tall bearded shape with a short curly one, a slim human with a round robot, a small soul with a giant face.
- Skin tones vary by person and by light. Do not use one red for everyone: a red-orange (`study-213`), an orange-tan (`study-626`), a mid brown (`study-149`) and a deep plum (`study-109`) all appear.

### Rig and joints

- Shoulder, elbow, hip, knee use two-bone IK. Draw the limb as one thick curved stroke. Never show a joint disc.
- Elbows hang down. If the hand is above the shoulder, the upper arm goes out and the forearm goes up.
- Draw order: far arm, far leg, near leg, torso, neck, head, prop, near arm.
- Hands may be bigger than real: about 0.35 D long.

### Hands [OBS]

| Pose | Build | Study |
|---|---|---|
| Mitt | one tapered blob + one thumb capsule. Default at small and medium size | 213 left hand |
| Open hand | palm + 4 short round fingers + thumb, fingers touching | 034 |
| Holding | thumb in front of the object, the rest of the hand behind it | 133 (cup) |
| Flat support | whole mitt lies on the object, fingers together | 141 (skull) |
| Point / thumbs-up | fist with 4 scallops + one long capsule | 411 |

### Faces and changing emotion

| Emotion | Brows | Eyes | Mouth |
|---|---|---|---|
| Calm | flat, ±4° | dots | short flat stroke |
| Worry | inner ends up, 18–24° | dots looking at the object | small arch down |
| Anger, effort | inner ends down, lower | slightly cut by the brow | short arch down |
| Joy | higher, flat | dots or closed arcs | arch up, or small open shape |
| Fear | high and tilted | whites get larger, iris smaller | open, lower lip pulled down |
| Death | flat, relaxed | half closed, iris grey | open, still |

Change order [OBS, NEP 3:03 and 8:00]: **eyes first, then brows (+0.1 s), then head (+0.15 s), then mouth.** A blink is 4–5 frames at 30 fps. Hide an eye-direction change inside a blink. There is no lip sync: characters never speak the narration.

## 5. Visual metaphors and UI kit

### How an abstract idea becomes a picture [OBS]

| Idea in the script | Picture used | Where | Pattern to reuse |
|---|---|---|---|
| Time has passed, these people are gone | same pose, now skeletons | CIV 0:49, motion-04 | **Match and replace** |
| Our calendar hides most of history | white doorway far away at the end of a light beam | CIV 2:08, study-034 | **Number → distance** |
| Memories of lost people | blue flame bubbles that open, drift, burst to sparks | CIV 0:30 and 10:27, motion-11 | **Portal** (and callback) |
| How common something is | dot grid changes colour, one big % on top | DIE 1:42, study-558 | **Count the dots** |
| Life leaves the body | thermal colours cool to purple | DIE 0:13, 2:27 | **Temperature = state** |
| A process has a deadline | timeline bar over the scene, pointer labels at the ends, scale changes later | DIE 2:20, 6:28, 6:52 | **Bar on top of the drama** |
| Chemistry or a formula | characters in circles, with panel borders shaped like arrows | DIE 7:16 | **Panels as an equation** |
| Balance is lost | coloured dots on both sides of a wall mix | DIE 4:33 → 4:47 | **Order → disorder** |
| Cells struggle | cells with tired faces, sweat, short bubbles | DIE 7:26–8:05 | **Small characters** |
| How strong the wind is | a toy street: tree, cat, house blows away | NEP 2:09 | **Bring it home to everyday scale** |
| How loud thunder is | two waveform players | NEP 4:04 | **Listen and compare** |
| Two theories | game menu with locked and completed levels | NEP 4:36, 9:57, 12:23 | **Choice as a game** |
| We do not know | cut-open planet with "?"; labels scramble to "?" | NEP 4:30, 9:50 | **Show the gap** |
| Growth over generations | side-view strip: people walk while towns change behind | CIV 8:50, 12:50 | **Conveyor of time** |
| Population | a line rises over a skyline that grows below it | CIV 13:35 | **Chart made of the subject** |
| Many cultures connect | dotted routes draw between towns, then goods in circles | CIV 5:36, 6:42 | **Network** |

Rules: use one metaphor per idea. Let it *move* into the next one. Bring back 2–3 of them later with a changed meaning (the bubbles return at CIV 10:27, the first sunset returns at 15:34, the fall shot returns at NEP 10:09 with a new ending).

### Signature kit (native px) [OBS]

| Piece | Geometry | Study | Kit call |
|---|---|---|---|
| **Pointer label** | box 91–116 px high (single line), square corners, 40–50 px side padding, pointer triangle about 26 px | 626, 690, 590 | `label()` |
| **Banner** | long hexagon 84–96 px high, points about ½ of the height, hard shadow offset (8,10) | 020, 023, 025, 125 | `banner()` |
| **Circle lens** | white or gold ring 8–12 px. The scene continues inside. Opens from 0 | 020, 025 | `lens()` |
| **Lens pair + line** | small gold circle joined to a larger one by a 8 px line | 020, motion-08 | `lens()` + path |
| **Pin medallion** | circle picture + tag + pointer, stands on the timeline | 023 | `lens()` + `label()` |
| **Speech bubble, talk** | capsule with a thin curved tail, 2–4 words, bright fill | 649, 703 | `label(…,{rx:40,ptr:'none'})` + tail stroke |
| **Speech bubble, picture** | white circle ring with a tail. A small scene inside, no words | 149 | `lens()` + tail |
| **Map frame** | 22 px cream, 26 px gold, 22 px cream with coral dashes, inner shade top and left 42 px | 025, 043 | `mapFrame()` |
| **HUD plate (NEP)** | right-aligned mono text, one thin chevron line at the right edge | 292 | `hud()` |
| **Leader line (NEP)** | thin diagonal then horizontal line, label above it, tiny triangle at the end | 422, 431 | `leader()` |
| **Diagram header** | dark teal bar fading to the right, thin mint line below, spaced capitals | 422, 431 | rect + text |
| **Panel split** | 2–4 panels, 8–16 px white line, straight, slanted or arrow-shaped | 104, 109, 688 | `wipe()` / clip |
| **Chapter card** | dark pattern, small first line, big second line, progress bar with the active part in orange | 042, 634, motion-09, 32 | text + bar |
| **Big number** | about 185 px high white digits with a thick rounded coral contour | 558 | text + stroke |

Red strings, paper stamps and pinned photo boards do **not** appear in these three videos. Do not add them.

**Maps:** use real geography. [RECIPE] Take Natural Earth 1:110m or 1:50m with `geopandas`, clip and project it, call `simplify()`, round the corners with `buffer(+r).buffer(-2r).buffer(+r)`, export one SVG path per land mass and draw it with `land()`. Then add patches of green, orange and ochre, brown mountain lumps, 6–10 px rivers and small wave marks. Never draw a real country by guesswork.

## 6. Environments and camera

### Building places

- Front-view landscapes are 4–6 flat bands with soft curves. Put the horizon at 45–60% of the height.
- **Rocks** (`study-047`): one round body, dark strip on the side away from the light, two or three round-ended bars of lighter colour near the top.
- **Stone pillars** (`study-053`, 059): rounded blocks, dark side face, one large jagged shade patch, a few short pills (purple on navy stone in 053 and 059, orange on red stone in 075).
- **Plants:** leaves are tapered crescents with a lighter and darker half. Far copies are one flat colour close to the sky (`study-089`).
- **Towns, front:** stacked boxes with a cream or orange lit face and a brick-red shaded face, stairs, rows of slot windows, small roof frames (`study-246`).
- **Towns, isometric:** 2:1 grid. Three face colours (top lightest, right darkest). Paths are 40–60 px cream ribbons. Many small workers, animals and pots. Each one repeats a tiny action.
- **Cutaway house** (`study-129`): a white shell with round corners. The cut opens to a warm interior.
- **Inside the body:** dark violet stage, lumpy pink-purple tissue at the left and right edges, floating shapes at three blur levels.
- **Clouds (NEP storm):** circles joined into banks, long horizontal bars cutting through, one bright opening.

### Depth

| Plane | Colour | Parallax multiplier |
|---|---|---|
| Sky, stars | gradient | 0–0.15 |
| Far hills, far town | 60–80% mixed with the sky | 0.25–0.55 |
| Action | full colour | 1.0 |
| Foreground leaves, rocks, dark stones | darkest, sometimes blurred 6–20 px | 1.2–1.3+ |

The scan tracked a second moving plane in 3,252 samples across the three videos. Its median speed was 0.84–0.96× the main plane, the middle half ran from 0.20–0.44× to 1.14–1.20×. This mixes characters with scenery, so the table is a [RECIPE] that sits inside the measured range.

### Camera statistics [OBS, full scan at 30 fps]

| | CIV | NEP | DIE |
|---|---|---|---|
| Hard cuts found | 108 | 88 | 64 |
| Extra soft transitions found | 87 | 70 | 104 |
| Median shot between hard cuts | 6.6 s | 7.8 s | 4.8 s (many quick ad cuts) |
| Longest take without a cut | 68.4 s | 50.4 s | 93.4 s |
| Time with the main plane locked | 27% | 29% | 27% |
| Zooming in / out faster than 1%/s | 16 / 21% | 23 / 15% | 25 / 20% |
| Median drift speed | 10 px/s | 10 px/s | 8 px/s |
| Fast moments (90th percentile) | 208 px/s | 136 px/s | 193 px/s |

Meaning: the camera is almost always *slightly* alive, then makes a short, very fast move.

### Camera moves to use

| Move | Numbers | Use |
|---|---|---|
| **Idle drift** | 8–20 px/s or 0.3–1% zoom per second, linear, for the whole shot | default |
| **Lateral track** | 30–60 s take, 60–250 px/s, foreground objects pass every 4–6 s | show a society or a journey (motion-12) |
| **Whip zoom** | ×0.5 or ×2+ in 0.8 s, `whip` curve | go from detail to whole (motion-05, 20, 31) |
| **Whip pan** | 900–1,800 px in 0.8–1.2 s, `travel` curve, motion blur | next location |
| **Vertical climb** | about 2 s of growing speed, then a soft stop in 0.5 s | growth, depth (motion-06) |
| **Push into a hole** | zoom into an eye, mouth, circle or dot until it fills the frame | chapter change (CIV 1:53) |
| **Rack focus** | near object blur 0 ↔ 16 px while the far one does the opposite, 0.6 s | point at a new subject (DIE 4:04, 9:00) |
| **Shake** | only at an impact, 3–6 frames, up to 12 px, dies out [RECIPE] | hit, explosion |

- Lens feel is long and flat. There is no handheld look. Low angle is used for weight (pillar, CIV 4:26). Top view is used for food, objects and maps.
- **Visor POV** (`study-325`): white outside, yellow and mint rim, HUD lines, own gloves at the lower corners, streaks from the centre.
- Shot sizes [OBS]: small figure in a huge place, chest-up two-shot, insert of hands or an object, extreme close-up of an eye. Knee-up shots are rare.

### Screen direction and eyelines

- Journeys go **left to right** (walkers 3:20, migrants 8:50). In CIV the tracking camera also moves to the right.
- Falling in NEP usually goes **top left to bottom right**, so the viewer always knows "down". The way home goes up.
- The rear-view explainer stands on the right and looks left at the evidence.
- In two-shots people usually look at each other or at the object between them, not at the viewer. Looking at the viewer is saved for shock (`study-328`) and for characters who are dying (`study-532`).
- On a time axis, past is left and now is right.

### Transitions

| Transition | Build | Where |
|---|---|---|
| Slanted match wipe | edge slanted about 17–20°, 0.6 s, whip curve, poses aligned | motion-04 |
| Chevron wipe | the edge is an arrow point (< shape) with a thin white line, 0.7 s, sharp start and long tail | motion-28 |
| Portal / circle iris | a circle opens to the next scene, or the scene shrinks into a circle and becomes an object | motion-11, 17 |
| Foreground wipe | a dark near object crosses; the world behind it has changed | motion-13, DIE 11:38 |
| Match on action | same arc, same screen position, cut at the fastest moment | motion-02 |
| Match on shape | sprout → vine, boy → bones, planet → cross-section | motion-06, 29 |
| Panel push | the picture narrows and a new panel slides in | motion-14 |
| Light fill | glow grows to white or a colour, new scene fades out of it | DIE 6:05, NEP 7:56 |
| Fade to black | chapter end or ad border only, 0.5–1 s, with silence | NEP 0:11, DIE 12:35 |
| Plain cut | new place or new size on a new sentence | everywhere |

## 7. Animation, timing and VFX

Source files are 60 fps with a new picture on every frame. The recipes below are for **30 fps** output. `f` = frames at 30 fps.

### Easing measured on native frames [OBS]

| Move | Duration | Best-fit curve | Fit error (RMSE of progress) |
|---|---|---|---|
| Whip zoom-out ×0.50, CIV 5:00 | 0.78 s | `cubic-bezier(.75,.07,.32,.89)` | 0.0005 |
| Whip pan 1,430 px diagonal with ×0.21 zoom, NEP 7:37 | 1.18 s | `cubic-bezier(.69,.10,.24,.89)` | 0.0015 |
| Shrink to ×0.04, DIE 1:10 | 0.63 s | starts fast, `cubic-bezier(.01,.01,.26,.95)` | 0.0008 |

Peak speed is at 48–53% of the first two moves. In DIE 8:20 the zoom starts almost at once at full speed (difference jumps from 13 to 51 in one native frame) and slows for 0.55 s: use this for a shock.

### Frame recipes

| Action | Frames @30 | Evidence |
|---|---|---|
| **Label or circle pop** | f0 = 0 → f3 = .45 → f7 = 1.17 → f13 = 1.0. Next label 4–12 f later | motion-07 |
| **Circle, then line, then circle** | circle 7 f, line 9 f, second circle + tag 10 f | motion-08 |
| **Walk** | cycle about 27–28 f. Contact, pass, contact, pass every 7 f. Body highest when passing. The staff tilts ±15°, one beat late | motion-01 |
| **Heavy swing** | hold raised 27–36 f with 2–4° drift back → swing 18 f, slow-fast → pale grey arc smear on the fastest 8 f → cut before the hit → next shot begins in the follow-through | motion-02 |
| **Hoe hit** | tool enters soil on 1 f, 5–8 dirt bits fly, tool stays still 6–8 f, slow lift 20 f | motion-03 |
| **Jump** | look at the exit 15 f → deep crouch 15–20 f → dive through the opening in about 25 f, a dark wedge shadow follows the body | motion-18 |
| **Startle** | flash f0 → blink f2–f6 → eyes +25% and brows up by f12 → slow push for 30 f | motion-16 |
| **Quiet fear** | squint 30 f → hand comes in 20 f → blink → hand leaves → eyes open 15 f → mouth opens 12 f → hold 30 f | motion-21 |
| **Death** | the dead colour grows from the edges to the centre in about 45 f, lids stop half closed, irises go grey, mouth stays open | motion-30 |
| **Title words** | each word: blur 12 px → 0 and opacity 0 → 1 in 12 f. Small first line: next word after 6 f. Big line: next word after 12 f | motion-09 |
| **Title letters (DIE)** | letters swing in from below right with rotation and fade, 2–3 f stagger, while the icon rocks into place | motion-32 |
| **Scrambled title (NEP)** | random letters change every 2–3 f and lock from the left | motion-24 |
| **Idle life** | breathing ±0.01 D over 90 f, blink every 60–120 f, belt tails and hair 4–6 f late | all |

Anticipation belongs to force: big for axe and jump, none for labels. In quiet scenes move only one body part at a time.

### Effects

- **Fire** `fire()` (motion-10): stacked circles that rise and shrink, 4 layers from red-orange outside to cream inside. Small loose circles on top. Light on the nearest side of everything.
- **Burning trail** `trail()` (NEP 11:11, motion-25): hundreds of plain circles, mint → yellow → pink with age.
- **Blue ghost flame** `portal()` (motion-11): 12–20 dark blue petals circling a ring, broken yellow arcs on the ring, red-brown glow behind.
- **Sparks:** 4-point stars, short round dashes, dots.
- **Lightning** `bolt()` (`study-331`, 334, motion-16): white tapered zigzag, mint glow, 1–2 branches. Screen turns pale for 1–2 f, then fades for 12 f. A second flash 1.2 s later.
- **Impact:** pale star triangles behind the contact point (CIV 9:10), white curved ticks around a swelling object (DIE 4:30).
- **Speed:** long diagonal dashes, plus colour gradient tails behind small falling figures.
- **Bokeh:** soft translucent circles, 30–200 px, 10–30% opacity.
- **Marbled liquid** (NEP 11:35–12:10) [RECIPE] `marble()`: noise that is bent by other noise, mapped through a repeating palette. The palette values in the kit are matched by eye.
- **Lava gas** `gas()`: 7–9 large blurred blobs moving slowly on the lava palette, no hard edges.

### Contact with objects

- While a foot is planted it must not slide: ground speed = 4 × step reach ÷ cycle time (built into `walk()`).
- A held object is drawn between the far fingers and the thumb, and it turns with the wrist.
- Heavy loads tilt the body away from the load, bend the knees and drop the head a little.
- When somebody puts an object down, the hand leaves 3–5 f after contact.

## 8. Sound

### Measured [OBS]

| | CIV | NEP | DIE |
|---|---|---|---|
| Integrated loudness | −14.7 LUFS | −16.0 LUFS | −14.9 LUFS |
| Loudness range | 2.6 LU | 3.4 LU | 2.6 LU |
| Peak | −2.1 dBFS | −2.5 dBFS | −1.8 dBFS |
| Level during words (median, 16 kHz mono) | −17.7 dB | −18.9 dB | −17.5 dB |
| Level in pauses over 0.6 s (music + effects) | −26.7 dB | −24.1 dB | −26.9 dB |
| Near silence (below −45 dB, 0.4 s or more) in the story | none | 3:02 (0.56 s) and 6:10 (1.0 s, chapter change) | 2:30 (1.75 s in three parts), before the ad |

Longest breaks in the narration: NEP 1:11 (4.7 s of only wind), NEP 3:58 (4.3 s, thunder), NEP 12:33 (4.0 s, leaving), DIE 12:11 (2.2 s, "completely dead").

### Rules [RECIPE, based on the numbers above]

- **Voice:** one calm narrator, near the microphone, 136–152 wpm. The text is dry and friendly, so the reading must not act or shout. (Tone and accent were not judged by ear: [UNMEASURED].) Do not clone the voice of the original narrator.
- **Music:** one bed that changes with each colour world. Keep it 8–9 dB below the voice. Raise it by only about 1.5 dB in long pauses, so pauses still measure at least 7 dB under the words.
- **Master:** −15 LUFS integrated, true peak at or below −1.5 dBTP.
- **Effects:** only if a visible thing causes them: hit, spark, fire, wind, water, label pop (very soft, not for every label). **No whoosh on every cut or whip:** only at chapter changes. Pops only for chapter cards, numbers and key names. Time footsteps from the stride length and ground speed, not from their own beat. At most about one clear effect per beat, plus one ambience loop.
- **Perspective:** effects get filtered by the place. In thin gas almost none; inside a helmet low and close; in a cell soft and wet.
- **Silence:** 0.5–1.5 s of nothing before the biggest event, at a chapter change and at the last picture. Plan it in the script as a line of its own.
- **Order of work:** record the voice first, measure word times, then set picture beats on key words. A label pops on the word it shows, 0–3 frames early.

I could measure levels and pauses. Voice tone, instruments, music structure and exact effect counts are [UNMEASURED].

## 9. Templates (tested code)

Save the four blocks as `kit.js`, `scenes.js`, `render.js` and `audio.py` in one folder, then:

```bash
npm i playwright @fontsource/montserrat @fontsource/figtree @fontsource/share-tech-mono @fontsource/federo @fontsource/limelight @fontsource/saira-condensed && npx playwright install chromium
node render.js silent.mp4                                   # 1920x1080, 30 fps, H.264, no sound
pip install numpy faster-whisper
python audio.py words voice.wav > words.json                # word times: place your beats on them
python audio.py voice.wav silent.mp4 cues.json final.mp4    # voice + bed + effects, -15 LUFS
```

What the kit gives you:

| Group | Calls |
|---|---|
| Time and colour | `EASE.whip/travel/soft/out/fall`, `pop`, `keys`, `seg`, `mix`, `mixPal`, `rnd` |
| Stage and depth | `bg`, `cam(camera, parallax, svg)`, `rim`, `glow`, `wipe` |
| Places | `boulder`, `block`, `cloud`, `bush`, `pills`, `puffs`, `planet`, `shells`, `ISO` + `isoBox`, `mapFrame` + `land` |
| Crowd and props | `mini`, `sheep`, `tree`, `pot`, `plant` |
| People | `person`, `walk`, `head`, `hand`; palettes `SK`, `SOUL`, `DEAD`; `astro`, `robot`, `skull`, `bone` |
| Biology | `cell`, `tissue`, `neuron` |
| Interface | `label`, `banner`, `lens`, `bubble`, `leader`, `hud`, `card`, `dots`, `big` |
| Effects | `fire`, `bolt`, `streaks`, `trail`, `portal`, `grainGlow`, `marble`, `gas` |

**Where x,y points to:**

| Anchor | Pieces |
|---|---|
| Ground, between the feet | `person`, `mini`, `sheep`, `tree`, `pot`, `plant`, `fire` |
| Lower left corner on the ground | `boulder`, `block` |
| Centre | `banner`, `lens`, `portal`, `planet`, `shells`, `cell`, `neuron`, `robot`, `skull`, `bone`; `astro` = centre of the face |
| Tip of the pointer | `label` (box moves away from the tip), `bubble` = end of the tail near the mouth |
| Chin | `head` |

`person` settings: `hair` = `bob`, `crop`, `bun`, `braid`; `beard:1`; `view` = `front`, `tq`, `profile`, `rear`; `emo` = `calm`, `worry`, `anger`, `joy`, `fear`; `flip:-1` faces left; hands `hl`, `hr` and feet `fl`, `fr` are in D from the ground point; `rl:[colour,dx,dy]` = rim light, where a **positive dx always means light from the right side of the screen**, also when the figure is flipped. For a moving walker use `x = x0 + walk(t).v * D * t` with that figure's *own* D.

Design your own cast. `astro` and `robot` show how much detail a close-up needs. Change shapes, colours and faces for a new video.

### 9.1 `kit.js`

```js
// ---------- core: deterministic, 1920x1080, 30 fps ----------
const W=1920,H=1080,FPS=30,TAU=Math.PI*2;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lp=(a,b,t)=>a+(b-a)*t,seg=(t,a,b)=>cl((t-a)/(b-a));
const rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};          // seeded, never Math.random()
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>{const A=hex(a),B=hex(b);return '#'+A.map((v,i)=>Math.round(lp(v,B[i],cl(t))).toString(16).padStart(2,'0')).join('')};
const bez=(x1,y1,x2,y2)=>x=>{if(x<=0)return 0;if(x>=1)return 1;let a=0,b=1,u=x;for(let i=0;i<22;i++){const X=3*(1-u)**2*u*x1+3*(1-u)*u*u*x2+u**3;X<x?a=u:b=u;u=(a+b)/2}return 3*(1-u)**2*u*y1+3*(1-u)*u*u*y2+u**3};
const EASE={whip:bez(.75,.07,.32,.89),travel:bez(.69,.10,.24,.89),soft:bez(.45,0,.55,1),out:bez(.16,1,.3,1),fall:bez(.6,0,.9,.4)};
const keys=(t,k)=>{for(let i=1;i<k.length;i++)if(t<k[i][0])return lp(k[i-1][1],k[i][1],EASE.soft(seg(t,k[i-1][0],k[i][0])));return k.at(-1)[1]};
const pop=t=>t<=0?0:keys(t,[[0,0],[.10,.45],[.23,1.17],[.45,1]]);                          // measured label pop
const G=(tf,s,x='')=>`<g transform="${tf}" ${x}>${s}</g>`;
let _id=0;const uid=()=>'k'+(_id++);                                                        // reset _id=0 at every frame
const lin=(stops,v=[0,0,0,1])=>{const id=uid();return[`url(#${id})`,`<linearGradient id="${id}" x1="${v[0]}" y1="${v[1]}" x2="${v[2]}" y2="${v[3]}">${stops.map(([o,c,a=1])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`]};
const rad=(stops)=>{const id=uid();return[`url(#${id})`,`<radialGradient id="${id}">${stops.map(([o,c,a=1])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`]};
const bg=stops=>{const[u,d]=lin(stops);return d+`<rect x="-200" y="-200" width="2320" height="1480" fill="${u}"/>`};
const DEFS=`<filter id="b6"><feGaussianBlur stdDeviation="6"/></filter><filter id="b24" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="24"/></filter>`;
// rim light = offset copy of the whole silhouette UNDER the art (never a stroke)
const rim=(s,c,dx,dy)=>{const id=uid();return`<filter id="${id}" x="-10%" y="-10%" width="120%" height="120%"><feOffset in="SourceAlpha" dx="${dx}" dy="${dy}" result="o"/><feFlood flood-color="${c}"/><feComposite in2="o" operator="in" result="r"/><feMerge><feMergeNode in="r"/><feMergeNode in="SourceGraphic"/></feMerge></filter><g filter="url(#${id})">${s}</g>`};
// ---------- camera: world group per depth plane ----------
const cam=(c,p,s)=>G(`translate(${W/2} ${H/2}) rotate(${(c.r||0)}) scale(${1+((c.z||1)-1)*p}) translate(${-W/2-(c.x||0)*p} ${-H/2-(c.y||0)*p})`,s);
// ---------- environment ----------
const pills=(n,x,y,w,h,c,seed=1)=>{let s='';for(let i=0;i<n;i++){const L=12+rnd(seed+i*3)*46;s+=`<rect x="${x+rnd(seed+i*3+1)*w}" y="${y+rnd(seed+i*3+2)*h}" width="${L}" height="12" rx="6" fill="${c}"/>`}return s};
const pill=(x,y,w,h,c,r=0)=>`<rect transform="translate(${x} ${y}) rotate(${r})" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${Math.min(w,h)/2}" fill="${c}"/>`;
const boulder=(x,y,w,h,c)=>{const id=uid();const p=`M${x} ${y}V${y-h*.45}Q${x} ${y-h} ${x+w*.42} ${y-h}Q${x+w*.72} ${y-h} ${x+w*.86} ${y-h*.5}L${x+w} ${y}Z`;   // c=[dark,mid,light,spark]
 return`<clipPath id="${id}"><path d="${p}"/></clipPath><path d="${p}" fill="${c[1]}"/><g clip-path="url(#${id})"><rect x="${x}" y="${y-h}" width="${w*.17}" height="${h}" fill="${c[0]}"/><rect x="${x+w*.1}" y="${y-h*.55}" width="${w*.22}" height="${h*.05}" rx="9" fill="${c[0]}"/><rect x="${x+w*.42}" y="${y-h}" width="${w*.7}" height="${h*.28}" rx="${h*.14}" fill="${c[2]}"/><rect x="${x+w*.5}" y="${y-h*.96}" width="${w*.6}" height="${h*.17}" rx="${h*.085}" fill="${c[3]}"/><rect x="${x+w*.7}" y="${y-h*.42}" width="${w*.5}" height="${h*.1}" rx="${h*.05}" fill="${c[2]}"/></g>`};
const block=(x,y,w,h,c,sd=1)=>{const id=uid(),q=Math.min(36,h*.2),p=`M${x+w*.05+q} ${y}Q${x+w*.05} ${y} ${x+w*.05} ${y-q}L${x+w*.02} ${y-h+q}Q${x+w*.02} ${y-h} ${x+w*.02+q} ${y-h}H${x+w*.97-q}Q${x+w} ${y-h} ${x+w} ${y-h+q}L${x+w*.96} ${y-q}Q${x+w*.95} ${y} ${x+w*.95-q} ${y}Z`;let k='';for(let i=0;i<9;i++)k+=`<rect x="${x+w*(.2+rnd(sd+i*3)*.68)}" y="${y-h*(.12+rnd(sd+i*7)*.74)}" width="${8+rnd(sd+i)*15}" height="9" rx="4.5" fill="${c[3]}"/>`;   // c=[dark,mid,lit,fleck]
 return`<path d="${p}" transform="translate(-16 9)" fill="${c[0]}"/><clipPath id="${id}"><path d="${p}"/></clipPath><path d="${p}" fill="${c[1]}"/><g clip-path="url(#${id})"><path d="M${x+w*.4} ${y}L${x+w*.55} ${y-h*.35}L${x+w*.8} ${y-h*.45}L${x+w*.86} ${y}Z" fill="${c[0]}" opacity=".5"/><path d="M${x+w*.3} ${y-h}H${x+w}V${y-h*.62}L${x+w*.8} ${y-h*.7}L${x+w*.62} ${y-h*.86}Z" fill="${c[2]}"/>${k}</g>`};
const cloud=(x,y,s,c)=>G(`translate(${x} ${y}) scale(${s})`,`<g fill="${c}"><rect x="0" y="40" width="420" height="56" rx="28"/><circle cx="130" cy="40" r="62"/><circle cx="220" cy="20" r="84"/><circle cx="310" cy="50" r="50"/></g>`);
const bush=(x,y,s,c,d)=>G(`translate(${x} ${y}) scale(${s})`,[-64,-32,0,32,64].map((a,i)=>`<path transform="rotate(${a})" d="M-24 0Q-34 -70 0 -110Q34 -70 24 0Z" fill="${i%2?d:c}"/>`).join(''));
const fire=(x,y,s,t)=>{let o='';const layer=(n,c,r0,rise,wd,sd)=>{for(let i=0;i<n;i++){const p=(t*(.9+rnd(sd+i)*.5)+rnd(sd+i*7))%1;const r=r0*(1-p)*(.6+rnd(sd+i*5)*.6);o+=`<circle cx="${(rnd(sd+i*3)-.5)*wd*(1-p*.7)+Math.sin((t+i)*5)*8*p}" cy="${-p*rise}" r="${Math.max(0,r)}" fill="${c}"/>`}};
 layer(12,'#E33D12',62,300,130,1);layer(12,'#FE8A16',52,220,100,40);layer(10,'#FFC93A',42,150,76,80);layer(7,'#FFF6C4',32,80,46,120);
 const[u,d]=rad([[0,'#FE8A16',.55],[1,'#FE8A16',0]]);return G(`translate(${x} ${y}) scale(${s})`,d+`<circle cy="-90" r="420" fill="${u}"/><rect x="-120" y="-10" width="240" height="36" rx="18" fill="#3A1030"/>${o}`)};
// ---------- UI ----------
const tw=(s,z,k=.6)=>[...s].reduce((a,c)=>a+(/[ilI.,'|!]/.test(c)?.3:/[mwMW%]/.test(c)?.92:/[A-Z]/.test(c)?.72:k),0)*z;
const label=(x,y,txt,{fill='#4050FF',ptr='down',z=44,s=1,rx=0,fam='Figtree',ink='#FDFDFD'}={})=>{const L=txt.split('\n'),w=Math.max(...L.map(l=>tw(l,z)))+z*1.6,h=z*(L.length*1.12+.9),o=26;
 const P={down:[`M-22 -1L0 ${o}L22 -1Z`,-w/2,-h,0,-o],up:[`M-22 1L0 ${-o}L22 1Z`,-w/2,0,0,o],left:[`M1 -22L${-o} 0L1 22Z`,0,-h/2,o,0],right:[`M-1 -22L${o} 0L-1 22Z`,-w,-h/2,-o,0],none:['',-w/2,-h/2,0,0]}[ptr];
 return G(`translate(${x} ${y}) scale(${s}) translate(${P[3]} ${P[4]})`,`<path d="${P[0]}" fill="${fill}"/><rect x="${P[1]}" y="${P[2]}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`+L.map((l,i)=>`<text x="${P[1]+w/2}" y="${P[2]+z*(1.12*i+1.24)}" font-family="${fam}" font-weight="600" font-size="${z}" fill="${ink}" text-anchor="middle">${l}</text>`).join(''))};   // anchor = pointer tip
const banner=(x,y,txt,{fill='#CE3738',z=50,s=1,open=1}={})=>{const w=(tw(txt,z,.62)+z*2.6)*open,h=z*1.72,n=Math.min(h*.5,w/2);if(open<.02)return'';const p=`M${-w/2} 0L${-w/2+n} ${-h/2}H${w/2-n}L${w/2} 0L${w/2-n} ${h/2}H${-w/2+n}Z`;
 return G(`translate(${x} ${y}) scale(${s})`,`<path transform="translate(8 10)" d="${p}" fill="#0B0B1E" opacity=".45"/><path d="${p}" fill="${fill}"/><text y="${z*.35}" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="${z}" fill="#FDFDFD" opacity="${seg(open,.75,1)}">${txt}</text>`)};
const lens=(x,y,r,inner,{ring='#FDFDFD',w=10,s=1}={})=>{const id=uid();return G(`translate(${x} ${y}) scale(${s})`,`<clipPath id="${id}"><circle r="${r}"/></clipPath><g clip-path="url(#${id})">${inner}</g><circle r="${r}" fill="none" stroke="${ring}" stroke-width="${w}"/>`)};
const mapFrame=(inner,{sea='#00B1B1',shade='#009595',stripe='#EE874B',gold='#FFCE61',cream='#FCF3DC'}={})=>{const id=uid();return`<rect width="1920" height="1080" fill="${cream}"/><rect x="22" y="18" width="1876" height="1044" rx="14" fill="${gold}"/><rect x="44" y="40" width="1832" height="996" rx="8" fill="${cream}"/><rect x="55" y="52" width="1810" height="972" fill="none" stroke="${stripe}" stroke-width="22" stroke-dasharray="64 44"/><clipPath id="${id}"><rect x="66" y="64" width="1788" height="948"/></clipPath><g clip-path="url(#${id})"><rect width="1920" height="1080" fill="${sea}"/>${[...Array(15)].map((_,i)=>`<path d="M${120+i*126} 0V1080" stroke="#16BBBF" stroke-width="3"/>`).join('')}${[...Array(9)].map((_,i)=>`<path d="M0 ${90+i*126}H1920" stroke="#16BBBF" stroke-width="3"/>`).join('')}${inner}<path d="M66 64H1854V106H108V1012H66Z" fill="${shade}" opacity=".8"/></g>`};
const soft=(P,r=18)=>{let d='';P.forEach((p,i)=>{const a=P[(i+P.length-1)%P.length],b=P[(i+1)%P.length],k=(q)=>{const L=Math.hypot(q[0]-p[0],q[1]-p[1]),m=Math.min(r,L*.45)/L;return[lp(p[0],q[0],m),lp(p[1],q[1],m)]};d+=`${i?'L':'M'}${k(a)}Q${p} ${k(b)}`});return d+'Z'};   // rounded polygon from [[x,y],...]
const inside=(x,y,P)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>y)!=(P[j][1]>y)&&x<(P[j][0]-P[i][0])*(y-P[i][1])/(P[j][1]-P[i][1])+P[i][0])c=!c;return c};
const land=(P,{halo='#0A8FB5',coast='#006FB3',fill='#43A347',edge='#A6D94B',zones=['#F9B21C','#EE7A1F','#7DC242'],hill='#2F7F3C',river='#1C6FC0',seed=1,n=60}={})=>{const id=uid(),d=soft(P),X=P.map(p=>p[0]),Y=P.map(p=>p[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y);let z='',h='';   // P = [[x,y],...] outline from real geodata
 for(let i=0;i<9;i++){const x=lp(x0,x1,rnd(seed+i)),y=lp(y0,y1,rnd(seed+i*3+1));z+=[0,1,2].map(k=>`<rect x="${x+k*rnd(seed+i+k)*70-40}" y="${y+k*34}" width="${150+rnd(seed+i+k*5)*170}" height="42" rx="21" fill="${zones[i%zones.length]}"/>`).join('')}
 for(let i=0;i<n;i++){const x=lp(x0,x1,rnd(seed+i*5)),y=lp(y0,y1,(i+rnd(seed+i))/n),w=30+rnd(seed+i*2)*44;if(inside(x,y,P)&&inside(x+w,y,P))h+=`<path d="M${x} ${y}Q${x+w*.2} ${y-w*.62} ${x+w*.5} ${y-w*.6}Q${x+w*.85} ${y-w*.5} ${x+w} ${y}Z" fill="${hill}"/><path d="M${x+w*.45} ${y-w*.6}Q${x+w*.85} ${y-w*.5} ${x+w} ${y}H${x+w*.6}Z" fill="#000" opacity=".16"/>`}
 let rv='';for(let i=0;i<4;i++){const a=P[Math.floor(rnd(seed+i*9)*P.length)],c=[lp(x0,x1,.35+rnd(seed+i)*.3),lp(y0,y1,.35+rnd(seed+i*4)*.3)];rv+=`<path d="M${a}Q${lp(a[0],c[0],.5)+50} ${lp(a[1],c[1],.5)-40} ${c}" stroke="${river}" stroke-width="8" fill="none" stroke-linecap="round"/>`}
 return`<g stroke-linejoin="round"><path d="${d}" fill="none" stroke="${halo}" stroke-width="76" opacity=".55"/><path d="${d}" fill="none" stroke="${coast}" stroke-width="40"/><path d="${d}" fill="${fill}" stroke="${edge}" stroke-width="16"/></g><clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${z}${rv}${h}</g>`};
// slanted match wipe: draw A, then B clipped by a moving slanted edge; optional divider line
const wipe=(A,B,p,{slant=330,line='',lw=12}={})=>{if(p<=0)return A;if(p>=1)return B;const id=uid(),x=lp(-slant,W+slant,EASE.whip(p));return A+`<clipPath id="${id}"><path d="M-400 0H${x+slant/2}L${x-slant/2} 1080H-400Z"/></clipPath><g clip-path="url(#${id})">${B}</g>`+(line?`<path d="M${x+slant/2} 0L${x-slant/2} 1080" stroke="${line}" stroke-width="${lw}"/>`:'')};
// ---------- character (unit D = hair top to chin). origin = ground contact under pelvis ----------
const SK={skin:'#D9422C',skinS:'#C32626',hair:'#2E0C4B',hairL:'#4E177B',eye:'#2E0C4B',brow:'#4E177B',lip:'#C32626',cloth:'#005177',clothL:'#006A8C',belt:'#2E0C4B'};
const ik=(a,b,l1,l2,bend)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(Math.hypot(dx,dy),(l1+l2)*.999),q=Math.atan2(dy,dx),k=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d||1),-1,1));return[a[0]+Math.cos(q+k*bend)*l1,a[1]+Math.sin(q+k*bend)*l1]};
const tube=(a,m,b,w,c)=>`<path d="M${a}L${lp(a[0],m[0],.62)} ${lp(a[1],m[1],.62)}Q${m} ${lp(m[0],b[0],.38)} ${lp(m[1],b[1],.38)}L${b}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const hand=(p,ang,D,c,kind='mitt')=>G(`translate(${p}) rotate(${ang})`,kind=='open'?[-24,-8,8,24].map((a,i)=>`<rect transform="rotate(${a})" x="${.05*D}" y="${-.045*D}" width="${(.26-.02*Math.abs(i-1.5))*D}" height="${.09*D}" rx="${.045*D}" fill="${c}"/>`).join('')+`<ellipse cx="${.07*D}" rx="${.15*D}" ry="${.13*D}" fill="${c}"/><rect transform="rotate(-72)" x="0" y="${-.045*D}" width="${.22*D}" height="${.09*D}" rx="${.045*D}" fill="${c}"/>`
 :`<path d="M${-.05*D} ${-.12*D}H${.12*D}Q${.31*D} ${-.02*D} ${.29*D} ${.05*D}Q${.26*D} ${.11*D} ${.1*D} ${.13*D}H${-.05*D}Z" fill="${c}"/><rect transform="rotate(-28)" x="${.03*D}" y="${-.17*D}" width="${.2*D}" height="${.1*D}" rx="${.05*D}" fill="${c}"/>`);
const EMO={calm:{b:[-4,4],by:0,m:0},worry:{b:[-26,22],by:-.005,m:-1,sag:.05},anger:{b:[18,-18],by:.025,m:-.6},joy:{b:[-8,8],by:-.02,m:1},fear:{b:[-26,26],by:-.05,m:-1,open:1,sag:.05}};
function head(D,{view='tq',emo='calm',look=[0,0],blink=0,c=SK,hair='bob',talk=0,beard=0}={}){const e=EMO[emo],id=uid(),f=view=='front'?0:.028,R=n=>n*D;           // origin = chin
 const face=`<path d="M${R(-.29)} ${R(-.40)}C${R(-.29)} ${R(-.64)} ${R(-.17)} ${R(-.70)} 0 ${R(-.70)}C${R(.17)} ${R(-.70)} ${R(.29)} ${R(-.64)} ${R(.29)} ${R(-.40)}V${R(-.29)}C${R(.29)} ${R(-.12)} ${R(.17)} 0 0 0C${R(-.17)} 0 ${R(-.29)} ${R(-.12)} ${R(-.29)} ${R(-.29)}Z"`;
 const lock=hair=='bob'?`<path d="M${R(-.12)} ${R(-.8)}L${R(.02)} ${R(-.98)}L${R(.3)} ${R(-.85)}L${R(.4)} ${R(-.4)}H0Z" fill="${c.hairL}"/><circle cx="${R(.015)}" cy="${R(-.82)}" r="${R(.178)}" fill="${c.hairL}"/><circle cx="${R(.245)}" cy="${R(-.765)}" r="${R(.165)}" fill="${c.hairL}"/><circle cx="${R(.3)}" cy="${R(-.5)}" r="${R(.135)}" fill="${c.hairL}"/>`:`<path d="M${R(-.28)} ${R(-.6)}C${R(-.28)} ${R(-.76)} ${R(-.16)} ${R(-.86)} ${R(-.04)} ${R(-.86)}C${R(.1)} ${R(-.86)} ${R(.19)} ${R(-.78)} ${R(.2)} ${R(-.64)}Q${R(-.02)} ${R(-.59)} ${R(-.28)} ${R(-.57)}Z" fill="${c.hairL}"/>`;
 const back=hair=='bob'?`<path d="M${R(-.42)} ${R(-.5)}Q${R(-.4)} ${R(-.92)} ${R(.02)} ${R(-.92)}Q${R(.38)} ${R(-.9)} ${R(.36)} ${R(-.45)}L${R(.39)} ${R(-.2)}Q${R(.38)} ${R(.03)} ${R(.12)} ${R(.03)}L${R(-.12)} ${R(.05)}Q${R(-.36)} ${R(.1)} ${R(-.37)} ${R(-.16)}Z"`:`<path d="M${R(-.42)} ${R(-.5)}C${R(-.43)} ${R(-.82)} ${R(-.24)} ${R(-.96)} 0 ${R(-.96)}C${R(.24)} ${R(-.96)} ${R(.43)} ${R(-.82)} ${R(.42)} ${R(-.5)}L${R(.38)} ${R(-.24)}Q${R(.34)} ${R(-.04)} ${R(.12)} ${R(-.04)}H${R(-.12)}Q${R(-.34)} ${R(-.04)} ${R(-.38)} ${R(-.24)}Z"`;
 const ext=(hair=='bun'?`<circle cx="${R(-.06)}" cy="${R(-1.0)}" r="${R(.135)}" fill="${c.hair}"/><rect x="${R(-.17)}" y="${R(-.94)}" width="${R(.22)}" height="${R(.06)}" rx="${R(.03)}" fill="#FE8A2B"/>`:'')+(hair=='braid'?`<path d="M${R(-.3)} ${R(-.2)}Q${R(-.5)} ${R(.1)} ${R(-.36)} ${R(.42)}" stroke="${c.hair}" stroke-width="${R(.17)}" fill="none" stroke-linecap="round"/><circle cx="${R(-.36)}" cy="${R(.5)}" r="${R(.07)}" fill="${c.hairL}"/>`:'');
 const chin=beard?`<path d="M${R(-.27)} ${R(-.3)}Q${R(-.2)} ${R(-.2)} ${R(-.1)} ${R(-.225)}H${R(.12)}Q${R(.2)} ${R(-.2)} ${R(.27)} ${R(-.3)}L${R(.24)} ${R(.05)}Q${R(.2)} ${R(.2)} 0 ${R(.2)}Q${R(-.2)} ${R(.2)} ${R(-.24)} ${R(.05)}Z" fill="${c.hair}"/><rect x="${R(-.13+f)}" y="${R(-.21)}" width="${R(.26)}" height="${R(.24)}" rx="${R(.08)}" fill="${c.hairL}"/>`:'';
 if(view=='rear')return`${ext}${back} fill="${c.hair}"/>${hair=='bob'?lock:''}`;
 if(view=='profile')return`<path d="M${R(-.1)} ${R(-.6)}H${R(.22)}L${R(.24)} ${R(-.36)}Q${R(.33)} ${R(-.3)} ${R(.25)} ${R(-.25)}L${R(.24)} ${R(-.1)}Q${R(.2)} 0 0 0Q${R(-.15)} 0 ${R(-.15)} ${R(-.3)}Z" fill="${c.skin}"/><path d="M${R(.25)} ${R(-.6)}Q${R(.2)} ${R(-.96)} ${R(-.12)} ${R(-.96)}Q${R(-.52)} ${R(-.92)} ${R(-.46)} ${R(-.36)}Q${R(-.42)} 0 ${R(-.14)} ${R(.02)}L${R(-.12)} ${R(-.36)}Q${R(-.02)} ${R(-.6)} ${R(.25)} ${R(-.6)}Z" fill="${c.hair}"/><circle cx="${R(-.11)}" cy="${R(-.29)}" r="${R(.085)}" fill="${c.skinS}"/><circle cx="${R(.14+look[0]*.02)}" cy="${R(-.36)}" r="${R(.05)}" fill="${c.eye}"/><rect x="${R(.08)}" y="${R(-.5)}" width="${R(.14)}" height="${R(.055)}" rx="${R(.027)}" fill="${c.brow}"/><rect x="${R(.13)}" y="${R(-.15)}" width="${R(.1)}" height="${R(.04)}" rx="${R(.02)}" fill="${c.lip}"/>${beard?`<path d="M${R(-.02)} ${R(-.3)}L${R(.08)} ${R(-.2)}H${R(.25)}L${R(.23)} ${R(.08)}Q${R(.18)} ${R(.18)} ${R(.05)} ${R(.16)}L${R(-.06)} ${R(-.02)}Z" fill="${c.hairL}"/>`:''}`;
 const ex=f+look[0]*.02,ey=-.335+look[1]*.015,eye=(x,k)=>`<ellipse cx="${R(x)}" cy="${R(ey)}" rx="${R(.054)}" ry="${R(.054*(1-blink*.92))}" fill="${c.eye}"/><g transform="translate(${R(x)} ${R(ey-.105+e.by)}) rotate(${e.b[k]})"><path d="M${R(-.055)} 0Q0 ${R(-(e.sag||0))} ${R(.055)} 0" fill="none" stroke="${c.brow}" stroke-width="${R(.06)}" stroke-linecap="round"/></g>`;
 const my=R(-.155),mw=R(.055),mouth=e.open||talk>.1?`<ellipse cx="${R(f)}" cy="${my}" rx="${mw}" ry="${R(.02+.045*(e.open?1:talk))}" fill="${c.hair}"/>`:`<path d="M${R(f)-mw} ${my-e.m*R(.012)}Q${R(f)} ${my+e.m*R(.03)} ${R(f)+mw} ${my-e.m*R(.012)}" fill="none" stroke="${c.lip}" stroke-width="${R(.044)}" stroke-linecap="round"/>`;
 return`${ext}${back} fill="${c.hair}"/>${hair=='bob'?lock:''}<circle cx="${R(-.31)}" cy="${R(-.26)}" r="${R(.098)}" fill="${c.skin}"/><circle cx="${R(.30-f)}" cy="${R(-.28)}" r="${R(.092)}" fill="${c.skin}"/><clipPath id="${id}">${face}/></clipPath>${face} fill="${c.skinS}"/><g clip-path="url(#${id})"><ellipse cx="0" cy="${R(-.27)}" rx="${R(.33)}" ry="${R(.32)}" fill="${c.skin}"/></g>${eye(-.125+ex,0)}${eye(.125+ex,1)}${chin}${mouth}${hair=='bob'?'':lock}${hair=='bob'?`<path d="M${R(-.41)} ${R(-.42)}Q${R(-.4)} ${R(-.9)} ${R(-.16)} ${R(-.9)}Q${R(-.1)} ${R(-.7)} ${R(-.14)} ${R(-.6)}Q${R(-.18)} ${R(-.49)} ${R(-.3)} ${R(-.5)}Z" fill="${c.hair}"/>`:''}`}
// pose: hands/feet in D relative to origin; y up negative
function person({x,y,D=140,flip=1,view='tq',emo,look,blink,hair,beard=0,c=SK,lean=0,tilt=0,bob=0,hl=[-.42,-1.7],hr=[.55,-1.75],hk=['mitt','mitt'],fl=[-.17,0],fr=[.17,0],talk,shadow=1,front='',pack='',rl=null}){const R=n=>n*D,P=p=>[R(p[0]),R(p[1])],hip=-1.72+bob;
 const Lh=P([-.17,hip+.05]),Rh=P([.17,hip+.05]),Lf=P([fl[0],fl[1]-.07]),Rf=P([fr[0],fr[1]-.07]),leg=(a,b,c1)=>{const k=ik(a,b,R(.81),R(.80),-1);return tube(a,k,b,R(.36),c1)+`<path d="M${b[0]-R(.17)} ${b[1]-R(.05)}V${b[1]+R(.07)}H${b[0]+R(.4)}Q${b[0]+R(.45)} ${b[1]-R(.03)} ${b[0]+R(.33)} ${b[1]-R(.07)}L${b[0]+R(.14)} ${b[1]-R(.14)}Z" fill="${c1}"/>`};
 const sw=view=='profile'?.12:.42,sl=P([-sw,-3.28+bob]),sr=P([sw,-3.28+bob]),arm=(s,h,o,c1,k)=>{const q=P(h),e=[1,-1].map(k=>ik(s,q,R(.88),R(.8),k)).sort((a,b)=>b[1]-a[1]+(b[0]-a[0])*o*.6)[0];return tube(s,e,q,R(.34),c1)+hand(q,Math.atan2(q[1]-e[1],q[0]-e[0])*180/Math.PI,D,c1,k)};
 const id=uid(),tor=`<path d="M${R(-.42)} ${R(-3.46)}Q0 ${R(-3.6)} ${R(.42)} ${R(-3.46)}Q${R(.6)} ${R(-3.3)} ${R(.5)} ${R(-2.5)}L${R(.66)} ${R(-1.45)}Q0 ${R(-1.34)} ${R(-.66)} ${R(-1.45)}L${R(-.5)} ${R(-2.5)}Q${R(-.6)} ${R(-3.3)} ${R(-.42)} ${R(-3.46)}Z"`;
 let spots='';for(let i=0;i<24;i++)spots+=`<rect transform="translate(${R(-.62+(i%4)*.4+(i>>2)%2*.2+rnd(i*7.3)*.08)} ${R(-3.4+(i>>2)*.36)}) rotate(-45)" x="${R(-.12)}" y="${R(-.05)}" width="${R(.24)}" height="${R(.1)}" rx="${R(.05)}" fill="${c.clothL}"/>`;
 const body=`${pack}${arm(sr,hr,1,c.skinS,hk[1])}${leg(Rh,Rf,c.skinS)}${leg(Lh,Lf,c.skin)}<g transform="translate(0 ${R(bob)})"><g transform="scale(${view=='profile'?.74:1} 1)"><clipPath id="${id}">${tor}/></clipPath>${tor} fill="${c.cloth}"/><g clip-path="url(#${id})">${spots}<rect x="${R(-.7)}" y="${R(-2.36)}" width="${R(1.4)}" height="${R(.17)}" fill="${c.belt}"/></g>${view=='rear'?'':`<path d="M${R(.06)} ${R(-2.22)}V${R(-1.86)}M${R(.2)} ${R(-2.22)}L${R(.26)} ${R(-1.92)}" stroke="${c.belt}" stroke-width="${R(.12)}" stroke-linecap="round"/>`}</g><path d="M${R(-.135)} ${R(-3.8)}H${R(.135)}V${R(-3.42)}A${R(.135)} ${R(.135)} 0 0 1 ${R(-.135)} ${R(-3.42)}Z" fill="${c.skinS}"/><g transform="translate(0 ${R(-3.62)}) rotate(${lean*.6+tilt})">${head(D,{view,emo,look,blink,c,hair,talk,beard})}</g></g>${front}${arm(sl,hl,-1,c.skin,hk[0])}`;
 return G(`translate(${x} ${y}) scale(${flip} 1)`,(shadow?`<ellipse cx="${R(.05)}" rx="${R(1.05)}" ry="${R(.17)}" fill="#1A0418" opacity=".38"/>`:'')+(rl?rim(G(`rotate(${lean})`,body),rl[0],rl[1]*flip,rl[2])/* rl[1] is in SCREEN px: + = light from the right */:G(`rotate(${lean})`,body)))}
// 0.92 s walk cycle: contact 0/.5, passing .25/.75, planted foot slides back linearly so it is locked to a moving ground
const walk=(t,T=.92,st=.58)=>{const f=p=>{p=(p%1+1)%1;return p<.5?[lp(st,-st,p*2),0]:[lp(-st,st,EASE.soft((p-.5)*2)),-.3*Math.sin((p-.5)*TAU)]},p=t/T;return{fl:f(p),fr:f(p+.5),bob:-.05*Math.abs(Math.sin(p*TAU)),lean:2.5,hl:[-.35-.34*Math.sin(p*TAU+1.2),-1.78],hr:[.3+.34*Math.sin(p*TAU+1.2),-1.78],v:4*st/T}};   // v = ground speed in D/s
// ---------- isometric (measured: edges at 26.2-26.8 deg = 2:1 projection, use ISO(26.565,u)). iso(x,y,z) in tile units ----------
const ISO=(ang,u)=>{const c=Math.cos(ang*Math.PI/180)*u,s=Math.sin(ang*Math.PI/180)*u;return(x,y,z=0)=>[(x-y)*c,(x+y)*s-z*u]};
const isoBox=(P,x,y,z,w,d,h,c,extra='')=>{const p=(...a)=>P(...a).join(' '),q=(k,f)=>`<path d="M${k.join('L')}Z" fill="${f}" stroke="${f}" stroke-width="5" stroke-linejoin="round"/>`;   // c=[top,left,right,window]
 let win='';for(let i=0;i<4;i++){const a=P(x+w*(.14+i*.22),y+d,z+h*.72),b=P(x+w,y+d*(.86-i*.22),z+h*.72);win+=`<ellipse cx="${a[0]}" cy="${a[1]}" rx="6" ry="10" fill="${c[3]}"/><ellipse cx="${b[0]}" cy="${b[1]}" rx="6" ry="10" fill="${c[3]}"/>`}
 return q([p(x,y+d,z),p(x+w,y+d,z),p(x+w,y+d,z+h),p(x,y+d,z+h)],c[1])+q([p(x+w,y,z),p(x+w,y+d,z),p(x+w,y+d,z+h),p(x+w,y,z+h)],c[2])+q([p(x,y,z+h),p(x+w,y,z+h),p(x+w,y+d,z+h),p(x,y+d,z+h)],c[0])+win+extra};   // draw boxes back to front: sort by x+y
// ---------- biology: nested inset strokes give the "gel" look, no outline ----------
const cellPts=(r,k,n,t,seed)=>[...Array(n)].map((_,i)=>{const a=i/n*TAU+.52,q=r*k*(1+.05*Math.sin(t*2+i*2.1)+.1*(rnd(seed+i)-.5));return[Math.cos(a)*q*1.08,Math.sin(a)*q]});
const cell=(x,y,r,{c=['#650D79','#FE8200','#FDA71C','#FBCA3B','#FED662'],n=6,emo='tired',t=0,seed=1,nuc=['#6E1259','#B11A7D','#DC6BA8']}={})=>{const pt=k=>cellPts(r,k,n,t,seed);
 const sh=(k,f,w)=>`<path d="M${pt(k).join('L')}Z" fill="${f}" stroke="${f}" stroke-width="${w}" stroke-linejoin="round"/>`,W1=r*.42;let d='';for(let i=0;i<9;i++)d+=`<circle cx="${(rnd(seed+i*3)-.5)*r*1.3}" cy="${(rnd(seed+i*5+1)-.5)*r*1.1}" r="${r*(.03+rnd(seed+i)*.05)}" fill="${c[4]}" opacity=".8"/>`;
 const V=pt(.86),h1=(a,b,k)=>[lp(a[0],b[0],k),lp(a[1],b[1],k)],hl=[h1(V[n-2],V[n-1],.35),V[n-1],h1(V[n-1],V[0],.45)].join('L');
 const a={tired:[12,-12],angry:[24,-24],worry:[-20,20]}[emo];return G(`translate(${x} ${y})`,sh(.86,c[0],W1)+sh(.76,c[1],W1)+sh(.68,c[2],W1)+sh(.59,c[3],W1)+d+`<path d="M${hl}" fill="none" stroke="${c[4]}" stroke-width="${r*.085}" stroke-linecap="round" stroke-linejoin="round"/>
 <circle cx="${r*.09}" cy="${r*.25}" r="${r*.24}" fill="${c[1]}"/><circle cx="${r*.05}" cy="${r*.22}" r="${r*.24}" fill="${nuc[0]}"/><circle cx="${r*.09}" cy="${r*.19}" r="${r*.2}" fill="${nuc[1]}"/><circle cx="${r*.12}" cy="${r*.14}" r="${r*.09}" fill="${nuc[2]}"/>
 <g fill="#2A0F2E">${[-1,1].map((s,i)=>`<rect transform="translate(${s*r*.17} ${-r*.2}) rotate(${a[i]})" x="${-r*.07}" y="${-r*.022}" width="${r*.14}" height="${r*.044}" rx="${r*.022}"/>`).join('')}</g><ellipse cy="${-r*.12}" rx="${r*.075}" ry="${r*.058}" fill="#FC6A3A"/><ellipse cy="${-r*.12}" rx="${r*.026}" ry="${r*.018}" fill="#8A0D3C"/>`)};
// tissue: C=[[x,y,r,opts],...]. The skin bands are the cells' own outlines with wider strokes, so they follow the shape
const tissue=(C,t,bands=[['#FD8192',196],['#DA3D98',136],['#650D79',80]])=>bands.map(([f,w])=>C.map(([x,y,r,o={}])=>`<path transform="translate(${x} ${y})" d="M${cellPts(r,.86,o.n||6,t,o.seed||1).join('L')}Z" fill="${f}" stroke="${f}" stroke-width="${r*.42+w}" stroke-linejoin="round"/>`).join('')).join('')+C.map(([x,y,r,o={}])=>cell(x,y,r,{t,...o})).join('');
// ---------- space ----------
const puffs=(y,c,seed,amp=60,n=26)=>{let s='';for(let i=0;i<n;i++)s+=`<circle cx="${-100+i*2120/(n-1)}" cy="${y+(rnd(seed+i)-.5)*amp+Math.sin(i*.6+seed)*amp}" r="${50+rnd(seed+i*3)*60}" fill="${c}"/>`;return s+`<rect x="-200" y="${y-amp*.4}" width="2320" height="1500" fill="${c}"/>`};
const planet=(x,y,r,t,{c=['#93FCF0','#55D8C8','#1F9FDB','#0A3A6A'],cut=null}={})=>{const id=uid();let b='';for(let i=0;i<16;i++){const yy=-r+(i+.5)*r/8;b+=`<rect x="${-r*1.6+((t*60+rnd(i)*900)%600)-300}" y="${yy}" width="${r*(1.2+rnd(i+4)*2)}" height="${r*(.05+rnd(i+9)*.07)}" rx="${r*.05}" fill="${c[1+i%2]}"/>`}
 const[u,d]=rad([[0,'#000014',0],[.7,'#000014',0],[1,'#000014',.85]]);return G(`translate(${x} ${y}) rotate(-18)`,d+`<clipPath id="${id}"><circle r="${r}"/></clipPath><circle r="${r}" fill="${c[0]}"/><g clip-path="url(#${id})">${b}<circle cx="${r*.45}" cy="${-r*.4}" r="${r*2.05}" fill="${u}"/></g>`)+(cut?G(`translate(${x} ${y})`,cut.map(([k,f],i)=>`<circle r="${r*k}" fill="${f}"/>`).join('')):'')};
const leader=(x,y,x2,y2,txt,c='#19FBEA',p=1)=>{const w=tw(txt,30,.56),e=x2+(x2>x?w+16:-w-16);return`<path d="M${x} ${y}L${x2} ${y2}H${e}" pathLength="1" fill="none" stroke="${c}" stroke-width="3" stroke-dasharray="1" stroke-dashoffset="${1-p}"/><text x="${x2>x?x2+8:x2-8}" y="${y2-12}" text-anchor="${x2>x?'start':'end'}" font-family="Share Tech Mono" font-size="30" fill="${c}">${txt.slice(0,Math.ceil(txt.length*seg(p,.5,1)))}</text>`};
const hud=(lines,c='#02B4E0',p=1)=>`<g font-family="Share Tech Mono" font-size="36" text-anchor="end" fill="${c}">${lines.map((l,i)=>`<text x="1818" y="${82+i*58}">${l.slice(0,Math.ceil(l.length*cl(p*2-i*.3)))}</text>`).join('')}</g><path d="M1735 22H1842L1892 ${lines.length*29+22}L1842 ${lines.length*58+34}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1-p}" fill="none" stroke="${c}" stroke-width="5"/>`;
// planet opened into nested half shells; p = 0 closed .. 1 fully apart. L=[[radius factor, outside colour, cut colour],...] from big to small
const shells=(x,y,r,p,L)=>G(`translate(${x} ${y})`,L.map(([k,o,f],i)=>{const q=r*k,e=q*.35*Math.max(.25,p),dx=i*r*.3*p;return`<g transform="translate(${dx} 0)"><path d="M0 ${-q}A${q} ${q} 0 0 0 0 ${q}Z" fill="${o}"/><path d="M${-q*.2} ${-q*.96}A${q} ${q} 0 0 0 ${-q*.2} ${q*.96}A${q*.9} ${q} 0 0 1 ${-q*.2} ${-q*.96}Z" fill="#000" opacity=".14"/><ellipse rx="${e}" ry="${q}" fill="${f}" stroke="${mix(f,'#FFFFFF',.35)}" stroke-width="5"/></g>`}).join(''));
// ---------- small crowd props (feet or base at x,y) ----------
const mini=(x,y,s,c='#0A6E7A',t=0,{skin='#8A3A1E',hair='#2E0C4B',arm=0}={})=>G(`translate(${x} ${y}) scale(${s})`,`<ellipse rx="22" ry="8" fill="#000" opacity=".25"/><path d="M-6 0V-26M7 0V-26" stroke="${skin}" stroke-width="9" stroke-linecap="round"/><path d="M-14 -22L-9 -62H10L15 -22Z" fill="${c}"/><path d="M10 -56Q${24+arm*6} ${-44-arm*22} ${22+arm*10} ${-32-arm*44+Math.sin(t*6)*5}" stroke="${skin}" stroke-width="8" fill="none" stroke-linecap="round"/><circle cy="-76" r="14" fill="${skin}"/><path d="M-15 -72Q-18 -94 0 -94T15 -80Q4 -84 -4 -80L-7 -62Q-15 -62 -15 -72Z" fill="${hair}"/>`);
const tree=(x,y,s,c=['#126E3A','#005352','#1C8A48'],t=0)=>G(`translate(${x} ${y}) scale(${s}) skewX(${Math.sin(t*1.2+x)*1.2})`,`<ellipse rx="70" ry="16" fill="#000" opacity=".22"/><path d="M-14 0Q-6 -60 -20 -110L0 -96L18 -120Q8 -60 16 0Z" fill="#7A2E4A"/><circle cx="-46" cy="-130" r="50" fill="${c[1]}"/><circle cx="44" cy="-136" r="56" fill="${c[0]}"/><circle cx="0" cy="-186" r="62" fill="${c[0]}"/><circle cx="24" cy="-198" r="34" fill="${c[2]}"/>${pill(-40,-142,34,10,c[0])}${pill(40,-112,40,10,c[1])}`);
const pot=(x,y,s,c=['#8A2350','#B0386A','#5A1440'],top='#F9A21B')=>G(`translate(${x} ${y}) scale(${s})`,`<ellipse cx="6" cy="2" rx="34" ry="11" fill="#000" opacity=".25"/><path d="M-28 -44Q-36 0 -18 0H18Q36 0 28 -44Z" fill="${c[0]}"/><rect x="-32" y="-28" width="64" height="9" fill="${c[1]}"/><ellipse cy="-44" rx="28" ry="10" fill="${c[2]}"/><ellipse cy="-46" rx="20" ry="8" fill="${top}"/>`);
const sheep=(x,y,s,f=1)=>G(`translate(${x} ${y}) scale(${s*f} ${s})`,`<ellipse rx="34" ry="8" fill="#000" opacity=".2"/><path d="M-16 0V-16M14 0V-16" stroke="#C9A3A8" stroke-width="7"/><g fill="#FFF7EE"><circle cx="-18" cy="-26" r="15"/><circle cx="0" cy="-32" r="17"/><circle cx="18" cy="-26" r="14"/></g><ellipse cx="34" cy="-34" rx="11" ry="9" fill="#F2B8A8"/>`);
const plant=(x,y,s,t,c=['#098751','#005135'],ear='#F9A21B')=>G(`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t*1.4+x*.01)*3})`,`<path d="M-6 0Q-2 -110 4 -200L10 0Z" fill="${c[0]}"/>${[[-1,-40],[1,-76],[-1,-116]].map(([k,h])=>`<path d="M0 ${h}Q${k*40} ${h-60} ${k*74} ${h-20}Q${k*36} ${h-30} 0 ${h+24}Z" fill="${k>0?c[0]:c[1]}"/>`).join('')}${ear?[0,1,2,3,4].map(i=>`<circle cx="${3+(i%2?7:-7)}" cy="${-196-i*12}" r="9" fill="${ear}"/>`).join(''):''}`);
// ---------- cast and signature props ----------
const glow=(s,c,sd=18)=>{const id=uid();return`<filter id="${id}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur in="SourceAlpha" stdDeviation="${sd}" result="b"/><feFlood flood-color="${c}"/><feComposite in2="b" operator="in" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter><g filter="url(#${id})">${s}</g>`};
// astronaut bust, front. Drawn in native px of NEP 3:02 around the face centre; s=1 is that close-up. fl = lightning flash 0..1
const VIS='M-387 -160C-387 -300 -200 -418 0 -418C200 -418 393 -300 393 -160C393 -60 290 180 240 270C200 360 100 400 0 400C-100 400 -190 360 -230 290C-290 180 -387 -60 -387 -160Z',FACE='M-207 -20C-207 -190 207 -190 207 -20C205 130 90 285 0 285C-90 285 -205 130 -207 -20Z';
const astro=(x,y,s,{look=[0,0],blink=0,emo='calm',fl=0}={})=>{const a=uid(),b=uid(),f=emo=='fear'?1:0,br={calm:[-8,-4,0],worry:[-20,20,-6],anger:[18,-18,14],fear:[-22,22,-34]}[emo],L=(c,k=.75)=>mix(c,'#FFFFFF',fl*k*.4);
 const eye=(ex,ey,i)=>{const id=uid(),R=52+f*8,r=(38+f*14)*(1-blink);return`<ellipse cx="${ex-3}" cy="${ey+18}" rx="${R+6}" ry="${42+f*10}" fill="#B84A78" opacity=".75"/>${blink>.8?`<path d="M${ex-R} ${ey}Q${ex} ${ey+22} ${ex+R} ${ey}" stroke="#520A66" stroke-width="9" fill="none" stroke-linecap="round"/>`:`<clipPath id="${id}"><ellipse cx="${ex}" cy="${ey}" rx="${R}" ry="${r}"/></clipPath><g clip-path="url(#${id})"><rect x="${ex-80}" y="${ey-80}" width="160" height="160" fill="#DCD9FF"/><ellipse cx="${ex+look[0]*22}" cy="${ey+look[1]*14}" rx="${27-f*5}" ry="${31-f*5}" fill="#330A46"/><ellipse cx="${ex+look[0]*22}" cy="${ey+4+look[1]*14}" rx="12" ry="16" fill="#7F3D86"/>${pill(ex-20+look[0]*14,ey-10,26,13,'#FFFFFF',12)}</g>`}${pill(ex+(i?12:-6),ey-92+br[2],98,27,'#33073F',br[i])}`};
 return G(`translate(${x} ${y}) scale(${s})`,`<path d="M-820 1100C-700 700 -560 470 -330 420H330C560 470 700 700 820 1100Z" fill="${L('#245556')}"/><path d="M-430 1100C-440 760 -420 560 -300 430H300C420 560 440 760 430 1100Z" fill="${L('#173246')}"/>${[-1,1].map(k=>`<g transform="scale(${k} 1)"><path d="M340 430L560 400Q640 420 640 480L520 1100H400Z" fill="${L('#788472')}"/>${pill(560,520,84,150,L('#4E6C66'),-14)}<circle cx="546" cy="478" r="44" fill="#B0A800"/></g>`).join('')}
 <g stroke-linejoin="round"><path d="${VIS}" fill="none" stroke="${L('#4E6C66')}" stroke-width="350"/><path d="${VIS}" fill="none" stroke="${L('#245556')}" stroke-width="190"/><path d="${VIS}" fill="${L('#FCFCC2',2)}" stroke="${L('#173246')}" stroke-width="60"/></g>${[-1,1].map(k=>`<ellipse cx="${k*505}" cy="0" rx="58" ry="120" fill="${L('#3A5364')}"/><ellipse cx="${k*498}" cy="6" rx="28" ry="80" fill="${L('#173246')}"/>`).join('')}
 <clipPath id="${a}"><path d="${VIS}"/></clipPath><g clip-path="url(#${a})"><rect x="-430" y="60" width="860" height="400" fill="#FDF600"/><ellipse cx="0" cy="-10" rx="352" ry="352" fill="${L('#FCFCC2',2)}"/><circle cx="262" cy="262" r="122" fill="#FDF600"/><path d="M-430 -440H430V-120Q330 -330 60 -345Q-60 -350 -100 -250Q-150 -130 -290 -150Q-360 -80 -430 60Z" fill="#FFFFFF"/>
 <ellipse cy="-70" rx="262" ry="270" fill="#9CD67A"/><path d="M-170 -262Q0 -390 130 -300Q190 -230 120 -160H-190Z" fill="#43A078"/><path d="${FACE}" transform="translate(0 -14) scale(1.13 1.08)" fill="#2D5E85"/><path d="M-90 230V330Q0 400 90 330V230Z" fill="#F6A57E"/>
 <clipPath id="${b}"><path d="${FACE}"/></clipPath><path d="${FACE}" fill="${L('#D96655')}"/><g clip-path="url(#${b})"><path d="M-240 -260H240V20L120 5L30 40L-60 10L-240 30Z" fill="${L('#A63C64')}"/><path d="M-230 -30Q-120 -60 -95 -240H-300ZM-60 -240Q60 -110 230 -120V-260Z" fill="#520066"/></g>${pill(8,-96,130,34,'#520066',32)}${eye(-110,57,0)}${eye(102,40,1)}<path d="M-16 70Q-10 110 -22 128H22Q12 108 16 70Z" fill="#B23E5C" opacity=".6"/>${pill(0,134,42,26,'#FBA27B')}${f?`<path d="M-38 190Q0 158 42 184Q34 216 0 216T-38 190Z" fill="#7A1840"/><path d="M-22 184Q2 168 28 182Z" fill="#fff"/>`:pill(2,180,42,28,'#B23553',-6)}</g><path d="${VIS}" fill="none" stroke="${L('#173246')}" stroke-width="54" stroke-linejoin="round"/>${fl>0?`<g clip-path="url(#${a})" opacity="${cl(fl*1.4)}"><path d="M330 -420L60 20L-190 -190L-330 250L-250 -290L30 -70L230 -430Z" fill="#F2FFFF" stroke="#9AF7FF" stroke-width="14" stroke-linejoin="round"/></g>`:''}`)};
const robot=(x,y,s,{eyes='calm',tilt=0,arm=0,screen=null}={})=>G(`translate(${x} ${y}) scale(${s}) rotate(${tilt})`,`<path d="M-105 215Q-120 420 -70 640" stroke="#0E4058" stroke-width="104" fill="none"/><path d="M125 215Q150 420 90 640" stroke="#13554B" stroke-width="104" fill="none"/><path d="M-150 170H170Q150 330 10 330T-150 170Z" fill="#9CD67A"/>
 <path d="M-240 60Q-420 60 -${470+arm*40} ${-60-arm*140}" stroke="#8C6CF2" stroke-width="112" fill="none" stroke-linecap="round"/><path d="M250 70Q440 60 440 180T300 330" stroke="#654FD0" stroke-width="112" fill="none" stroke-linecap="round"/><path d="M-300 210C-330 -160 -220 -300 0 -300S330 -160 300 210Q260 330 230 250Q190 150 90 150H-90Q-190 150 -230 250Q-260 330 -300 210Z" fill="#8CC1B8"/><path d="M-306 90Q-200 110 -120 190Q0 150 120 190Q200 110 306 90L300 210Q260 330 230 250Q190 150 90 150H-90Q-190 150 -230 250Q-260 330 -300 210Z" fill="#5C86A6"/><circle cx="-280" cy="70" r="62" fill="#3B2299"/><circle cx="280" cy="70" r="62" fill="#3B2299"/><circle cx="-262" cy="-72" r="24" fill="#FDF600"/><circle cx="262" cy="-72" r="24" fill="#FDF600"/>
 <path d="M-130 -205H130Q225 -200 205 -100Q180 40 80 70H-80Q-180 40 -205 -100Q-225 -200 -130 -205Z" fill="${screen?'#3A0A1E':'#FDF6C6'}" stroke="#FDF600" stroke-width="22"/><path d="M-130 -205H130Q225 -200 205 -100Q180 40 80 70H-80Q-180 40 -205 -100Q-225 -200 -130 -205Z" fill="none" stroke="#2D5E85" stroke-width="30" transform="scale(1.13)"/>${screen?screen.split('\n').map((l,i)=>`<text y="${-90+i*70}" text-anchor="middle" font-family="Share Tech Mono" font-size="66" fill="#FAA701">${l}</text>`).join(''):[-1,1].map(k=>eyes=='happy'?`<path d="M${k*90-42} -70Q${k*90} -120 ${k*90+42} -70" stroke="#2F9C9C" stroke-width="26" fill="none" stroke-linecap="round"/>`:pill(k*90,-85,eyes=='wide'?58:90,eyes=='wide'?64:42,'#2F9C9C',k*(eyes=='sad'?16:-8))).join('')}`);
const skull=(x,y,s,{tilt=0,plate=0,paint=0}={})=>{const o='M-120 40C-170 -10 -165 -165 -10 -170C140 -172 175 -60 150 20Q140 60 105 80L95 150Q90 178 60 180H-60Q-90 176 -92 140L-98 70Z';return G(`translate(${x} ${y}) rotate(${tilt}) scale(${s})`,(plate?`<path d="${o}" fill="#0A0510" stroke="#0A0510" stroke-width="${plate*2}" stroke-linejoin="round"/>`:'')+`<path d="${o}" fill="#FFECD7"/><path d="M60 -160C140 -140 175 -60 150 20Q140 60 105 80L95 150Q90 178 60 180H20Q70 150 66 90Q60 50 100 20Q130 -60 60 -160Z" fill="#F2A67F"/><ellipse cx="-68" cy="10" rx="38" ry="44" fill="#4A1030"/><ellipse cx="42" cy="8" rx="42" ry="46" fill="#4A1030"/><path d="M-22 44L-44 84Q-20 92 0 82Z" fill="#4A1030"/><path d="M-78 128H72M-52 112V146M-26 112V148M0 112V148M26 112V148M50 112V144" stroke="#C98566" stroke-width="7" stroke-linecap="round"/>${paint?[[-50,-90],[-20,-110],[14,-112],[44,-98]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="13" fill="#FE8A00"/>`).join('')+pill(-4,-140,104,22,'#FE8A00',-4):''}`)};
const bone=(x,y,L,r,c='#FFECD7',d='#F2A67F')=>G(`translate(${x} ${y}) rotate(${r})`,`<rect x="${-L/2}" y="-9" width="${L}" height="18" fill="${c}"/><rect x="${-L/2}" y="2" width="${L}" height="7" fill="${d}"/>${[-1,1].map(k=>`<circle cx="${k*L/2}" cy="-9" r="14" fill="${c}"/><circle cx="${k*L/2}" cy="9" r="14" fill="${d}"/>`).join('')}`);
// neuron: k = life 1..0 (alive -> dead colours)
const neuron=(x,y,s,t,k=1,sd=1)=>{const C=mix('#4A1C8C','#A3179B',k),S=mix('#7A5AA0','#FDC300',k),N=mix('#A58CC0','#FFE24A',k);let o='';for(let i=0;i<15;i++){const a=i/15*TAU+rnd(sd+i)*.3,L=190+rnd(sd+i*3)*120,b=a+(rnd(sd+i*5)-.5)*.9+Math.sin(t*1.3+i)*.05,p=[Math.cos(a)*(L*.55),Math.sin(a)*L*.55],q=[Math.cos(b)*L,Math.sin(b)*L];const u=[Math.cos(b+1.1*(i%2?1:-1))*70+p[0],Math.sin(b+1.1*(i%2?1:-1))*70+p[1]],cc=mix(C,'#5A0F8C',rnd(i+sd)*.8);o+=`<path d="M0 0Q${p} ${q}" stroke="${cc}" stroke-width="${26+rnd(i)*12}" fill="none" stroke-linecap="round"/><path d="M${p[0]*.75} ${p[1]*.75}Q${p} ${u}" stroke="${cc}" stroke-width="20" fill="none" stroke-linecap="round"/>`}
 const P='M-60 80C-190 230 -330 190 -500 300T-900 380';
 return G(`translate(${x} ${y}) scale(${s})`,`<path d="${P}" stroke="${mix('#5E7A90','#12D6E8',k)}" stroke-width="42" fill="none"/><path d="${P}" stroke="${mix('#3A2A80','#3A17E0',k)}" stroke-width="66" fill="none" stroke-dasharray="150 26" stroke-dashoffset="-20"/><path d="${P}" transform="translate(-4 -14)" stroke="${mix('#54449A','#6A50FF',k)}" stroke-width="15" fill="none" stroke-dasharray="0 38 74 64" stroke-linecap="round" stroke-dashoffset="-20"/>${o}<ellipse rx="118" ry="108" fill="${C}"/><ellipse rx="76" ry="66" fill="${S}"/><ellipse cx="8" cy="-8" rx="44" ry="38" fill="${N}"/>`)};
// blue ghost-flame portal: p = open 0..1, inner = scene drawn around (0,0)
const portal=(x,y,r,t,p,inner)=>{let f='';for(let i=0;i<26;i++){const a=i/13*TAU+(i>12?.24:0)+Math.sin(t*2+i)*.12,q=r*((i>12?1.0:1.1)+.07*Math.sin(t*5+i*1.7));f+=`<ellipse transform="rotate(${a*180/Math.PI}) translate(${q} 0) rotate(${50+rnd(i)*30})" rx="${r*(.2+rnd(i+3)*.14)}" ry="${r*(.12+rnd(i+6)*.05)}" fill="${i>12?'#0A22C8':'#0713A0'}"/>`}const[u,d]=rad([[0,'#7A1E10',.0],[.62,'#7A1E10',.75],[1,'#7A1E10',0]]);
 return G(`translate(${x} ${y}) scale(${EASE.out(p)})`,d+`<circle r="${r*1.55}" fill="${u}"/>${f}<circle r="${r}" fill="#0A22C8"/>`)+lens(x,y,r*.93,inner,{ring:'#FDF100',w:0,s:EASE.out(p)})+G(`translate(${x} ${y}) scale(${EASE.out(p)}) rotate(${t*14})`,`<circle r="${r*.95}" fill="none" stroke="#FDE800" stroke-width="${r*.045}" pathLength="100" stroke-dasharray="14 5 6 9 18 4 8 12 16 8" stroke-linecap="round"/>`)};
const bubble=(x,y,txt,{fill='#FC5A1E',s=1,z=44,dir=1}={})=>{const w=tw(txt,z)+z*1.9,h=z*1.9;return G(`translate(${x} ${y}) scale(${s})`,`<path d="M0 0Q${-dir*10} -44 ${-dir*64} -52" stroke="${fill}" stroke-width="15" fill="none" stroke-linecap="round"/><rect x="${-dir*70-w/2}" y="${-46-h}" width="${w}" height="${h}" rx="${h/2}" fill="${fill}"/><text x="${-dir*70}" y="${-46-h/2+z*.35}" text-anchor="middle" font-family="Figtree" font-weight="600" font-size="${z}" fill="#FDFDFD">${txt}</text>`)};   // anchor = end of the tail, near the mouth
// chapter card: each word blurs in over 12 f; small line 6 f apart, big line 12 f apart; [a,b] = active part of the bar 0..1
const card=(t,small,big,[a,b],{glowC='#FE6A1E',smallC='#8E36C8',fam='Federo'}={})=>{const wd=(s,x0,y,z,c,t0,g)=>{const gap=(g?12:6)/30;const W0=s.split(' '),ws=W0.map(w=>tw(w,z,.5)*.86+z*.36),tot=ws.reduce((p,q)=>p+q,0);let x=x0-tot/2;return W0.map((w,i)=>{const p=seg(t,t0+i*gap,t0+i*gap+.4),id=uid(),cx=x+ws[i]/2;x+=ws[i];return p<=0?'':`<filter id="${id}" x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur stdDeviation="${12*(1-p)+.01}"/></filter>${g?`<text x="${cx}" y="${y}" text-anchor="middle" font-family="${fam}" font-size="${z}" fill="${glowC}" opacity="${p*.75}" filter="url(#b24)">${w}</text>`:''}<text x="${cx}" y="${y}" text-anchor="middle" font-family="${fam}" font-size="${z}" fill="${mix(glowC,c,g?p:1)}" opacity="${p}" filter="url(#${id})">${w}</text>`}).join('')},n=small.split(' ').length;
 const pid=uid(),pat=`<filter id="${pid}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".0045 .007" numOctaves="1" seed="${11+Math.round(a*90)}"/><feColorMatrix values="0 0 0 0 .09  0 0 0 0 .035  0 0 0 0 .42  60 0 0 0 -30"/><feComposite in2="SourceAlpha" operator="in"/></filter>${[[0,330,.95,0],[750,330,0,.95]].map(([y,h,p,q])=>{const[u,d]=lin([[0,'#fff',p],[1,'#fff',q]]);return d+`<rect y="${y}" width="1920" height="${h}" fill="${u}" filter="url(#${pid})"/>`}).join('')}`;
 const[u,d]=lin([[0,'#3B1A66'],[1,'#13B394']],[0,0,1,0]);return bg([[0,'#000C17'],[1,'#000C17']])+pat+d+wd(small,960,400,64,smallC,.3,0)+wd(big,960,560,132,'#FDFEFF',.3+n*6/30,1)+`<rect x="200" y="752" width="1560" height="34" fill="${u}"/><rect x="${200+1560*a}" y="752" width="${1560*(b-a)*EASE.travel(seg(t,.2,1))}" height="34" fill="#FE8A00"/>`};
// textures: grain glow, marbled liquid, soft gas
const grainGlow=(x,y,r,c,sd=3)=>{const id=uid(),[u,d]=rad([[0,c,1],[.35,c,.85],[1,c,0]]);return d+`<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="1" seed="${sd}"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.9 0 0 0 -.45" result="n"/><feComposite in="SourceAlpha" in2="n" operator="arithmetic" k2="9" k3="9" k4="-8.6" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in" result="g"/><feComponentTransfer in="g"><feFuncA type="linear" slope="3"/></feComponentTransfer></filter><circle cx="${x}" cy="${y}" r="${r}" fill="${u}" filter="url(#${id})"/>`};
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,p=u*u*u*(u*(u*6-15)+10),q=v*v*v*(v*(v*6-15)+10),h=(a,b)=>rnd(a*1.37+b*57.31);return lp(lp(h(i,j),h(i+1,j),p),lp(h(i,j+1),h(i+1,j+1),p),q)};
let _cv;const marble=(t,{f=4.2,w=480,P=['#0B2A8C','#9FE6E4','#E87BC4','#F9A94B','#C2187A','#A8E6DF','#1238A8','#8ADFE4','#E89AD0','#F9A94B','#D8306A','#0B2A8C']}={})=>{const h=w*9/16,c=_cv||(_cv=Object.assign(document.createElement('canvas'),{width:w,height:h})),g=c.getContext('2d'),I=g.createImageData(w,h),C=P.map(hex),n=P.length-1;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const X=x/w*f,Y=y/w*f,a=vn(X+t*.12,Y),b=vn(X+9.2,Y+3.1-t*.1),d=vn(X+2.6*a+1.7,Y+2.6*b+t*.08),e=vn(X+2.6*b+8.3,Y+2.6*a+2.8),v=cl((vn(X+2.1*d,Y+2.1*e)-.12)*1.32)*n,k=Math.min(n-1,Math.floor(v)),z=cl((v-k-.18)/.64),o=(y*w+x)*4;for(let q=0;q<3;q++)I.data[o+q]=lp(C[k][q],C[k+1][q],z);I.data[o+3]=255}
 g.putImageData(I,0,0);return`<image href="${c.toDataURL()}" x="-20" y="-12" width="1960" height="1103" preserveAspectRatio="none" style="image-rendering:auto"/>`};
const gas=(t,C=['#FC4300','#FAA701','#C31C2B','#931254','#DC6B0D'])=>`<rect width="1920" height="1080" fill="${C[4]}"/><filter id="gs" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="110"/></filter><g filter="url(#gs)">${[...Array(9)].map((_,i)=>`<ellipse cx="${rnd(i)*1920+Math.sin(t*.4+i)*160}" cy="${rnd(i+30)*1080+Math.cos(t*.33+i*2)*120}" rx="${260+rnd(i+5)*260}" ry="${150+rnd(i+8)*160}" fill="${C[i%5]}"/>`).join('')}</g>`;
const bolt=(pts,w,p=1)=>{const n=Math.max(2,Math.ceil(pts.length*p)),q=pts.slice(0,n),L=q.map((a,i)=>[a[0]-w*(1-i/n)*.5,a[1]]),Rr=q.map((a,i)=>[a[0]+w*(1-i/n)*.5,a[1]+w*.3*(1-i/n)]).reverse();return glow(`<path d="M${[...L,...Rr].join('L')}Z" fill="#F4FFFF" stroke="#BFFBFF" stroke-width="4" stroke-linejoin="round"/>`,'#2BE0D0',26)};
const streaks=(t,c,{n=40,ang=60,v=2600}={})=>G(`translate(960 540) rotate(${ang})`,[...Array(n)].map((_,i)=>{const L=120+rnd(i)*420;return`<rect x="${((rnd(i+7)*3200-t*v*(.6+rnd(i+3)*.6))%3200+3200)%3200-1600}" y="${rnd(i+11)*2200-1100}" width="${L}" height="${4+rnd(i+5)*12}" rx="6" fill="${c[i%c.length]}" opacity="${.35+rnd(i+2)*.6}"/>`}).join(''));
// burning trail of plain circles: mint -> yellow -> pink with age. dir = angle the trail points to (deg)
const trail=(x,y,t,{dir=-120,L=700,n=170,r=26}={})=>{const a=dir*Math.PI/180;let o='';for(let i=0;i<n;i++){const p=((i/n+t*.8+rnd(i)*.02)%1),q=1-p,w=(rnd(i+5)-.5)*(50+230*q),d=q*L;o+=[q,`<circle cx="${x+Math.cos(a)*d-Math.sin(a)*w}" cy="${y+Math.sin(a)*d+Math.cos(a)*w}" r="${r*(.35+rnd(i+9)*.9)*(q>.9?(1-q)*10:1)}" fill="${q<.2?'#B8F0E6':q<.38?mix('#D8E878','#FFD400',(q-.2)/.18):q<.55?mix('#FFC21A','#F98A8A',(q-.38)/.17):rnd(i+2)>.5?'#EE3FC4':'#DB0A92'}" opacity=".93"/>`][1]}return o};
// dot matrix: share k of the dots changes colour, row by row from below
const dots=(k,{cols=50,rows=20,x=64,y=250,dx=36.5,dy=32,a='#A03DD8',b='#C6164C'}={})=>{let o='';for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const q=(rows-1-j+rnd(i+j*50)*.8)/rows;o+=`<circle cx="${x+i*dx}" cy="${y+j*dy}" r="9" fill="${q<k?b:a}"/>`}return o};
const big=(x,y,s,c='#FE395B',z=210)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="${z}" fill="#FDFDFD" stroke="${c}" stroke-width="${z*.17}" stroke-linejoin="round" paint-order="stroke">${s}</text>`;
// palettes for person(): recolour the same rig to change the story state
const SOUL={skin:'#F4FFFF',skinS:'#C9F4F4',hair:'#FFFFFF',hairL:'#EFFFFF',eye:'#9ADCE8',brow:'#D5F6F8',lip:'#A9E4EA',cloth:'#9BF5A6',clothL:'#B9FBC0',belt:'#7FE3C0'};   // wrap in glow(...,'#39B6FF',20)
const DEAD={skin:'#7A3FE0',skinS:'#4B1FA8',hair:'#2A0973',hairL:'#3E1192',eye:'#16054C',brow:'#2A0973',lip:'#2A0973',cloth:'#531BB3',clothL:'#6422CC',belt:'#16054C'};
const mixPal=(A,B,k)=>Object.fromEntries(Object.keys(A).map(q=>[q,mix(A[q],B[q],k)]));   // life -> death: mixPal(SK,DEAD,k)
```

### 9.2 `scenes.js` (17 working examples)

Copy the way of building, not the pictures. Each scene is `t => svg`, where `t` is seconds since the shot started.

```js
const S={};
S.dusk=t=>{const w=walk(t),D=142,x=560+w.v*D*t;const c={x:-40+t*20};
 return bg([[0,'#4A899F'],[.27,'#4A899F'],[.45,'#8C7A8E'],[.62,'#DD6B6B'],[.72,'#FE8A4A']])
 +cam(c,.25,boulder(-60,760,440,440,['#2C2A5E','#3B3C73','#3A917F','#B0AA1C'])+boulder(480,760,280,220,['#2C2A5E','#3B3C73','#3A917F','#465993'])+boulder(1500,760,420,260,['#2C2A5E','#3B3C73','#3A917F','#465993']))
 +cam(c,.55,`<path d="M-200 520Q120 560 420 660T900 780H2200V1300H-200Z" fill="#465993"/><path d="M-200 590Q160 620 460 740T960 830H2200V1300H-200Z" fill="#3B3C73"/>`+bush(1250,790,1.3,'#136F3B','#0F5E4B')+bush(1440,800,1,'#005351','#136F3B'))
 +cam(c,1,`<path d="M-200 610Q200 640 520 790T1040 900H2200V1300H-200Z" fill="#6A2851"/><path d="M-200 650Q200 690 520 830T1040 930H2200V1300H-200Z" fill="#B43E15"/><rect x="820" y="950" width="1500" height="300" rx="70" fill="#EA6615"/>`+[[140,735,60,'#EA6615'],[520,905,70,'#EA6615'],[330,880,46,'#6A2851'],[1420,1000,80,'#6A2851'],[1750,960,60,'#D2500F'],[640,1010,56,'#6A2851'],[1080,1040,50,'#D2500F']].map(([a,b,r,c])=>`<path d="M${a-r} ${b}Q${a-r*.8} ${b-r*.75} ${a} ${b-r*.75}T${a+r} ${b}Z" fill="${c}"/>`).join('')+bush(470,850,.55,'#136F3B','#0F5E4B')+bush(1660,930,.6,'#136F3B','#005351')
 +person({x,y:1040,D,...w,hair:'bun',beard:1,pack:`<path d="M${-1.35*D} ${-3.1*D}L${-.4*D} ${-3.4*D}L${-.3*D} ${-2*D}Q${-1*D} ${-1.8*D} ${-1.25*D} ${-2.2*D}Z" fill="#8A6A3A"/><path d="M${-1.42*D} ${-3.05*D}Q${-.9*D} ${-3.7*D} ${-.3*D} ${-3.4*D}Z" fill="#D1A024"/>`})+person({x:1270+w.v*118*t,y:1060,D:118,...walk(t+.3),hair:'braid'}))
 +cam(c,1.3,bush(110,1130,1.7,'#136F3B','#3A917F')+boulder(-160,1120,420,260,['#001746','#0B2A55','#1C5870','#3A917F']))};
S.two=t=>{const D=458,c={...SK,cloth:'#F1D6B6',clothL:'#ECBA7F',belt:'#4F2A20'};return bg([[0,'#FDE068'],[.45,'#FDE068'],[.8,'#FECC4B']])+cloud(-160,60,1.5,'#FBF6B1')+cloud(1500,120,1.4,'#FBF6B1')
 +`<g fill="#FDBD45">${[60,400,760,1100,1500].map((x,i)=>`<rect x="${x}" y="${560+i%2*40}" width="420" height="400" rx="120"/>`).join('')}</g><rect y="860" width="1920" height="60" fill="#DC721D"/><rect y="915" width="1920" height="200" fill="#F3992A"/><rect y="1010" width="1920" height="100" fill="#DC721D"/>`
 +person({x:430,y:2235,D,emo:'worry',tilt:-8,blink:seg(t,1,1.07)*(1-seg(t,1.1,1.2)),shadow:0,hl:[.3,-2.62],hr:[1.12,-3.18+Math.sin(t*3)*.02],c})
 +G('translate(1010 720) rotate(18)',`<path d="M-60 40Q-20 -60 -30 -120Q30 -60 20 10L70 -70Q80 0 20 50Z" fill="#5A3E00"/><path d="M-40 50Q30 10 70 30Q50 80 30 120Q20 70 -40 50Z" fill="#7A5510"/>`)
 +person({x:1450,y:2300,D,flip:-1,emo:'calm',tilt:7,hair:'crop',look:[1,0],shadow:0,hl:[-.95,-2.35],hr:[.78,-2.3],c})};
S.ui=t=>{const g=lin([[0,'#FD8A2B'],[.4,'#FE395B'],[.7,'#8A1C8F'],[1,'#3A109A']],[0,0,1,0]);return bg([[0,'#493ADA'],[.4,'#271E92'],[.75,'#090652'],[.92,'#00023F']])+g[1]
 +banner(960,110,'What Happens Next?',{open:EASE.whip(seg(t,0,.5))})+`<rect x="360" y="840" width="${1200*EASE.travel(seg(t,.3,1.4))}" height="40" fill="${g[0]}"/>`+label(360,834,'Start',{s:pop(t-.4)})+label(1560,834,'Finish',{s:pop(t-1.4),fill:'#C41335'})
 +[0,1,2,3].map(i=>`<text x="${660+i*300}" y="940" fill="#C9C3F5" font-family="Figtree" font-size="32" text-anchor="middle" opacity="${seg(t,.7+i*.2,1+i*.2)}">${5*(i+1)} minutes</text>${i<3?`<rect x="${657+i*300}" y="840" width="6" height="40" fill="#FFFFFF" opacity="${.45*seg(t,.7+i*.2,1+i*.2)}"/>`:''}`).join('')
 +lens(960,480,190,`<rect x="-200" y="-200" width="400" height="400" fill="#FFE9A6"/>`+G('',person({x:0,y:740,D:200,emo:'joy',shadow:0})),{s:pop(t-.9),ring:'#FFCE61'})+`<path d="M1150 480H${lp(1150,1330,EASE.out(seg(t,1.2,1.5)))}" stroke="#FFCE61" stroke-width="8"/>`+label(1330,480,'Callout',{ptr:'left',s:pop(t-1.45),fill:'#C427EA'})};
S.fire=t=>{const D=150;return bg([[0,'#210F57'],[.45,'#0E4E6B'],[.62,'#6A2142'],[1,'#3B0F3C']])+[...Array(40)].map((_,i)=>`<circle cx="${rnd(i)*1920}" cy="${rnd(i+90)*420}" r="${1.5+rnd(i+4)*2}" fill="#C9C3F5"/>`).join('')+`<path d="M0 700Q240 480 480 560T980 520T1500 560T1920 500V900H0Z" fill="#1F3B69"/><path d="M0 740Q300 600 640 640T1300 610T1920 650V900H0Z" fill="#3A4984"/>`+`<path d="M0 1080V700Q300 640 620 720T1300 700T1920 740V1080Z" fill="#4B1036"/>`
 +[0,1,2].map(i=>block(120+i*20,830-i*200,300,192,['#5A1130','#9B1B2E','#B5461D','#E07A2A'],i+2)).join('')+[0,1,2].map(i=>block(1500-i*14,830-i*210,320,202,['#2A0D3C','#7A1430','#A8321F','#E07A2A'],i+9)).join('')+person({rl:['#FFB43A',9,-4],x:640,y:960,D,emo:'joy',hl:[-1.15,-4.1+Math.sin(t*5)*.08],hr:[1.15,-4.1-Math.sin(t*5)*.08],hk:['open','open'],hair:'crop'})+person({rl:['#FFB43A',-9,-4],x:1320,y:980,D:120,flip:-1,emo:'calm',hair:'braid'})+fire(980,980,1.35,t)};
S.map=t=>{const P=[[430,350],[560,300],[640,330],[720,270],[850,330],[900,390],[1010,350],[1100,330],[1180,380],[1300,400],[1330,480],[1440,560],[1420,660],[1300,690],[1260,790],[1130,800],[1050,730],[960,740],[900,830],[800,850],[740,760],[640,720],[600,640],[510,590],[540,500],[450,450]];
 const R='M700 480Q900 420 1000 560T1240 620',k=EASE.travel(seg(t,.4,1.4));return mapFrame(land(P,{seed:4})+land([[1560,300],[1660,280],[1700,360],[1640,440],[1570,400]],{seed:9,n:14})+`<path d="${R}" stroke="#FCF3DC" stroke-width="8" fill="none" stroke-dasharray="20 16"/><path d="${R}" stroke="#43A347" stroke-opacity="0" fill="none"/>`+label(700,470,'First Site',{s:pop(t-.3),fill:'#1F6A4C',z:36,rx:6})+label(1240,610,'Second Site',{s:pop(t-.65),fill:'#1F6A4C',z:36,rx:6}))+banner(960,170,'Early Holocene',{fill:'#121843',open:EASE.whip(seg(t,0,.5))})};
S.bio=t=>{const Y={n:6},red={c:['#650D79','#C41335','#FC4500','#FD6529','#FE9F33'],emo:'angry',seed:8};return bg([[0,'#FDB86D'],[.4,'#FED662'],[1,'#FBCA3B']])+tissue([[-60,900,215,{seed:3}],[420,790,250,{seed:4}],[960,640,285,red],[1500,800,245,{seed:6,emo:'worry'}],[1990,940,220,{seed:7}],[150,1240,265,{seed:12}],[690,1190,262,{seed:9,emo:'worry'}],[1240,1185,262,{seed:10}],[1770,1235,262,{seed:11}]],t)+label(960,150,'Tired Cell',{s:pop(t-.3),fill:'#FC4500'})+bubble(1310,330,'One more hour!',{s:pop(t-.9),fill:'#4B1FA8',dir:-1})};
S.iso=t=>{const u=118,P=ISO(26.565,u),it=[],occ=new Set(),K=(x,y)=>x+','+y;let sd=1;   // everything is one list, sorted by x+y, so nearer things cover farther ones
 const road=(x,y)=>y==3||x==-1;
 for(let x=-9;x<13;x++)for(let y=-9;y<13;y++){sd++;if(occ.has(K(x,y))||road(x,y))continue;const w=rnd(sd)>.55?2:1,d=rnd(sd+5)>.6?2:1;let free=1;for(let a=0;a<w;a++)for(let b=0;b<d;b++)if(occ.has(K(x+a,y+b))||road(x+a,y+b))free=0;
  if(free&&rnd(sd+9)>.3){for(let a=0;a<w;a++)for(let b=0;b<d;b++)occ.add(K(x+a,y+b));const h=.5+rnd(sd+2)*.45,W=w-.14,E=d-.14,c=P(x+W/2,y+E/2,h),a=P(x+W*.6,y+E,h),g=P(x+W*.6,y+E+.3,0),q=P(x+W*.25,y+E*.3,h);
   it.push([x+W/2+y+E/2,isoBox(P,x,y,0,W,E,h,['#FFECD7','#EE9D79','#B65D6B','#7B2E8E'],isoBox(P,x+.08,y+.08,h,W-.16,E-.16,.05,['#FCD8B5','#FFF5E6','#E7B79A','#FCD8B5'])+`<path d="M${c[0]-28} ${c[1]}L${c[0]} ${c[1]-14}L${c[0]+28} ${c[1]}L${c[0]} ${c[1]+14}Z" fill="#0B3A66"/>`+(rnd(sd+3)>.45?`<g stroke="#B5461D" stroke-width="6" stroke-linecap="round">${[-9,9].map(k=>`<path d="M${a[0]+k} ${a[1]-20}L${g[0]+k} ${g[1]}"/>`).join('')}${[.12,.32,.52,.72,.9].map(k=>`<path d="M${lp(a[0],g[0],k)-9} ${lp(a[1]-10,g[1],k)}h18"/>`).join('')}</g>`:'')+(rnd(sd+4)>.5?mini(q[0],q[1],.62,['#0A8A86','#C2542A','#7B2E8E'][sd%3],t+sd,{arm:rnd(sd)}):pot(q[0],q[1],.55)))])}
  else{const c=P(x+.5,y+.5),k=rnd(sd+7);it.push([x+y+1,k>.72?tree(c[0],c[1],.5,undefined,t):k>.45?sheep(c[0],c[1],.62,k>.6?1:-1)+sheep(c[0]+46,c[1]+22,.55):k>.25?mini(c[0],c[1],.62,'#0A8A86',t+sd):pot(c[0],c[1],.6)])}}
 for(let i=0;i<14;i++){const s=(i*1.7+t*.35)%22-9,c=i%2?P(s,3.3+rnd(i)*.4):P(-.7+rnd(i)*.4,s);it.push([i%2?s+3.5:s-.5,mini(c[0],c[1],.62,['#0A8A86','#C2542A','#FCD8B5'][i%3],t+i)])}
 const L=(a,b)=>`<path d="M${P(...a)}L${P(...b)}" stroke="#E09A44" stroke-width="86" stroke-linecap="round"/>`;
 return bg([[0,'#B36F00'],[1,'#CA8304']])+G(`translate(${960-t*30} ${300-t*18})`,L([-14,3.5],[18,3.5])+L([-.5,-14],[-.5,18])+it.sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join(''))+banner(960,120,'A Growing Town')};
S.space=t=>bg([[0,'#000008'],[.6,'#0D0634'],[1,'#0B004B']])+[...Array(90)].map((_,i)=>`<circle cx="${rnd(i)*1920}" cy="${rnd(i+200)*760}" r="${1+rnd(i+50)*2}" fill="#C5FBEC" opacity="${.3+rnd(i+9)*.6}"/>`).join('')+(t<1.8?planet(760,470,300,t):shells(620,470,300,EASE.travel(seg(t,1.8,2.8)),[[1,'#55D8C8','#0A3A6A'],[.86,'#7A2B14','#F47900'],[.62,'#B9B4E8','#FDFDFD'],[.26,'#06303F','#0E5468']]))+cam({x:t*40},.4,puffs(900,'#0700A5',2))+cam({x:t*40},.8,puffs(980,'#01002F',9))+hud(['100 km','Troposphere','Pressure: ~0.1 bar'],'#19FBEA',EASE.whip(seg(t,.2,1)))+(t<1.8?leader(980,340,1200,250,'Atmosphere','#02B4E0',EASE.whip(seg(t,.6,1.3))):leader(820,560,1240,640,'Hot Ocean','#FE8A2B',EASE.whip(seg(t,2.6,3.2))));
S.astro=t=>bg([[0,'#150838'],[1,'#02000A']])+grainGlow(140,60,430,'#FF1FD0')+grainGlow(1850,330,430,'#FF1FD0',9)+cam({x:0},.5,puffs(620,'#0C4FC4',4,40))+puffs(760,'#0A0440',12)+rim(astro(990,430,1,{look:[-.6,0]}),'#7E2A9E',14,-8);
S.duo=t=>bg([[0,'#FBAD1E'],[1,'#FBE88B']])+rim(robot(1430,560,.95,{arm:1,tilt:3}),'#F2FF86',22,-14)+rim(astro(430,520,.52,{look:[1,.1]}),'#F2FF86',22,-14);
S.bones=t=>bg([[0,'#152B2D'],[.45,'#321114'],[1,'#19090A']])+[[700,820,260,30],[980,900,300,-14],[1240,860,220,62],[620,680,190,80]].map(b=>`<g style="paint-order:stroke">${glow(bone(...b),'#0A0510',7)}</g>`).join('')+skull(720,430,1.1,{tilt:-14,plate:18})+skull(1250,520,.9,{tilt:10,plate:18,paint:1});
S.neuron=t=>bg([[0,'#1B0543'],[1,'#12032E']])+neuron(560,600,1.05,t,0,4)+neuron(1330,470,1.2,t,1,2)+label(1100,300,'Neuron',{ptr:'right',s:pop(t-.2)})+bubble(1420,220,'I need sugar!',{s:pop(t-.7),dir:-1});
S.portal=t=>bg([[0,'#250A35'],[1,'#250A35']])+portal(560,500,250,t,seg(t,0,.8),`<rect x="-300" y="-300" width="600" height="600" fill="#7DE0B0"/>`+G('translate(0 0)',person({x:0,y:800,D:230,emo:'joy',shadow:0})))+portal(1360,560,230,t+3,seg(t,.3,1.1),`<rect x="-300" y="-300" width="600" height="600" fill="#FCC65A"/>`+person({x:0,y:780,D:220,emo:'worry',hair:'crop',shadow:0}));
S.card=t=>card(t,'The Long Road to','A FIRST HARVEST',[.18,.34]);
S.trail=t=>marble(t,{P:['#04106E','#0A5F9E','#5A2FC0','#0A2A8C','#E0305A','#0A5F9E','#B05CF0','#04106E']})+trail(1250,820,t,{dir:-125,L:900})+G('rotate(-35 1250 820)',robot(1250,820,.28))+trail(520,640,t+.4,{dir:-110,L:640,n:120,r:20});
S.dots=t=>bg([[0,'#1B0543'],[.5,'#30085A'],[1,'#1B0543']])+dots(.8*EASE.travel(seg(t,.3,1.5)))+label(960,170,'All Your Water',{fill:'#FD7130',ptr:'none',s:pop(t)})+big(960,680,Math.round(80*EASE.travel(seg(t,.3,1.5)))+'%');
S.soul=t=>bg([[0,'#0B0540'],[1,'#02021E']])+G('',person({x:560,y:980,D:170,c:mixPal(SK,DEAD,seg(t,0,1)),blink:seg(t,.6,1)}))+glow(person({x:1150,y:640-t*20,D:90,c:SOUL,shadow:0,lean:14,fl:[-.35,-.1],fr:[-.1,-.35],hl:[-.7,-1.9],hr:[.8,-2.4]}),'#39B6FF',22)+bubble(1290,205-t*20,'Is that me?',{fill:'#1F8FA8',s:pop(t-.8),z:34,dir:-1});
const TIMELINE=[['dusk',4],['fire',3,.6],['ui',4,.6],['map',4],['card',3],['bio',4,.6]];   // [scene, seconds, wipe-in seconds]
```

### 9.3 `render.js`

```js
// node render.js out.mp4      needs: npm i playwright @fontsource/montserrat @fontsource/figtree @fontsource/share-tech-mono @fontsource/federo @fontsource/limelight @fontsource/saira-condensed ; ffmpeg
const {chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process');
const F=(p,n)=>`data:font/woff2;base64,${fs.readFileSync(`node_modules/@fontsource/${p}/files/${p}-latin-${n}-normal.woff2`).toString('base64')}`;
const FONTS=[['Montserrat','montserrat',700],['Figtree','figtree',600],['Share Tech Mono','share-tech-mono',400],['Federo','federo',400],['Limelight','limelight',400],['Saira Condensed','saira-condensed',700]];   // add a row for every new font, or the browser silently uses another one
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>{console.error(e);process.exit(1)});
 await p.setContent(`<style>${FONTS.map(([f,p,w])=>`@font-face{font-family:'${f}';font-weight:${w};src:url(${F(p,w)})}`).join('')}body{margin:0;background:#000}svg{display:block}</style><svg id="s" width="1920" height="1080" viewBox="0 0 1920 1080"></svg><script>${fs.readFileSync('kit.js')}\n${fs.readFileSync('scenes.js')}
 // TIMELINE = [[sceneName, seconds, transitionInSeconds], ...]
 window.TOTAL=TIMELINE.reduce((a,s)=>a+s[1],0);window.draw=t=>{_id=0;let a=0,i=0;while(i<TIMELINE.length-1&&t>=a+TIMELINE[i][1])a+=TIMELINE[i++][1];const[n,d,w=0]=TIMELINE[i],u=t-a;let s=S[n](u);if(i&&w&&u<w){const q=TIMELINE[i-1];s=wipe(S[q[0]](q[1]+u),s,u/w)}document.getElementById('s').innerHTML='<defs>'+DEFS+'</defs>'+s}</script>`);
 await p.evaluate(L=>Promise.all(L.map(([f,,w])=>document.fonts.load(`${w} 20px '${f}'`))),FONTS);
 const N=Math.round(await p.evaluate(()=>TOTAL)*30),ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','14','-preset','slow','-pix_fmt','yuv420p',process.argv[2]||'out.mp4'],{stdio:['pipe','inherit','inherit']});
 for(let f=0;f<N;f++){await p.evaluate(t=>draw(t),f/30);const j=await p.screenshot({type:'jpeg',quality:97});if(!ff.stdin.write(j))await new Promise(r=>ff.stdin.once('drain',r))}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log(N,'frames')})();
```

### 9.4 `audio.py`

`cues.json` example: `[[2.3,"crackle",-10,3.0],[3.8,"pop",-8],[6.1,"hit",-6]]`. The built-in pad and effects are simple stand-ins, so real recordings and licensed music will sound better.

```python
# python audio.py voice.wav video.mp4 cues.json out.mp4      needs: numpy, faster-whisper (word times), ffmpeg
# voice.wav  = narration you recorded or made with any TTS you may use (48 kHz mono is best)
# cues.json  = [[seconds,"pop|hit|spark|crackle|wind|rumble|chime",gain_dB,length_s], ...]   one cue = one visible event
import sys,json,subprocess,wave,numpy as np
SR=48000;rng=np.random.default_rng(7)
def load(p):
    b=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],stdout=subprocess.PIPE,check=True).stdout;return np.frombuffer(b,np.float32).astype(float)
def words(p):                                                                      # run this first: set picture beats on these times
    from faster_whisper import WhisperModel
    s,_=WhisperModel('small.en',compute_type='int8').transcribe(load(p)[::3].astype(np.float32),word_timestamps=True);return[(round(w.start,2),round(w.end,2),w.word.strip()) for x in s for w in x.words]
def lowpass(x,f):                                                                  # gentle, via FFT; fine for beds and effects
    X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/(1+(q/f)**2),len(x))
T=lambda d:np.arange(int(d*SR))/SR;noise=lambda d:rng.standard_normal(int(d*SR));nrm=lambda x:x/(np.abs(x).max()+1e-9)
FX=dict(
 pop=lambda d=.12:np.sin(2*np.pi*(420*T(d)+900*T(d)**2))*np.exp(-T(d)*38),
 hit=lambda d=.5:np.sin(2*np.pi*70*T(d)*np.exp(-T(d)*2))*np.exp(-T(d)*11)+.35*lowpass(noise(d),1800)*np.exp(-T(d)*30),
 spark=lambda d=.35:(noise(d)-lowpass(noise(d),2500))*np.exp(-T(d)*14)*(rng.random(int(d*SR))>.6),
 crackle=lambda d=4.:lowpass(sum((np.roll(np.pad(noise(.012)*np.exp(-T(.012)*300),(0,int(d*SR)-int(.012*SR))),int(rng.random()*(d-.02)*SR)) for _ in range(int(d*14))),np.zeros(int(d*SR))),6000)+.08*lowpass(noise(d),300),
 wind=lambda d=5.:lowpass(noise(d),500)*(.6+.4*np.sin(2*np.pi*.23*T(d))),
 rumble=lambda d=4.:lowpass(noise(d),90)*np.exp(-T(d)*.8),
 chime=lambda d=1.6:sum(np.sin(2*np.pi*f*T(d))*np.exp(-T(d)*k) for f,k in((880,3),(1320,4),(1760,6))))
def bed(n,root=110.,every=8.):                                                      # soft pad: one chord per 8 s. Replace with real licensed music when you can
    t=np.arange(n)/SR;o=np.zeros(n);C=[(0,3,7,14),(-4,0,3,10),(-7,0,5,8),(-2,2,5,9)]
    for i in range(int(n/SR/every)+1):
        e=np.clip((t-i*every)/2.5,0,1)*np.clip((i*every+every+2.5-t)/2.5,0,1)
        for s in C[i%4]: f=root*2**(s/12);o+=e*(np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*1.003*t)+.25*np.sin(2*np.pi*2*f*t))
    return nrm(lowpass(o,900))
def main(v,vid,cue,out):
    x=load(v);dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',vid]));n=int(dur*SR);x=np.pad(x,(0,max(0,n-len(x))))[:n]
    w=int(.05*SR);env=np.sqrt(np.convolve(x**2,np.ones(w)/w,'same'));sp=env>.02;ref=np.sqrt((x[sp]**2).mean()) if sp.any() else .1
    hold=np.convolve(sp.astype(float),np.ones(int(.45*SR))/int(.45*SR),'same');duck=10**((-5.5+3.5*(1-np.clip(hold*1.5,0,1)))/20)      # bed about 10 dB under the voice, 3.5 dB louder in pauses
    b=bed(n);b*=ref*10**(-5/20)/np.sqrt((b**2).mean());mix=x+b*duck
    for t,k,g,*L in json.load(open(cue)):
        f=nrm(FX[k](*L))*ref*3*10**(g/20);a=int(t*SR);m=min(len(f),n-a);mix[a:a+m]+=f[:m] if m>0 else 0
    mix=(nrm(mix)*.8*32767).astype('<i2')
    with wave.open('mix.wav','wb') as W:W.setnchannels(1);W.setsampwidth(2);W.setframerate(SR);W.writeframes(mix.tobytes())
    subprocess.run(['ffmpeg','-y','-v','error','-i',vid,'-i','mix.wav','-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-15:TP=-1.5:LRA=4','-ar','48000','-c:a','aac','-b:a','192k','-shortest',out],check=True)
if __name__=='__main__': print(json.dumps(words(sys.argv[2]))) if sys.argv[1]=='words' else main(*sys.argv[1:5])
```

### 9.5 Beat template

```text
BEAT 07 | 0:41.0-0:46.5 (5.5 s) | chapter 2 | colour world: night fire
Line:      "Eight thousand years ago, someone kept this fire alive all night."
Idea:      care over a long time            Picture: one guard, the fire, the stars turn
Shot:      wide, low horizon                Previous shot: insert of hands (size changes: yes)
Planes:    sky .15 | hills .55 | guard + fire 1.0 | dark reeds 1.3
Move:      idle drift 12 px/s to the right, hold last 1.0 s
Acting:    f0-30 looks at fire, f36 blink, f50 head turns to the sound, f70 brows up
VFX/SFX:   fire loop / soft crackle; a twig snap at f48
Out:       fire glow becomes the sun of the next shot (match on shape, 0.8 s, whip curve)
Study:     study-075, 099, motion-10
```

### 9.6 Shot recipes

| Shot | Stack from back to front |
|---|---|
| Landscape with people | `bg` → far shapes `cam .25` → hills `.55` → ground + `person` `1` → dark `bush`/`boulder` `1.3` |
| Fire at night | `bg` → stone blocks → `person({rl:[...]})` → `fire` → dark front shape |
| Diagram | black-to-navy `bg` + faint grid → object → `leader` lines one after another → header bar |
| Timeline | board `bg` → bar grows from now to the past → `lens` medallions → `label` tags |
| Map | `mapFrame(land(...))` → `banner` opens → routes draw → site labels pop → `lens` opens to the next scene |
| Tissue | warm `bg` → `tissue` (cells + 3 wall bands) → `label` → state colours change |
| Isometric town | flat ground → paths along the grid → one list of `isoBox`, `mini`, `sheep`, `tree`, `pot`, sorted by x+y → slow diagonal pan (see `S.iso`) |

## 10. Critique brief

Give this section, the output video, 12+ output frames and the study frames to a **separate** agent that did not make the video.

> You did not make this work. Look for differences. Use only **pass / revise / unverified** for each line. Do not give scores or percentages. Mark a line *unverified* if you did not see evidence for it.

| Check | What to compare | Result |
|---|---|---|
| Construction | head, eye, limb sizes against section 4, with a ruler overlay | |
| No outlines, coloured shadows | 3 close-ups against study-213, 141, 411 | |
| Colour world | sample 6 colours per shot against the table in section 3 | |
| Density | count shape groups in 3 wide shots against study-047, 125, 176 | |
| Depth | at least three planes move at different speeds | |
| Motion curves | track one whip and one pop frame by frame against motion-05 and 07 | |
| Foot lock and grip | step through one walk cycle and one hand contact | |
| Transitions | in the story part, is at least 40% of the changes a transformation, not a plain cut? (Reference: 87 of 195 in CIV, 70 of 158 in NEP, 104 of 168 in DIE, ads included) | |
| Shot size | no two similar framings next to each other | |
| UI | label, banner and lens geometry against section 5 | |
| **Muted watch** | watch with no sound and write down the story. Does it match the script? | |
| **Audio only** | listen with no picture. Is it clear, does it flow, are there pauses? | |
| Sound discipline | list each sound effect and the visible event that causes it | |
| Originality | no channel name, logo, bird, sticker, sponsor card or copied reference frame | |
| Facts | each number and place in the script has a source | |
| YPP safety | points 1–5 of `references/ypp-safety.md` (repo root); give the critic that file too | |

Put reference and output **side by side** at the same shot size for at least six pairs (close-up, two-shot, wide, isometric or map, diagram, effect). Log each problem:

`[Source timestamp | Output timestamp / code line | Difference | Fix | Retest]`

Fix every *revise*, render again, and let the critic look again. Stop when no line says *revise*. Report the lines that are still *unverified*.

## 11. Evidence limits

**Measured**
- All 81,897 frames sampled at 30 fps (every second source frame, about ±1 source frame in time) for difference, colour histogram and brightness. Motion was tracked on every third sampled frame.
- Cuts, takes, loudness, silences and transcript timing for the whole length. Easing and pop timing on native 60 fps windows.
- Colours and box sizes on native 1080p frames.

**Looked at by eye:** every detected beat (524) through at least two frames, plus the motion strips and native close-ups. Not every single frame was viewed by a person or model.

**Weak points**
- Soft transitions come from a colour-layout threshold. Some slow morphs may be missed and some fast moves may be counted.
- The camera column in the shot list follows the *main tracked plane*. When a large character fills the frame, it follows the character.
- Proportions come from a few clear poses, ±0.02 D.
- Very dark or blurred shots could not be tracked.
- The transcript is machine-made.

**Not available [UNMEASURED]:** original fonts, software project files, music stems, exact layer counts, exact glow and blur settings, lens values (there is no real camera).

**Tested code:** all blocks of section 9 were run exactly as printed (17 scenes in headless Chromium, `audio.py` with a stand-in tone instead of a real voice). A separate critic agent compared an earlier version with the reference frames; its corrections to citations, legs, feet, rim light, foot slide, terrain, cells and town are included. The corrected version was checked again by eye against study-047, 213, 075, 025, 645, 125, 431 and 327, but not by a second independent critic. Not re-tested frame by frame: foot lock over a long walk.

**Known gaps:**
- The kit matches construction and colour well. It has less detail than the reference until you add props.
- No ready code for: visor POV, X-ray or thermal boy, immune cells, molecule characters, rack focus, camera shake, `geopandas` maps. Build them from sections 3–7 and the study frames.
- The skull is a simple front view; the reference often shows a three-quarter skull (study-140).
- The music pad and effects are plain synthesis, not the quality of the reference sound.

## Verified Lessons

Bugs that really happened while making films with this skill (4 films so far), their root cause, and the rule that fixed them. **Read this before writing code. After each new film, add its bugs here** (same columns; only bugs that were seen in rendered frames and fixed).

Status: **C** = fix confirmed by the separate critic agent. **S** = fix checked by the maker in new frames only.

### Film 1: "The Last Day of Pompeii" (62 s, 17 lessons)

| # | What was seen | Root cause | Exact rule | Status |
|---|---|---|---|---|
| 1 | A loaf jumped from the paddle into the oven in one frame | The body leans, so everything drawn inside the figure turned with it. The paddle sank below the oven sill and the loaf was swapped at a fixed time to hide it | Draw a held prop in **world space**: undo the lean around the hip (`rotate(-lean 0 -leg)`), and turn the hand targets the same way. Before an object changes owner, its world position must be the same in both drawings | C |
| 2 | Father and daughter ran "hand in hand", but the hands missed each other | Each hand had its own typed coordinates in its own body units | Choose **one world point** and convert it for both figures with `reach()` (below) | S |
| 3 | The torch elbow flipped up and down between frames | Two-bone IK has two solutions. The automatic choice changed when the target was near the line between them | For any raised or held arm set the elbow side yourself (`elb`), never leave it automatic | S |
| 4 | Legs were bowed while standing; arms formed loops | The two bones together were longer than the distance they had to span | Upper + lower bone = about 1.02 × the standing distance. In front view give the knees no sideways preference above ±0.4 | S |
| 5 | A walker's feet slid | Two figures of different size shared one ground speed | Drive the walk by **distance**: `phase = dx / (v × S × D)` with that figure's own D | C |
| 6 | Seated people in long gowns looked broken | A standing pose with a lower hip was used as "sitting" | Sitting needs its own drawing: skirt over the thighs, knee edge, shins, two feet on the floor | C |
| 7 | The bald man looked blindfolded from behind | The hair ring was one straight dark band with light strokes on it | Rear view of a bald head: U-shaped fringe, low in the middle, thin at the ears, no strokes on it | C |
| 8 | Frightened runners seemed to smile | The open profile mouth had a flat top edge for every emotion | Fear in profile: the mouth corner sits **lower** than the lip centre. Check each emotion in each view | S |
| 9 | Rim light on the wrong side; the torch glow bleached people | The rim direction had a fixed default, and the glow was drawn over the figures | Rim points **to** the light source, separately for each figure. Draw order: glow, then all people, then only the flame | S |
| 10 | A flat slab with a straight edge appeared inside the ash wave | One polygon was used as quick filling behind the round clouds | Never fill a soft mass with a polygon. Fill it with more circles, and keep them at least 300 px behind the front | C |
| 11 | Stones hung in the air; the rubble pile was a box that popped in | Debris started at a fixed point instead of on the breaking roof, and the pile had vertical sides | Start debris on the **current position** of the moving part, let it slide, then fall. A pile is a mound with height 0 at both ends and grows after the first stones land | S |
| 12 | The fallen ash was 1.5 m deep in one scene and gone in the next; one woman was in both halves of a split screen | Scenes were built one by one without a shared list | Before coding write a **continuity table**: per scene time, weather, ground level, who is where, what they carry | C |
| 13 | A crowd of "twelve thousand" was six people, then copies of the main cast | The extras reused main characters | A crowd needs 5+ own extras (cloth, hair, build, prop) on a smaller plane behind the action. Main cast appears once per shot | S |
| 14 | A banner showed as a bow-tie while opening | The point size was fixed, so at small widths the shape crossed itself | `n = min(h/2, w/2)` and draw nothing below 2% open. Test every interface part at 0, 5, 50 and 100% | S |
| 15 | People were as tall as the first floor windows | Figures and buildings were designed in separate tests | Put one figure beside one door and one window in the first test frame, before building scenes. Here the street had to grow ×1.6 and people shrink to ×0.8 | S |
| 16 | A shot began on an empty wall | Objects appeared row by row from a corner outside the zoomed camera | Reveal order starts **where the camera looks** (sort by distance from the frame centre) | S |
| 17 | The label came late and the footnote "not to scale" contradicted the ruler | Labels were timed to the word, and the note was too general | Name a place when it is first visible, then pulse it on the word. Say exactly what is not to scale. The object must end at its own mark | C |

### Film 2: "She Is the Spaceship" (60 s, 14 lessons)

| # | What was seen | Root cause | Exact rule | Status |
|---|---|---|---|---|
| 18 | Earth's land flooded the sea and flipped shape while turning | Points on the hidden side were pushed to the horizon, so outlines closed across the visible disc | Clip geography with a real projection: `d3.geoOrthographic().clipAngle(90)`. Never clamp points. Step through every frame of a spin | S |
| 19 | A zoom through a hole jumped to a much smaller hole | The next shot started already zoomed out | At the cut the hole must be larger than the frame (radius ≥ 1,102 px) and centred, with the inner picture at scale 1 | C |
| 20 | A zoom between two scales showed two different fingers | The same object was drawn twice, once per scale | Draw the linking object with **one function** and place it in both scenes. Only the background may dissolve | C |
| 21 | Black edges or a wall patch appeared while zooming out | A set was only as large as one frame | Sets used in a zoom or tilt extend at least one full frame on every side, with one continuous gradient | S |
| 22 | Blood tubes hung beside the arms | The overlay had its own typed coordinates | An overlay on a body uses the **solved joints** of the figure (`solve`), not new numbers | C |
| 23 | Red blush covered hair, wall and the whites of the eyes | The glow was laid over the finished figure | Skin effects go inside the head drawing: clipped to the face, under the eyes (`flush`) | S |
| 24 | The label said a fixed "−1% every month" and a third of the bone vanished | The script's careful word "can" was lost in the picture | Labels keep the script's limits ("up to", "without exercise"), and the amount shown must fit the number | C |
| 25 | The main small character was missing from the ending | The plan promised it, but nobody checked the plan at the end | Before the critic, compare every line of the plan with the frames: cast, markers and last shot | C |
| 26 | Food fell through a wall and stopped in the air | Each object had its own start point | Falling things come through the visible opening, spread out, land with a squash (0.2 s) and get a reaction | C |
| 27 | Suitcases hung from nothing; piston rods left their cylinders | Props were placed next to bodies without a joint | Every carried prop has a visible grip in a darker colour. A rod is longer than its full stroke and is drawn behind its sleeve | S |
| 28 | "38 trillion" was about 25 smiling bugs | One crowd layer with one expression | Crowds need three layers (100+ simple tiny ones, a middle row, a blurred front row), 5+ expressions and mixed gaze. The blurred row is drawn last | S |
| 29 | Light beams and warm light ended in straight edges | A single-colour rectangle or triangle was used as light | Light always fades to zero opacity at its far end and sits behind clouds and people | C |
| 30 | A pulse and an overlay started with a jump | The sine curve started at half strength | Pulses start and end at 0: `(1 - cos(x)) / 2` | S |
| 31 | The word filter did nothing, and a set of stills was black | The save command ended up inside a comment, and error output was hidden. The still tool went on after a page error | Never hide error output (`2>/dev/null`). Tools must stop with an error. Look at one result of every new step | S |

Also: speech recognition invents words in silence, so keep only times inside the real narration (done in `audio/words.py`). The engine once loaded only a fixed list of files in `rigs/`; now it loads all of them.

### Film 3: "Two Words Under the Sea" (60 s, 16 lessons)

| # | What was seen | Root cause | Exact rule | Status |
|---|---|---|---|---|
| 32 | Three extra fists on a rope while the real hands held nothing | Hands were painted on top of the scene instead of moving the figure's own hands | Never paint extra hands. Aim `hl`/`hr` at the prop and pass the prop as `held`, so it is drawn between the far and the near hand | C |
| 33 | The last emotional moment was 20 px high and lasted 0.3 s | The camera stayed wide and the fade began too early | The payoff gets its own close-up and at least 1 s of hold before the fade. Add time to the last scene if needed | C |
| 34 | A hook "caught" a cable without touching it; the cable jumped up in one frame | Hook and cable had separate positions | At the catch frame the cable already lies in the crook. After that the cable's height is computed from the hook, and the lift eases from 0 | C |
| 35 | Lisbon was in daylight at 22:04 | The globe had one fixed night side | Clock times and the globe must agree: `earth(...,night)` takes the longitude where the sun is setting | C |
| 36 | Lights travelling on a cable floated beside it | The lights used their own formula | Everything that travels on a line takes its position from that line: `qpath()` | C |
| 37 | Rain fell under water | Rain was drawn over the whole picture | Weather is drawn before the front water layer | C |
| 38 | A message bubble shrank in one place and the boat appeared in another | Two start points | When A turns into B, both share one position and one moment, and the burst starts there | C |
| 39 | A cable on the "ocean floor" hung in the water and had a loose end on the beach | The line was typed by hand and stopped early | Build it from the floor curve and run both ends into something (house, ground, frame edge) | S |
| 40 | Hammock ropes slid along the post | Both rope ends were inside the swinging group | The fixed end stays outside the moving group. Only the other end follows the swing | C |
| 41 | A smile was hidden by a moustache | One mouth size for every face | The key emotion must be readable in a small still. Use `beam` for faces with a moustache or beard | S |
| 42 | A crossfade showed two places at once | Two scales were dissolved | Place the finished small scene inside the next one (`scale(.06)` in the house front) and make one camera move | S |
| 43 | Zooming into a cable changed five threads into seven, in another colour | Two drawings of one object | Both sides of a zoom share count, colours and order from one constant | C |
| 44 | Letters flying one by one were unevenly spaced | Fixed step per letter | Use real letter widths, `x += width + gap` | C |
| 45 | A child fell asleep with an open laughing mouth | Only the eyes were animated | Change the mouth first, then close the eyes | S |
| 46 | A strongly tilted head showed a square neck | The neck did not follow the head | With a tilt over 25 degrees the neck is a round stroke from shirt to head (done in `rigs/body.js`) | S |
| 47 | Black page after two helpers got the same name; old stills looked like new ones | All files share one page, and old output was still in the folder | Run `compositor/check.sh` before every render. Delete old stills first | S |

### Film 4: "How Whales Live in the Ocean" (326 s, 17 lessons)

| # | What was seen | Root cause | Exact rule | Status |
|---|---|---|---|---|
| 48 | The music bed fought the voice (10.5 dB under it, but loud in the pauses) | The mixer ducked by 5 dB, so pauses jumped up | Keep the bed 8 to 9 dB under the voice and raise it only 1.5 dB in pauses; limiter at 0.78 keeps the true peak at -1.5 dBFS (done in `audio/mix.py`) | C |
| 49 | Every chapter began with a hard cut | `shots()` ignores the join of a scene's first shot | Set the change between scenes in `JOIN` in `compositor/timeline.js` | C |
| 50 | A squid was solid black | A colour string was passed where the function wanted a list | Look at a still of every new creature once, before it goes into a scene | S |
| 51 | A black line ran under the hills | The sky stopped above the lowest dip of the hills | The sky reaches below the lowest point of the land in front of it | S |
| 52 | A band ran along the tail and ended in a square step | A highlight band had full width to its last point | Taper every rim band to zero width where the body gets thin | C |
| 53 | The chapter badge and word covered the animal | One badge position for every chapter | Give each title card its own empty spot and check one frame of every card | C |
| 54 | A sound wave seemed to come from an eye that looked like a pot | The close-up had no skin around the eye, and the wave started there | A close-up keeps enough of the body to name the part. A wave starts at the organ that makes it | C |
| 55 | A heat exchanger read as DNA; a birth and an open mouth read as nothing | Diagrams were drawn without the body they belong to | Show the body part's outline first, then what is inside it. Draw a mouth or a birth as one connected animal | C |
| 56 | Labels said Week 1, 2 and 4, which the narration never said | Numbers were invented to fill a picture | A label holds only words and numbers from the script | C |
| 57 | Effects felt busy and late | A whoosh on every join, a pop on every label, footsteps on their own beat | Sound only for chapter changes and key names. Compute footsteps from the stride length and ground speed | C |
| 58 | A small far school of fish looked like dirt | Shapes of about 40 px in the background colour | A background creature is at least 60 px long and lighter than the water | S |
| 59 | Flat shots: one animal on a gradient | Open water has no ground to build depth from | Add distant mounds, a far school and near specks, each at its own speed, in every open-water shot | C |
| 60 | A whale seen from above looked like a pole with loose flukes | The tail stock was closed with its own outline over separate flukes | Parts that are one animal share one outline | C |
| 61 | Labelled gas bubbles piled into "CO2O2CO2" | Random start points and times | Repeated labelled objects get fixed lanes and evenly spaced phases, and stay off faces | C |
| 62 | Short labels could not be read | The label started on the word and the shot ended soon after | A label stays at least 1.5 s: start it earlier or let the shot run longer | C |
| 63 | The same side-view animal at the same size ran in two shots in a row | One drawing reused at its default | For the same subject, alternate a close-up and a small figure in a wide shot | C |
| 64 | Squid ink read as grapes stuck to the whale's nose | It was drawn as outlined circles in front | Ink, smoke and murk are soft glows without outlines, behind the subject | S |

### Process rules that found these bugs

1. Look at **every frame** of each hand contact, throw, hit and pose change. Lessons 3 and 14 were invisible in sheets with one frame per 10.
2. View stills at full size once per scene. Lessons 8 and 9 were found that way, not in small sheets.
3. Run the glitch scan on the final video: list single frames that differ from both neighbours much more than the neighbours differ from each other. Planned camera shake will also be listed.
4. After fixing, send the same critic agent back with "retest your findings, then look for new bugs caused by the fixes". The second pass found two bugs that the first fixes had made.
5. Take real word times first. All scene times come from the measured voice files.
6. Send the user a preview as soon as the first full film is rendered and you have looked at it. The critic rounds take longer, so do not keep the user waiting for them.
7. Tell the critic what you changed, but have it check each item in the film itself. Each round found faults that stills had missed.

### Helper code

(Both are ready to use in `engine/rigs/body.js` and `engine/compositor/pops.py`.)

```javascript
// D = S * head size of the figure, leg = its hip height in D. Undoes scale, flip and lean.
const reach=({x,y,D,leg,lean=0,flip=1},wx,wy)=>{const X=(wx-x)*flip/D,Y=(wy-y)/D+leg,a=-lean*Math.PI/180;
  return[X*Math.cos(a)-Y*Math.sin(a),X*Math.sin(a)+Y*Math.cos(a)-leg]};
```

```text
glitch scan on small grey frames x[i]:  a=|x[i]-x[i-1]|, b=|x[i+1]-x[i]|, c=|x[i+1]-x[i-1]|  (means)
report i when min(a,b) > 6 and c < 0.4*min(a,b)
```

