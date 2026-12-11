# Channel notes (carried over from earlier chats)

## What we learned

- PAUSE video: CTR 5.2%, 93% traffic from recommendations, retention collapses at 0:27-0:42 right
  after the hook. Fix: start the story immediately after the hook, no explaining lull.
- Why viewers leave: animation simpler than competitors, lull after hook, AI voice, new channel.
- User does NOT want Shorts ("не дают просмотров").
- Thumbnails: competitor style (glossy, huge white/yellow 2-3 word text), all characters in our
  stickman style, never sexualized (young audience). Made via Figma generate_image.

## Analytics 2026-12-03 (28 days, 17 videos since 2026-11-09, ~1/day)

- ~2,500 views, 65,151 impressions, CTR 3.48%, avg view 1:45 (21.9%), +20 subs, ~90% recommendations.
- Over half leave by 0:40: intro = spoiler teaser, then title recap, then dry "rules" list, action only after.
- Comments: stories good, AI thumbnails look templated; simpler clear thumbnails got CTR ~5.8%.
- Returning viewers: 18 of 2,448 new (0.73%). Videos have no link to each other at the end.
- Goal: slower pace (quality over daily), strong first 30 s, better thumbnails, series hooks.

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

- "What If Your IQ DOUBLED Every Night?" (8:09, made 2026-11-30): IQ doubles each night, school
  test in 4 s, Brock "physics" bonk, Mom's taxes, news + talk show, chicken joke callback, real
  fact (brain = 2% of weight, ~20% of energy), losing Leo, day-30 energy limit, reset machine,
  twist: Leo's IQ 200 -> part 2 "Leo's turn". Hook scored 86 STRONG. Thumbnail "IQ / 52 MILLION".
  Sources in `.claude/youtube/archive/iq_doubled/` (bg3.js has garage, machine, TV studio, phone,
  brain, graph, chicken/penguin/dog/robot/cat props; popText override keeps labels on screen).
  Research behind the topic (Nov 2026): "Born With Infinite IQ" 1.76M in 2 weeks, IFOLOGY "Stop
  Time" 846k, DOOMPERK "Rates You 1 to 10" 658k, "IQ Doubled Every Day" 147k in 6 days.

- "What If You Got $1 Every Time You Blinked?" v2 (8:47): money falls on the ground, town,
  school, inflation, Germany 1923, year 50, gold-coin cliffhanger. Thumbnail text "$16,000 A DAY".
  Pipeline saved in `.claude/skills/zap-video/pipeline/`.

## Style question still open

A 3D "Raph Explores" style test was made (files in `.claude/youtube/raph/`) (three.js, white sphere heads, felt badges, DOF). User has
not decided whether to switch. User decided: keep the "$1 every blink" 2D style for now (see CLAUDE.md).

## Tech

- Gemini TTS: free tier = 10 requests/day PER MODEL. Models: gemini-3.8-flash-tts (best, used for
  the IQ video), gemini-3.8-flash-lite-tts, gemini-3.1-flash-tts-preview, gemini-2.5-flash-preview-tts.
  3.8 needs `speechMetadata.speaker` on every text part and no systemInstruction (tts_gem.py handles
  it: `TTS_MODEL=gemini-3.8-flash-tts`). 2.5 multi-speaker once returned 4 min of garbage after
  1 min of speech - always transcribe a batch with whisper before aligning.
- ElevenLabs credits: the IQ video used 1,800 credits for two music beds (music_play/emo, before the
  "no ElevenLabs" rule was seen). Do not spend more without asking.
- Gemini can "watch" a YouTube URL (fileData fileUri, model gemini-3.5-flash) - yt-dlp single-video
  download is blocked by bot check, do not bypass.
- Environment: freellmapi-voice. Branch with all skills: claude/kind-ride-tp45re (not yet in main).

## Archive

`.claude/youtube/archive/`: blink v2 data (lines, words, timeline, events, youtube.txt), blink v1
script + titles, hook drafts, yt-viral competitor data. Videos and thumbnails are NOT in git.

