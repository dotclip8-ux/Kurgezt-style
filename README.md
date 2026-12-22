# Kurgezt-style

Everything needed to make new videos in this style.

| Folder | What is inside |
|---|---|
| `kurzgesagt_style/SKILL.md` | the style rules and 47 Verified Lessons |
| `kurzgesagt_style/engine/` | the newest code for drawing, motion, sound and rendering |
| `kurzgesagt_style/refs/` | study frames, shot list and transcript |
| `films/` | three finished films, each with its video and full source |

## Make a new video

Give the AI this repo, your script and your audio, then say:

> Read README.md, kurzgesagt_style/SKILL.md and kurzgesagt_style/engine/README.md. Make a new video from my script and audio.

## Steps for the AI

1. Copy `kurzgesagt_style/engine/` to `videos/<name>/` and work only in that copy.
2. Install the packages listed in `engine/README.md`. The voice model is only needed when there is no recorded audio.
3. Audio first. Put the user's files in `videos/<name>/voice_in/` (the originals stay untouched there) and run one of these, then `python audio/words.py` (English):
   - `python audio/own_voice.py voice_in/s01.wav voice_in/s02.wav ...` for one file per scene
   - `python audio/own_voice.py voice_in/narration.mp3 0 12.5 20.1` for one long file and the second where each scene starts
   - Without audio: write the script in `audio/voice.py` and run it.
4. Write `PLAN.md`, then design a **new cast, new sets and new scenes**. Do not copy anything from `films/`, `sets_examples/` or `refs/` into the video.
5. Use the code in `engine/`, not the simpler code printed in `SKILL.md`. Follow every rule in Verified Lessons.
6. Build and check: `bash compositor/check.sh`, stills, full render, sound, film. The commands are in `engine/README.md`.
7. Review the film with a separate critic (`SKILL.md`, section 10), fix what it finds, and review again.
8. Add each new bug, its cause and its exact fix to Verified Lessons, and put shared code upgrades back into `kurzgesagt_style/engine/`.

Keep this repo private: the pictures in `refs/` come from Kurzgesagt videos.
