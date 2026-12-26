# Kurgezt-style

Everything needed to make new videos in this style.

| Folder | What is inside |
|---|---|
| `kurzgesagt_style/SKILL.md` | the style rules and 64 Verified Lessons |
| `kurzgesagt_style/engine/` | the newest code for drawing, motion, sound and rendering |
| `kurzgesagt_style/refs/` | study frames, shot list and transcript |
| `PROMPT.md` | the full, detailed video prompt |
| `references/ypp-safety.md` | the YPP safety checklist for every channel and style |
| `films/` | three finished films, each with its video and full source |

## Make a new video

Open this repo with the AI and send your script, your audio or just a topic. `CLAUDE.md` and `GEMINI.md` tell it what to do.

If the AI does not start by itself, say:

> Read README.md, kurzgesagt_style/SKILL.md and kurzgesagt_style/engine/README.md. Make a new video about [topic], [duration]. My script and audio are attached.

## Rules that always apply

- **Study first.** Read `SKILL.md` and look at **all** study images in `refs/` before writing any code.
- **Code only.** Never use AI-generated images or videos, reference frames or screenshots in the video.
- **Natural voice.** Never speed up or slow down the voice to fit (no `atempo`). Scene times come from the real audio lengths, measured with `ffprobe`.
- **True 30 fps.** Every frame is drawn separately. Never repeat frames to fake a higher frame rate.
- **Real characters.** Separate drawings for front, three-quarter, profile and rear views. No stick figures and no still pictures posing as animation.
- **Honest review.** A separate critic grades with pass / revise / unverified only, with exact times. Fix, then review again.
- **Deliver two files:** the finished MP4 and a ZIP with the full editable source code.
- **YPP safety.** Follow `references/ypp-safety.md` in every project, from planning to archive.

The full version of these rules is in `PROMPT.md`.

## Steps for the AI

1. Copy `kurzgesagt_style/engine/` to `videos/<name>/` and work only in that copy.
2. Install the packages listed in `engine/README.md`. The voice model is only needed when there is no recorded audio.
3. Audio first. Put the user's files in `videos/<name>/voice_in/` (the originals stay untouched there) and run one of these, then `python audio/words.py` (English):
   - `python audio/own_voice.py voice_in/s01.wav voice_in/s02.wav ...` for one file per scene
   - `python audio/own_voice.py voice_in/narration.mp3 0 12.5 20.1` for one long file and the second where each scene starts
   - Without audio: write the script in `audio/voice.py` and run it.
4. Compare with the channel's earlier Visual Layout Fingerprints (`references/ypp-safety.md`). Write `PLAN.md` with the new fingerprint, then design a **new cast, new sets and new scenes**. Do not copy anything from `films/`, `sets_examples/` or `refs/` into the video.
5. Use the code in `engine/`, not the simpler code printed in `SKILL.md`. Follow every rule in Verified Lessons.
6. Build and check: `bash compositor/check.sh`, stills, full render, sound, film. The commands are in `engine/README.md`. Send the user this first film as a preview before the critic starts.
7. Review the film with a separate critic (`SKILL.md`, section 10), fix what it finds, and review again. Then export the MP4 and the source ZIP. The ZIP includes `credits.txt` and `ypp-proof.md`. The delivery note says whether YouTube's Altered/Synthetic Content box must be ticked.
8. Add each new bug, its cause and its exact fix to Verified Lessons, and put shared code upgrades back into `kurzgesagt_style/engine/`.

Keep this repo private: the pictures in `refs/` come from Kurzgesagt videos.