## Video: What If You Were Born With Infinite Luck? (8:08)

- v2 готов (все 98 строк озвучены Gemini 3.8). Код и сценарий: `.claude/youtube/archive/luck/`.
- Обложка: Zap + clover + молния мимо + грустный Лео, текст "1000 WINS" (thumb3.jpg). Zap на ней с растрёпанными волосами, не с жёлтым хохолком.
- Открыто: косметика (вывеска "TO THE MOON" на HUD в 12 лет, стол в quiz-кадре), реальные результаты после публикации.

## Video: What If You Were the Last Man on Earth? (8:21)

- Готово: озвучка Gemini, анимация, микс, обложка "THEY FOUND HIM", youtube.txt. Код/сценарий: `.claude/youtube/archive/last_man/`. Видео mp4 не в git.
- Zap 22 года, "women", вымышленные звёзды (Luna Starr), без парней после "bam" кроме твиста с Leo. Рейтинг PG.
- Исследование: премиса сама не тянет (архив: "Only Man on an Island of 100 Amazons" 986k, но "Last Guy on Earth" ~1 просмотр). Работают упаковка, конкретное число (4 billion) и эскалация.
- Открыто: косметика (пустые пятна на карте "gray building", "NO" над окном кухни, опрос в строке 38 показывает 2 женщин, Zap теряется в плотной толпе в строках 18 и 39). Humanizer на озвучку не гонялся.
- Урок: хук обещает "before something worse showed up", но ничего хуже в видео не приходит. В следующем сценарии каждое обещание хука должно закрываться в теле.
- Архив last_man теперь содержит весь код для пересборки (bg\*, kit, r3, events, words, tts_gem). Нет wav/mp4/кадров.

- Last Man: auto camera cuts every 2-4 s added in index.html renderAt (segments per shot, alternating punch-in/wide). Nit: punch-ins can crop pop text at frame edges.

## Video: What If Your Crush Could Hear Your Thoughts? (В РАБОТЕ, 2026-12-06)

- Готово: сценарий (15 секций, ~1100 слов), хук WORKABLE 68 (раньше ошибочно 92; нужно >=72). Код: `.claude/youtube/archive/crush/` (script.md, tts_gem.py с новой героиней Mia = "A", голос Aoede).
- Озвучка: сделаны nz0, nz1, nz2 (Narrator+Zap). Осталось: nz3, ab (Mia+Brock), ml (Mom+Leo), cn (учитель). Лимит Gemini TTS на 2026-12-06 исчерпан по ВСЕМ моделям (3.8, 3.1, lite, 2.5). Повторить на следующий день: `TTS_MODEL=gemini-3.8-flash-tts python3 tts_gem.py run all` (готовые wav пропускаются).
- Риск: ~1100 слов даст около 7.5 мин, нужно дотянуть до 8+ (паузы или 1-2 добавленные сцены).
- Дальше: align2, timeline, анимация (новые фоны: коридор, столовая, крыша, класс), звук, обложка, youtube.txt.

## Аудит 2026-12-06 (скриншоты Studio)

- Last Man: среднее 2:03 (24,9%), до 0:30 доходят 61% (норма). Invisible ("LOST FOREVER", 43 ч): среднее 1:20 (16%), до 0:30 только 44% (ниже нормы), 183 просмотра за 48 ч.
- Главная правка: первые 30 секунд (только хук + первая сцена, без пересказа названия и правил).
- Решение пользователя: можно переходить на 3D (Raph), потом улучшать. CLAUDE.md обновлён.

## 2026-12-10: 3D отменён

- Пользователь: "убери этот 3D". Только 2D стиль "$1 every blink". Файлы raph/ не использовать.

## Video: What If You Trained With Goku for 10 Years? (В РАБОТЕ, 2026-12-10)

- Запрос: 16 мин, 2D. Zap видит Гоку (качок) против монстров, просится в ученики, тяжело в первые дни,
  Гоку подбадривает, гравитационная камера, встречи с Вегетой, Транксом, Пикколо, Гоханом, Курилином,
  через 10 лет сила > 50 млн (уровень Курилина), финальный бой с Гоку, Зап проигрывает.
