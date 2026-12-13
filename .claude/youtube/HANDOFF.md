# Передача работы (2026-12-13) - прочитать первым

Канал @shkaff-w8i, анимационные "What If". Пользователь пишет по-русски, отвечать коротко и просто.

## Готово
- Ролик "What If Goku Trained You for 10 Years?" (16:06): код и сценарий в `.claude/youtube/archive/goku/`, обложка thumb.jpg, текст youtube.txt. Видео mp4 в git нет (пользователю отправлено в чат).
- Хук "Infinity" (хулиган бьёт, кулак замирает, "Not today") 10 с: `.claude/youtube/archive/infinity/` (hook10 = SVG-версия, hybrid3d = версия 3D-мир + плоские куклы, film2.html - самая свежая).

## Главное решение по стилю (читать notes.md, раздел "СТИЛЬ КОНКУРЕНТА")
Следующие ролики делать как у конкурента https://youtu.be/aApWVPRd-AA: 3D-МИР (three.js, свет, DOF, боке) + ПЛОСКИЕ куклы-стикмены нормального роста (~4.5 головы), белая голова с обводкой, вид 3/4, тёплый свет окрашивает голову, золотые слова-объекты, плашка DAY N, летербокс. Запускать: `cd archive/infinity/hybrid3d`, ссылка node_modules на корневой, `node r3g.js stills 2.8` / `node r3g.js video 0 5 30 out.mp4`.

## Дальше
1. Полный сценарий ролика "What If You Had Infinity You Could Control?" (~16 мин, свой сюжет, хук STRONG по hookscore.py).
2. Озвучка Gemini TTS: gemini-3.8-flash-tts (10 запросов/сутки на модель), голоса в tts_gem.py, склеивать паузы >0.45 с.
3. Рендер по сценам (three.js, swiftshader ~1.4 с/кадр, 2 процесса параллельно), звук numpy, обложка через Figma generate_image.
4. Загрузка на YouTube: связать канал через vidIQ (vidiq_authorize_with_youtube) или Metricool; публиковать ТОЛЬКО после "да" пользователя.

## Ограничения
- Gemini watch часто 503; видео конкурента смотреть через vidIQ (25 кредитов) или по записям экрана пользователя (лимит файла 30 МБ).
- Облачная сессия не видит googlevideo.com (YouTube не скачать).
- Риск жалоб: Гоку/Годжо - чужие персонажи; в названии не писать Dragon Ball / Jujutsu Kaisen.
- ноутбук пользователя DESKTOP-FK5OK7S (Windows) в Remote Control есть, но облачным сессиям не отдаётся.
