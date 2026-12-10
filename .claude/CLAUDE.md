# YouTube workflow (channel @shkaff-w8i)

The user runs an animated "What If" channel. For any YouTube task, use the installed skills:

- `/yt-script` — every new script. Score hooks with `hookscore.py`; ship only hooks rated STRONG.
- `/yt-package` — title + thumbnail as one pairing (`title.py`). Thumbnail text must NOT repeat the title.
- `/yt-seo`, `/yt-chapters` — description, tags, timecodes.
- `/yt-retention` — read Studio retention CSV exports.
- `/yt-viral` — niche research; `/yt-audit` — channel review; `/yt-comment`, `/yt-shorts`, `/yt-plan`, `/yt-edit`.
- `/youtube` — broader strategy (claude-youtube).

Voice profile: `.claude/youtube/voice.md`. Read `.claude/youtube/notes.md` (past results, topic ideas, open decisions) before any YouTube task. At session start copy it to `~/.claude/youtube/voice.md`
(`mkdir -p ~/.claude/youtube && cp .claude/youtube/voice.md ~/.claude/youtube/`).

Video style (CURRENT, chosen by the user: the "$1 every blink" video style). Look at
`.claude/youtube/style_reference.jpg` (frames from that video) before drawing anything.
- Flat 2D vector, soft gradients, bright pastel colors, clean shapes, no outlines on backgrounds,
  16:9 1920x1080, 30 fps. Never mix 2D and 3D. UPDATE 2026-12-10: 3D dropped by the user - use ONLY this 2D style ("убери этот 3D"). NEXT VIDEO ("Infinity you can control"): use the competitor style from https://youtu.be/aApWVPRd-AA instead - white sphere heads with black outlines, thick black outlines on everything; full brief in notes.md.
- Characters: stickman style - big round glossy black head with big white cartoon eyes and mouth,
  hoodie body, thin black stick arms and legs, small shoes. Zap: yellow lightning tuft, one yellow
  brow, teal hoodie with "?". Others differ by hoodie color, cap, hair, glasses, grey hair when old.
- Many locations (bedroom, street with pastel houses, corner store, school hallway with lockers,
  classroom, backyard, kitchen, porch at sunset, city), wide shots with small characters mixed with
  close-ups; navy "blueprint" explainer screens (big eye, clock, counters).
- HUD: top-left time label (DAY 1, YEAR 10...), top-right money counter (+ price line).
- Subtitles: bold white uppercase captions at the bottom, current word highlighted yellow.
- Pop-up text badges (red/white pill badges, "x40", price tags), physics motion: gravity, bounce,
  squash and stretch, anticipation; bills flutter down and land.
- Code: `.claude/skills/zap-video/pipeline/` (kit.js characters/money/HUD/subtitles, bg.js, bg2.js
  backgrounds, shots.js shot list, r3.js render). Copy it for every new video and reuse helpers.
Voiceover: ONLY Gemini TTS (gemini-3.8-flash-tts first, then 3.1-flash-tts-preview / 2.5-flash; 10 req/day per model, key in env var GEMINI_API_KEY, header
x-goog-api-key, environment "freellmapi-voice"). Voices: narrator Charon, Zap Puck, Mom Kore, old Zap Gacrux, best friend Leo Achird, bully Algenib,
reporter Aoede, old lady Sulafat, shop owner Orus (map in `pipeline/tts_gem.py`). Batch many lines
per request to stay inside the free daily limit. Kokoro only as fallback if Gemini fails.
Thumbnails: competitor style (glossy illustrated, huge white/yellow text) generated as an image.
Answer the user in short, plain Russian.

Coding tasks: use the `ponytail` skill (full level) by default: smallest complete change, name what was skipped.
Advisor (Opus) sees the whole transcript on every call, so call it only twice per big task: once before the approach, once before done. Skip it on small tasks. Start a fresh session per video or task.
