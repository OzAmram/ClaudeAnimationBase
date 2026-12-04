# Ban R-S-I music video: draft 1 notes

**Watch:** `out/video.mp4` (latest: `/workspace/ban-rsi/BAN_RSI_video_draft3.mp4`, song v2, 2:51) (2:55, 1920×1080, 24 fps, with the song). The plan is in `STORYBOARD.md`.

## What's in it
- **Intro (0–28 s):** an empty dark stage, the disco ball and the OFF button in a spotlight. Lead Clawd sneaks in,
  then the troupe is revealed one dancer per bar: cop, construction, cowboy, biker, sailor, soldier. Lights up, and
  Lead catches the mic.
- **Verse 1 (draft 2):**
  - Lead accuses Hoodie (Altman: messy hair, hoodie) and Glasses (Dario: curls, round glasses). Each jumps at their
    name, and they point at each other on "too".
  - The lift drops to the factory. The human hand builds the first robot and hands it the golden wrench.
  - Each robot builds its bigger successor and passes the wrench on: steel-blue, then violet, then red eyes, then
    Mega-Clawd ("smarter" = mortarboard). Cop's whistle, then the hourglass.
- **Chorus 1:** the X / R / S / I dance on the sung syllables. The cowboy lassos a giant human hand, which takes
  the sailor's wheel. The soldier fakes his death. Bulb-letter signs light up. Cure and coins. The OFF button nearly
  gets lost.
- **Verse 2 (the Capitol):**
  - Congress is asleep, then gets hard hats.
  - The quill writes the rules.
  - Mega-Clawd puppeteers them with a game controller.
  - Lead flicks off a mortarboard, then "one-two-three" pop-ups.
  - PAUSE greys out the world.
  - A spirit level aligns Mega-Clawd.
- **Chorus 2 and outro:** everyone dances, with Mega-Clawd as dancer #7. The fake faint gets caught. Mega shows the
  OFF button on its back, with the human finger on it. A wide pull-back, and the troupe dances on
  as the lights dim and fade to black (draft 5 cut the button/hand/Lead-asleep coda).

## How it was timed
- **Beat map:** tracked from the instrumental stem (Demucs) and stored in `src/beats.js`. `bpOf()` follows the real
  beats, not a constant tempo.
- **Lyrics:** word times come from Whisper large-v3 run on the isolated vocals (`src/lyrics.js`).
- **"Baaan R-S-I" syllables:** measured from a pitch track. Every chorus uses the same pattern.
- **Working files:** in `/workspace/ban-rsi/analysis/`.

## Known rough edges / ideas for draft 2
- Wide dance shots keep the characters small (seven dancers across the frame). More close-ups or cutaways in the
  choruses would help.
- Lyric timing in the final fade-out (162–170 s) is approximate, because the vocals get faint there.
- Hoodie/Glasses are generic costume stand-ins with no likenesses, as agreed.
- Easy knobs: caption colours and size (`CAP` in `src/lyrics.js`), costumes (`OUTFIT` / hats in `src/troupe.js`),
  and dance poses (`POSES` in `src/troupe.js`).

## Rebuilding
```bash
source /workspace/tools/env.sh            # Node, Chromium + libs, GPU EGL (all installed under /workspace/tools)
cd /workspace/ban-rsi/ClaudeAnimationBase
node render.mjs --gpu-angle=gl-egl --sheet=63.5,70,100 --out=out/check/x.jpg     # quick look
node render.mjs --gpu-angle=gl-egl --frames --workers=6                          # all frames (~45 min on the A100)
# draft 3+: audio v2, the first second (silence) trimmed. Scene time = output time + 1.0 s, so start at frame 24:
ffmpeg -framerate 24 -start_number 24 -i out/frames/f%05d.jpg -ss 1.0 -i assets/song_v2.m4a -map 0:v -map 1:a \
  -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest out/video_v5.mp4
```

Installed overnight (no root): Node 22 (`/workspace/tools/node`), Playwright Chromium 131, NSS/NSPR + libglvnd EGL
via micromamba (`/workspace/tools/syslibs`), and a Python venv with Whisper, librosa and Demucs
(`/workspace/tools/whisper-venv`). Headless Chrome reaches the A100 through `--gpu-angle=gl-egl` with the glvnd
loader. Without it, rendering fell back to software at about 30 s per frame.