- HUD справа: POWER LEVEL вместо денег. Файлы: `.claude/youtube/archive/goku/`.
- Риск: персонажи Dragon Ball под авторским правом; рисуем в своём стикмен-стиле, без аниме-звука, без "Dragon Ball" в названии.
- Сделано: сценарий 28 сцен (~2540 слов), хук 84 STRONG, озвучка Gemini (3.8: N/Z/Goku/Krillin; 3.1: Vegeta/Trunks/Piccolo/Gohan + фикс строк 56,57,166), 16:04.
  Голоса: Goku Fenrir, Krillin Sadachbia, Vegeta Alnilam, Trunks Zubenelgenubi, Piccolo Schedar, Gohan Umbriel.
  Анимация: bg6.js (персонажи, гравитационная камера, арена, лучи, аура), shots/shots2/shots3.js. Новое: index.html `views` = ракурс на каждый отрезок 2-4 с (пользователь просил смену сцен каждые 2-4 с и разные ракурсы в боях/тренировках).
  Название "What If Goku Trained You for 10 Years?" (100), обложка "5 → 50,000,000" (Figma, файл "Goku 10 years thumbnail").
  Урок: align2 теряет строки с числами ("3,650", "5 a.m.") - писать числа цифрами в lines.json или добавлять в NUM.
- 2026-12-10 правки пользователя (v2): Гоку и все Z-бойцы качки, больше деталей; лица всех кроме Запа обычные (кожа, свои оригинальные лица), Пикколо с зелёной головой; Зап худой в начале и каждый год чуть крупнее, к 10 годам качок; встреча с Гоку в городе по дороге из школы (не каньон); финальный бой там же. Переозвучить строки 3 и 174 (каньон -> город).
- v2 ГОТОВО (2026-12-10): 16:06, файл в scratchpad goku/goku_10_years.mp4 (не в git). Хук переделан: смена кадра каждые 1-2 с (город + POWER 5 -> Гоку раскалывает гору -> 10x гравитация -> день 3 с сумкой -> бой). Город bg7.js. Известные мелочи: отжимания Запа на 10-м году худые (pushup без buff), экраны в гравикамере частично перекрывают циферблат, некоторые крупные планы режут персонажей по краю.
- Пользователь: отжимания выглядят ужасно (фигура pushup в shots.js) - переделать позже, пока не трогать. Обложка v3 (thumb_v3.jpg) - проще, в стиле ролика, меньше похожа на оригинального Гоку.
- ФИНАЛ Goku v2 (2026-12-10 17:59): goku_1080p.mp4 (16:06, 210 МБ, перекодирован crf 22 из-за лимита 400 МБ на отправку). Зеркальные ракурсы отключены (mir=0), отжимания с buff.
- Референс стиля от пользователя: https://youtu.be/aApWVPRd-AA "What If You Challenged Gojo's Infinity?" (7:40). Стиль: БЕЛЫЕ головы-шары с тонкой чёрной обводкой, одна закрученная прядь сверху, простые чёрные линии лица, тела-цилиндры, толстая чёрная обводка у всего, приглушённые земляные цвета (днём), синие/фиолетовые ночью, плоская заливка + мягкие тени, свечение колец. Склейки каждые 2-5 с, HUD слева сверху (DAY 1, BEANS 30), белый шрифт в тёмных плашках, частицы, линии скорости, squash/stretch, затемнения и боковые шторки. Рассказ от 2-го лица, смешной и быстрый. (vidIQ watch, 25 кредитов.)

## СЛЕДУЮЩИЙ РОЛИК (задание пользователя 2026-12-10): What If You Had Infinity You Could Control?

