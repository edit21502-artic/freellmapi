# Channel notes (carried over from earlier chats)

## What we learned

- PAUSE video: CTR 5.2%, 93% traffic from recommendations, retention collapses at 0:27-0:42 right
  after the hook. Fix: start the story immediately after the hook, no explaining lull.
- Why viewers leave: animation simpler than competitors, lull after hook, AI voice, new channel.
- User does NOT want Shorts ("не дают просмотров").
- Thumbnails: competitor style (glossy, huge white/yellow 2-3 word text), all characters in our
  stickman style, never sexualized (young audience). Made via Figma generate_image.

## Niche research (yt-viral)

Outliers vs channel median: "Nobody Could Lie Except You" 69x, "Rewind Time" 26x,
"$1 per time unit" videos 17-20x, crush/romance angles 6-14x.

## Next topic ideas (user has not picked yet)

1. What If Your Crush Could Hear Your Thoughts?
2. What If Everyone Lost Their Memory Except You?
3. What If You Got $1 Every Time Someone Said Your Name?
4. What If You Had Infinite Luck for 24 Hours?
5. What If Every Mistake You Made Undid Itself?

## Done videos

- "What If You Got $1 Every Time You Blinked?" v2 (8:47): money falls on the ground, town,
  school, inflation, Germany 1923, year 50, gold-coin cliffhanger. Thumbnail text "$16,000 A DAY".
  Pipeline saved in `.claude/skills/zap-video/pipeline/`.

## Style question still open

A 3D "Raph Explores" style test was made (files in `.claude/youtube/raph/`) (three.js, white sphere heads, felt badges, DOF). User has
not decided whether to switch. User decided: keep the "$1 every blink" 2D style for now (see CLAUDE.md).

## Tech

- Gemini TTS: use gemini-3.1-flash-tts-preview (2.5 quotas spent). ~10 requests/day/model.
- Gemini can "watch" a YouTube URL (fileData fileUri, model gemini-3.5-flash) - yt-dlp single-video
  download is blocked by bot check, do not bypass.
- Environment: freellmapi-voice. Branch: claude/claude-rc-6zgyfp.

## Archive
`.claude/youtube/archive/`: blink v2 data (lines, words, timeline, events, youtube.txt), blink v1
script + titles, hook drafts, yt-viral competitor data. Videos and thumbnails are NOT in git.

## Video: What If Your Crush Could Hear Your Thoughts? (2026-12-01)
- 9:14, Gemini TTS voices, shots changed every 2-4 s (checker chk.js, max 4.05 s).
- Thumbnail "SHE HEARD THAT", title pairing 84/100. Files: `.claude/youtube/videos/crush/`.
- To track: CTR and 30 s retention vs the zombie video; pinned comment asks for part 2 ideas.
