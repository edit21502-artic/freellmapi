---
name: zap-video
description: Make a complete "What If" animated YouTube video for the @shkaff-w8i channel (hero Zap) from one idea or from nothing - topic research, script, Gemini voiceover, 2D animation render, sound mix, thumbnail, title, description, tags, chapters. Use whenever the user asks to "make a video", "сделай ролик/видео", "новый ролик", "сделай всё", or names a What If topic for the channel.
---

# zap-video

One command, whole video. This skill is an ORCHESTRATOR: each stage calls a skill the user already
installed. Do not re-invent what those skills do - invoke them.

Reply to the user in short, plain Russian. Video content (voice, text on screen, title) is English,
audience: kids and teens in the US.

## Stage 0 - setup (every session)

- `mkdir -p ~/.claude/youtube && cp .claude/youtube/voice.md ~/.claude/youtube/`
- Work dir: `<scratchpad>/<slug>/`. Copy `pipeline/*` from this skill into it as the starting point
  (it is the proven pipeline of the "$1 every blink" video, 8:47).
- Read project `.claude/CLAUDE.md` for the CURRENT style rule (style may change - CLAUDE.md wins).

## Stage 1 - topic (skip if the user gave one)

1. `/yt-viral` - what beats its channel median in the What If niche right now.
2. `brainstorming` - give the user 5 ideas in Russian, one line each, with the outlier evidence.
   Wait for a pick. Never ship Shorts - the user does not want them.

## Stage 2 - script

`/yt-script` with the chosen idea, target 8.5-9.5 min (~1300-1450 words at 150 wpm).

- 5 hooks through `hookscore.py`, ship only STRONG. Hook = question the viewer cannot close.
- No lull after the hook: the 0:15-0:45 turn must start the story immediately (past retention drop
  was at 0:27-0:42).
- A question to the viewer every ~90 s ("guess in the comments"), escalation every section,
  a twist + cliffhanger ending.
- Format exactly like `pipeline/script.md`: `## sNN name`, lines `X: text`, `[ON SCREEN: ...]`.
  Speaker letters map to voices in `tts_gem.py` (N Charon, Z Puck, M Kore, O Gacrux, L Achird,
  B Algenib, R Aoede, K Sulafat, C Orus). Add new letters there if needed.

Then run `humanizer` on the spoken lines so the narration sounds like a person, not AI
(keep every fact, name and number).

## Stage 3 - voiceover (Gemini TTS only)

`python3 tts_gem.py plan` then `run all`. Key is env `GEMINI_API_KEY`, header `x-goog-api-key`,
environment "freellmapi-voice". Model `gemini-3.1-flash-tts-preview` (2.5 quotas are spent; free
tier ~10 requests/day/model) - batch many lines per request, 2 speakers per request. On 429 switch
`TTS_MODEL`. Kokoro only if Gemini fails completely. NEVER ElevenLabs credits.

## Stage 4 - timing

`align2.py` (faster-whisper small.en, venv `<scratchpad>/wv`) -> clips + words.json;
`timeline.py` -> timeline.json + voice.wav. Put dramatic pauses in `EXTRA` after hooks/twists.

## Stage 5 - animation

`shots.js` = one shot per script beat, 5-7 s each, wide shots with small characters mixed with
close-ups, many locations, bottom captions with the current word in yellow (like the blink video), physics motion (gravity, squash and
stretch, anticipation). Reuse helpers in `kit.js` / `bg.js` / `bg2.js`; add new backgrounds to a new
`bgN.js`. Style rules are in CLAUDE.md (the "$1 every blink" style, reference `.claude/youtube/style_reference.jpg`).
Check stills BEFORE the full render: `node r3.js stills t1,t2,...` and look at every one. If
anything looks like scribbles, characters clip, text overflows - fix and re-check.
Render: 4 parallel parts `node r3.js video FROM TO 30 partN.mp4`, then ffmpeg concat with mix.wav.

## Stage 6 - sound

`node events.js` -> events.json; `python3 sfx.py` -> mix.wav (music bed + sfx + voice).

## Stage 7 - quality gate (`verification-before-completion`)

Extract a contact sheet (1 frame / 10 s) and LOOK at it; check duration > 8 min, audio in sync,
no black frames. If a part is weak, redo it - do not ship "good enough".

## Stage 8 - packaging

- `prompt-master` -> image prompt for the thumbnail (competitor style: glossy illustrated, huge
  white/yellow 2-3 word text, characters in the channel's stickman style). Generate with Figma
  `generate_image` (Gemini image quota is 0). Keep it non-sexualized - young audience.
- `/yt-package` (`title.py`): thumbnail text must NOT repeat the title.
- `/yt-seo` description + tags, `/yt-chapters` from timeline.json, `humanizer` pass on the description, pinned comment with a question.
- Save all to `youtube.txt`.

## Deliver

Send with SendUserFile: the mp4 (and a small preview copy), thumbnail jpg, youtube.txt.
End with one Russian line: what was made and the one thing to check before upload.