- Идея: у Запа "бесконечность" как у Годжо, но он может её включать/выключать. Хулиган в школе не может его ударить (кулак замирает в сантиметре), никто и ничто не может коснуться. 16 минут, ОЧЕНЬ сильный хук (только STRONG по hookscore.py), интересно до конца.
- СТИЛЬ = как у конкурента https://youtu.be/aApWVPRd-AA ("What If You Challenged Gojo's Infinity?"): анимация, движения персонажей, подача рассказа - всё как у него, но с нашими персонажами и своим текстом (не копировать сценарий).
  - Головы: БЕЛЫЕ шары с тонкой/чёткой чёрной обводкой, у каждого одна закрученная прядь или своя причёска; лицо - чёрные точки-глаза и линия-рот, пот-капли.
  - Тела простые, руки/ноги цилиндрами, ТОЛСТАЯ чёрная обводка у всех персонажей и предметов.
  - Фоны плоские, приглушённые земляные цвета днём, синие/фиолетовые ночью, мягкие тени, свечение колец у особых вещей.
  - Склейки каждые 2-5 с: общий план / средний / крупный; панорамы и зум в экшене; переходы: затемнение, боковая шторка.
  - HUD слева сверху: DAY 1 и счётчик ресурса в тёмной плашке, белый шрифт; всплывающие числа (км, ~50,000).
  - Эффекты: частицы, пыль, искры, линии скорости, squash & stretch, мультяшная физика.
  - Рассказ: 2-е лицо ("you"), быстро, смешно, много шуток.
- Зап: решено сделать голову БЕЛОЙ (под стиль), но оставить узнаваемым: жёлтая молния-прядь, жёлтая бровь, бирюзовое худи с "?".
- Пайплайн: копировать .claude/youtube/archive/goku/ (kit.js с animeFace/buff, bg6/bg7, index.html с views на каждые 2-4 с, events, sfx, align2 с JOBS и NUM). Переделать person(): белая голова + обводка (stroke) у всего.
- Озвучка: Gemini 3.8 (квота обновляется раз в сутки, 10 запросов/модель), ~11 запросов на 16 мин; новые голоса задать в tts_gem.py.

