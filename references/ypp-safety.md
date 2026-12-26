# YPP Visual & Audio Safety Checklist

For every project, on every channel and in every visual style. It covers visuals, animation, SFX and BGM. Follow the points in this order. If a style guide suggests something that conflicts with a point here, this checklist wins.

1. **PRE-PLAN — Owned IP & Clean Licensing Only:** Use only original/generated visuals and verified public-domain, CC0, or CC-BY images, SFX, and BGM (logged in `credits.txt`). Explicitly ban third-party downloaded clips and borrowed copyrighted IP—such as manhwa/manga panels, anime/movie frames, or recognizable franchise characters/art—even when cropped, filtered, or redrawn.
2. **PRE-PLAN — Whole-Channel Visual, Pacing & Music Variety (No Photocopier Feel):** Keep the channel's visual style consistent, but vary the opening visual staging, scene compositions, visual beat order/pacing, visual devices, and BGM mood/tracks across every episode. Never lock one viral video's exact visual sequence as a permanent template, and never ship early "test/calibration" uploads with identical templates to a live channel (reviewers audit the entire catalog, not just the latest video). Log a 1-line **Visual Layout Fingerprint** per project (opening shot, beat structure, primary palette/set) so the whole channel—not just the last 5 videos—stays visibly distinct.
3. **BUILD — No Static AI Slideshow Trap:** Avoid repetitive static AI stills; keep purposeful motion, varied staging, and visual beats directly explaining what is spoken (no filler loops or generic template cards).
4. **BUILD — No Fake-Expert Host Designs:** Never dress or label an on-screen host/character as a licensed doctor, therapist, lawyer, or financial advisor—frame visually as a narrator, researcher, or storyteller.
5. **QC — TV-First Readability:** Keep on-screen text, dates, numbers, maps, and diagrams clean, high-contrast, and readable full-screen on a TV.
6. **DELIVERY — Realism Flag (`Altered/Synthetic Content`):** If a video uses photorealistic AI scenes of real-looking people, events, or disasters, flag it clearly in the final delivery note so I tick YouTube's Altered/Synthetic Content box on upload (2D/stylized animation does not need it).
7. **ARCHIVE — Appeal-Ready Production Proof:** Never delete project source files (story bible, shot plan, asset map, scene/timeline code, render configs, `credits.txt`). Add a short `ypp-proof.md` per project listing the production date, what is original/unique (custom scenes, animation timeline, layout fingerprint), and source attributions so a human-made editing appeal can be recorded in 30 seconds if YPP ever flags the channel.

## Formats

**Visual Layout Fingerprint** (one line, in `PLAN.md` and `ypp-proof.md`):

`Channel | Video | Opening shot | Beat structure | Palette/set | BGM mood`

Before planning, compare with the fingerprints of all earlier videos on the same channel. If they are not in this repo, ask the user for them, and say so in the delivery note if the comparison could not be made.

**`credits.txt`** (one line per outside image, sound, music track, font or map source; if there are none, write "No outside assets"):

`File | Source URL | Author | License | Where used`

**`ypp-proof.md`** (short, one per project):

- Production date
- Visual Layout Fingerprint
- What is original: custom scenes, cast, animation timeline
- Source attributions (from `credits.txt`)
- Where the files are: story bible, shot plan, asset map, scene/timeline code, render configs

## Repo notes

- **Code only stays.** This checklist never loosens the repo's own rules. If they ban AI-generated images and videos, that ban still applies.
- **CC-BY needs visible credit.** Put a ready-to-paste credits block for the video description in the delivery note. Viewers never see `credits.txt`.
- **AI-generated music** must also be flagged in the delivery note, even in a 2D video. YouTube lists it as content to disclose. The upload setting is now called "AI use" (checked December 2026).
- **Save the project.** Cloud sessions are temporary, so the source must be committed or inside the delivered ZIP before the work counts as finished.
