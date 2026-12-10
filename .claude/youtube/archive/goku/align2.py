"""Word-level alignment with faster-whisper; cuts per-line clips and stores word timings.
Output: clips/<i>.wav (48 kHz) and words.json {i: {dur, words:[[w, t0, t1], ...]}} (t relative to clip)."""
import json, os, re, difflib, numpy as np, soundfile as sf
from faster_whisper import WhisperModel

HERE = os.path.dirname(os.path.abspath(__file__))
L = json.load(open(os.path.join(HERE, "lines.json")))
os.makedirs(os.path.join(HERE, "clips"), exist_ok=True)
model = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=4)
norm = lambda w: re.sub(r"[^a-z0-9]", "", w.lower().replace("$", ""))
NUM = {"1": "one", "4": "four", "15": "fifteen", "20": "twenty", "40": "forty", "815": "eightfifteen", "10": "ten", "14": "14", "5": "5"}
out = json.load(open(os.path.join(HERE, "words.json"))) if os.environ.get("JOBS") else {}
for job in (os.environ["JOBS"].split(",") if os.environ.get("JOBS") else sorted(f[:-4] for f in os.listdir(os.path.join(HERE, "vo")) if f.endswith(".wav") and f != "fix.wav")):
    a, sr = sf.read(os.path.join(HERE, "vo", job + ".wav"))
    ids = json.load(open(os.path.join(HERE, "vo", job + ".json")))
    a16 = np.interp(np.arange(int(len(a) * 16000 / sr)) / 16000, np.arange(len(a)) / sr, a).astype(np.float32)
    segs, _ = model.transcribe(a16, word_timestamps=True, language="en",
                               beam_size=5, vad_filter=False, condition_on_previous_text=False)
    hw = [(w.word.strip(), w.start, w.end) for s in segs for w in s.words]
    hn = [norm(NUM.get(norm(w), w)) for w, _, _ in hw]
    # script words with owning line
    sw, owner = [], []
    for i in ids:
        for w in L[i]["text"].split():
            if norm(w):
                sw.append(norm(w)); owner.append(i)
    sm = difflib.SequenceMatcher(None, sw, hn, autojunk=False)
    m = {}
    for blk in sm.get_matching_blocks():
        for k in range(blk.size):
            m[blk.a + k] = blk.b + k
    # per line: first/last matched hyp word
    T = len(a) / sr
    span = {}
    for k, i in enumerate(owner):
        if k in m:
            t0, t1 = hw[m[k]][1], hw[m[k]][2]
            s = span.setdefault(i, [t0, t1]); s[0] = min(s[0], t0); s[1] = max(s[1], t1)
    # fill unmatched lines between neighbours
    prev_end = 0.0
    for n, i in enumerate(ids):
        if i not in span:
            nxt = next((span[j][0] for j in ids[n + 1:] if j in span), T)
            span[i] = [prev_end + 0.05, max(prev_end + 0.3, nxt - 0.05)]
        prev_end = span[i][1]
    for n, i in enumerate(ids):
        s0 = max(0, span[i][0] - 0.08)
        if n > 0: s0 = max(s0, span[ids[n - 1]][1] + 0.02)
        s1 = span[i][1] + 0.35
        if n + 1 < len(ids): s1 = min(s1, span[ids[n + 1]][0] - 0.02)
        s1 = min(s1, T)
        seg = a[int(s0 * sr): int(s1 * sr)].copy()
        fade = np.minimum(1, np.arange(len(seg)) / 240) * np.minimum(1, np.arange(len(seg))[::-1] / 720)
        seg *= fade
        x = np.interp(np.arange(int(len(seg) * 48000 / sr)) / 48000, np.arange(len(seg)) / sr, seg)
        sf.write(os.path.join(HERE, "clips", f"{i}.wav"), x.astype(np.float32), 48000)
        # word timings for subtitles: script words, timed from matched hyp words (interpolate gaps)
        words = [w for w in L[i]["text"].split()]
        ks = [k for k, o in enumerate(owner) if o == i]
        tw = []
        j = 0
        for w in words:
            if not norm(w):
                continue
            k = ks[j]; j += 1
            if k in m:
                tw.append([w, round(hw[m[k]][1] - s0, 3), round(hw[m[k]][2] - s0, 3)])
            else:
                tw.append([w, None, None])
        # interpolate missing
        known = [(q, x[1]) for q, x in enumerate(tw) if x[1] is not None]
        for q, x in enumerate(tw):
            if x[1] is None:
                lo = max([kk for kk in known if kk[0] < q], default=(-1, 0.0))
                hi = min([kk for kk in known if kk[0] > q], default=(len(tw), (s1 - s0)))
                t = lo[1] + (hi[1] - lo[1]) * (q - lo[0]) / (hi[0] - lo[0])
                x[1], x[2] = round(t, 3), round(t + 0.25, 3)
        out[str(i)] = {"dur": round(len(seg) / sr, 3), "words": tw}
    print(job, len(ids), "lines; matched", len(m), "/", len(sw), "words")
json.dump(out, open(os.path.join(HERE, "words.json"), "w"))
bad = [(i, L[int(i)]["text"][:50], v["dur"]) for i, v in out.items() if v["dur"] < 0.25 * len(L[int(i)]["text"].split())]
print("suspicious:", bad)