- СТИЛЬ КОНКУРЕНТА ПО РЕАЛЬНЫМ СКРИНШОТАМ (2026-12-11, файлы *-image.png в archive/infinity/): НЕ плоский мультик. Фоны как 3D (перспектива, тонкие тёмные контуры граней), приглушённые сиреневые/серо-синие тона, киносвет (лучи, жалюзи), сильная глубина резкости (фон и передний план размыты), летербокс, виньетка. Персонажи: крупная бело-сиреневая голова с градиентом и тонкой обводкой, завиток сверху, маленькие глаза-точки с бликом, толстые брови, тонкая шея-палка, детальная одежда, кисти с пальцами, светящийся контур вокруг персонажа, кольцо текста вокруг головы, огонь из треугольных осколков. Субтитры простые белые. Подача - мини-мультфильм с диалогами, крупные планы.
- Пробный кадр в этом стиле: archive/infinity/infinity_style_frame.jpg (still.js). Ранний плоский пробник (inf_demo, белые чиби) пользователь отверг: "вообще не похоже".
- Разбор 2-го ролика конкурента (vidIQ, 25 кредитов; https://youtu.be/F6qntWg8PlM, сборник 1.5 ч; эпизод "What if everything you said came true?"): рассказчик во 2-м лице ~150 wpm, ирония + грусть, вставки диалогов; хук "Hey, get comfy. Tonight... what if...", дни (DAY 2), подвох силы, горько-сладкий финал. Анимация: cutout-куклы (шарниры), пружинистый idle, lip flap, моргание, мало ходьбы; кадры 1.5-3 с; камера: медленные наезды, панорамы, перевод фокуса, параллакс слоёв; склейки жёсткие + match cut. Rim light на персонажах, DOF, летербокс, виньетка, золотые кольца текста, частицы, полигональный огонь. Музыка: грустный lofi synth. Gemini (watch) 503 весь день.

## Infinity: 10-сек хук по записям конкурента (2026-12-11, archive/infinity/hook10/)
- Пользователь прислал 5 записей экрана (~75 с оригинала). Разобрал покадрово и по звуку (faster-whisper).
- ПОЧЕМУ ХУК СИЛЬНЫЙ: (1) 0-2 с: тёплая комната, ведущий в кровати говорит ПРЯМО зрителю "Hey, get comfy" (интим, "ты со мной"); (2) 2-7 с: вся премиса одной фразой "Tonight, what if everything you said came true?"; (3) 7-8.5 с: камера въезжает в ТВ -> сразу история, никакого вступления; (4) 8.5-12 с: конкретика "Monday, 7:40, pouring, and you're late" (день, время, погода, проблема); (5) 12 с: слово "Stop" становится золотым кольцом вокруг головы, дождь замирает - СИЛА ПОКАЗАНА на 12-й секунде; (6) дальше эскалация каждые ~3 с (капля, полёт, "freeze", ДЕНЬ 2/3) и шутки-преуменьшения ("mostly in place, partly in ice", "It's good cake").
- АНИМАЦИЯ: плоские куклы (cutout) с обводкой, голова белая, но ПОДХВАТЫВАЕТ ЦВЕТ СВЕТА сцены (тёплая = персиковая, ночь = сиреневая), мягкий rim light; вокруг - ОБЪЁМНЫЙ мир (3D-рендер/перспектива), сильный DOF, боке, снег/пыль, виньетка; камера никогда не стоит (въезды, отъезды, dutch-угол сверху, фокус перескакивает); кадр 1.5-3 с; слова - золотые глянцевые объекты (падают, кольцом вокруг головы, надпись по полу); "DAY 2" плашка с точкой-прогрессом; субтитры белые снизу; летербокс.
- Сделано: infinity_hook_10s.mp4 (голос Gemini 3.8 Charon, склеены паузы, музыка/эффекты numpy). Сценарий хука: "Hey, get comfy. Tonight, what if nobody could ever touch you? Monday. Lunch. The biggest kid in school swings. Not today."
- Приём голоса: Gemini выдаёт ~1 с паузы между строками - сжимать тишину >0.45 с до 0.3 с и пересчитать тайминги слов (whisper).
- 2026-12-11 ГЛАВНОЕ ОТКРЫТИЕ: у конкурента МИР 3D (Blender-подобный рендер), ПЕРСОНАЖИ ПЛОСКИЕ куклы внутри 3D-сцены -> их освещает свет сцены (голова персиковая от лампы), реальная камера и DOF. Наш SVG-подход этого не повторит. Новый пайплайн: archive/infinity/hybrid3d/index.html (three.js: комната из RoundedBox, лампа/гирлянда/боке, bloom+bokeh; Зап = плоские карточки с SVG-текстурами на суставах, MeshStandardMaterial + лёгкий emissive). Рендер r3.js (swiftshader). Пользователь одобрил идти этим путём ("Давай").
- 10-сек ролик в новом стиле (3D-мир + плоские куклы): archive/infinity/hybrid3d/film.html (+ r3f.js, words.js; звук hook_mix.wav из hook10). Сцены: спальня с ведущим (волна, палец, жест) -> влёт камеры в окно-боке -> столовая 3D (столы, окна, лампы, дети-карточки) -> хулиган подходит, замах, удар замирает у лица (кольца-волны) -> крупно Зап + вращающееся 3D-кольцо "NOT TODAY" -> отъезд, еда висит в воздухе, бегущая строка по полу. Рендер ~1.4 с/кадр (swiftshader), 2 процесса параллельно.
- v2 (film2.html): куклы-стикмены нормального роста (~4.5 головы, ноги 0.82, тонкие руки/ноги с градиентной тенью), вид 3/4 (черты лица сдвинуты, тень на дальней стороне головы, блик), персонажи повёрнуты друг к другу (root.rotation.y ±0.55), плашка "DAY 1 · MONDAY 12:05" с точками-прогрессом как у конкурента. Пользователь просил: смотреть в стороны, рост нормальный, больше цвета/теней/графики.
