# Instructions for the AI

This repo makes videos in the Kurzgesagt style. The user will often send only a script, an audio file or a topic, with no other instructions. Treat that as: **make a new video from it**. Do not ask for a longer prompt. A question about the repo is only a question: answer it and do not start a video.

Before writing code, read `README.md`, `PROMPT.md`, `kurzgesagt_style/SKILL.md`, `kurzgesagt_style/engine/README.md` and `references/ypp-safety.md`, then follow "Rules that always apply" and "Steps for the AI" in `README.md`.

Fill the gaps yourself:

- **Audio given:** the video is as long as the audio. Use it as it is, with `audio/own_voice.py`. If there is no script, get the words from the audio.
- **Only a script:** use the built-in voice (`audio/voice.py`). The length follows the script.
- **Only a topic:** write the script too, about 60 seconds long.
- **Always:** 1920x1080, 30 fps, new cast and new scenes, an independent critic, the YPP checklist followed, then the MP4 and the source ZIP.
