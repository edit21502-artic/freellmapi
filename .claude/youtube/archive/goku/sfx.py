"""Music bed + sound effects + voice mix for the blink video -> mix.wav"""
import json, numpy as np, soundfile as sf

SR = 48000
TLd = json.load(open("timeline.json"))
EV = json.load(open("events.json"))
T = TLd["T"]
N = int(T * SR)
L = TLd["lines"]
secs = {k: v for k, v in TLd["secs"].items()}
rng = np.random.default_rng(7)
music = np.zeros(N)
fx = np.zeros(N)
t_all = np.arange(N) / SR


def add(buf, sig, t, g=1.0):
    i = int(t * SR)
    if i >= N or i + len(sig) <= 0:
        return
    if i < 0:
        sig = sig[-i:]; i = 0
    n = min(len(sig), N - i)
    buf[i:i + n] += sig[:n] * g


def env(n, a=0.005, r=0.2):
    e = np.ones(n)
    ai = max(1, int(a * SR)); e[:ai] = np.linspace(0, 1, ai)
    e *= np.exp(-np.arange(n) / SR / r)
    return e


def lowpass(x, a):
    y = np.zeros_like(x); s = 0.0
    for i in range(len(x)):
        s += a * (x[i] - s); y[i] = s
    return y


def noise(d):
    return rng.standard_normal(int(d * SR))


def tone(f, d, typ="sine"):
    tt = np.arange(int(d * SR)) / SR
    if typ == "tri":
        return 2 * np.abs(2 * ((tt * f) % 1) - 1) - 1
    return np.sin(2 * np.pi * f * tt)


def note(m):
    return 440 * 2 ** ((m - 69) / 12)


# ---------------- sfx library ----------------
def flutter(d=0.85):
    x = noise(d); x = x - lowpass(x, 0.15); x = lowpass(x, 0.35)
    tt = np.arange(len(x)) / SR
    return x * (0.5 + 0.5 * np.sin(2 * np.pi * 14 * tt)) * np.sin(np.pi * tt / d) * 0.35


def thwip():
    x = noise(0.09); x = lowpass(x, 0.5) * env(len(x), 0.001, 0.025)
    th = tone(140, 0.12) * env(int(0.12 * SR), 0.001, 0.04)
    y = np.zeros(int(0.12 * SR)); y[: len(x)] += x; y += th * 0.6
    return y * 0.8


def pop():
    d = 0.14; tt = np.arange(int(d * SR)) / SR
    f = 300 + 900 * tt / d
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(tt), 0.002, 0.05) * 0.5


def whoosh(d=0.5, g=1):
    x = noise(d); x = lowpass(x, 0.08)
    tt = np.arange(len(x)) / SR
    return x * np.sin(np.pi * tt / d) ** 2 * 2.5 * g


def chime(base=1568):
    d = 1.4; tt = np.arange(int(d * SR)) / SR
    s = sum(np.sin(2 * np.pi * base * r * tt) * a for r, a in [(1, 1), (2.01, 0.5), (3.02, 0.25), (4.1, 0.12)])
    return s * env(len(tt), 0.002, 0.35) * 0.18


def boom(f=55, d=1.3):
    tt = np.arange(int(d * SR)) / SR
    return (np.sin(2 * np.pi * f * tt * (1 - tt * 0.25)) * env(len(tt), 0.002, 0.45) + lowpass(noise(d), 0.05) * env(len(tt), 0.001, 0.08) * 2) * 0.7


def bonk():
    tt = np.arange(int(0.5 * SR)) / SR
    f = 220 * np.exp(-tt * 3)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(tt), 0.001, 0.15) * 0.8 + boom(70, 0.5) * 0.5


def ding():
    return chime(2093) * 2.2


def register():
    a = np.concatenate([chime(2637) * 2, np.zeros(int(0.1 * SR))]); b = np.pad(chime(3136) * 1.6, (int(0.08 * SR), 0)); n = min(len(a), len(b)); return a[:n] + b[:n]


def tick():
    x = noise(0.02) * env(int(0.02 * SR), 0.0005, 0.004)
    return x - lowpass(x, 0.3)


def heartbeat():
    b = boom(48, 0.35) * 0.8
    out = np.zeros(int(0.8 * SR)); out[: len(b)] += b; out[int(0.22 * SR): int(0.22 * SR) + len(b)] += b * 0.7
    return out


def siren(d=3.0):
    tt = np.arange(int(d * SR)) / SR
    f = 700 + 300 * np.sin(2 * np.pi * 1.2 * tt)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.12 * np.minimum(1, tt * 3) * np.minimum(1, (d - tt) * 3)


def crowd(d):
    x = noise(d); x = lowpass(x, 0.03); x = x - lowpass(x, 0.004)
    tt = np.arange(len(x)) / SR
    return x * 3 * (0.6 + 0.4 * np.sin(2 * np.pi * 0.7 * tt)) * np.minimum(1, tt) * np.minimum(1, (d - tt))


def click():
    x = noise(0.03) * env(int(0.03 * SR), 0.0005, 0.006)
    return x * 0.6


def creak(d=1.0):
    tt = np.arange(int(d * SR)) / SR
    f = 90 + 40 * np.sin(2 * np.pi * 0.7 * tt)
    s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.08
    return lowpass(s, 0.2) * np.sin(np.pi * tt / d)


def sting(minor=True):
    d = 2.2; tt = np.arange(int(d * SR)) / SR
    ch = [note(50), note(53 if minor else 54), note(57), note(62)]
    s = sum(np.sin(2 * np.pi * f * tt) for f in ch) * env(len(tt), 0.01, 0.9) * 0.08
    b = boom(41, 1.6) * 0.4
    s[: len(b)] += b
    return s


def riser(d=1.5):
    tt = np.arange(int(d * SR)) / SR
    f = 200 + 1200 * (tt / d) ** 2
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.05 + lowpass(noise(d), 0.2) * 0.15) * (tt / d) ** 2


# ---------------- music ----------------
def pad(chord, d, vol=0.05):
    tt = np.arange(int(d * SR)) / SR
    s = sum(np.sin(2 * np.pi * note(m) * tt + 0.3 * np.sin(2 * np.pi * 0.25 * tt)) + 0.3 * np.sin(2 * np.pi * note(m) * 2.003 * tt) for m in chord)
    a = np.minimum(1, tt / 0.6) * np.minimum(1, (d - tt) / 0.6)
    return s * a * vol / len(chord)


def pluck(m, d=0.45, vol=0.09):
    tt = np.arange(int(d * SR)) / SR
    f = note(m)
    s = (tone(f, d, "tri") * 0.6 + np.sin(2 * np.pi * f * 2 * tt) * 0.25) * np.exp(-tt * 7)
    return s * vol


def kick():
    tt = np.arange(int(0.25 * SR)) / SR
    return np.sin(2 * np.pi * np.cumsum(120 * np.exp(-tt * 18) + 45) / SR) * np.exp(-tt * 12) * 0.35


def hat():
    x = noise(0.05); x = x - lowpass(x, 0.6)
    return x * env(len(x), 0.0005, 0.012) * 0.12


def piano(m, d=1.6, vol=0.08):
    tt = np.arange(int(d * SR)) / SR
    f = note(m)
    return sum(np.sin(2 * np.pi * f * k * tt) * a for k, a in [(1, 1), (2, 0.4), (3, 0.15)]) * np.exp(-tt * 2.5) * vol


PROG = {
    "play": [[60, 64, 67], [57, 60, 64], [65, 69, 72], [67, 71, 74]],     # C Am F G
    "tense": [[57, 60, 64], [53, 57, 60], [55, 58, 62], [52, 56, 59]],    # Am F Gm E
    "sad": [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]],
    "warm": [[65, 69, 72], [60, 64, 67], [62, 65, 69], [67, 71, 74]],     # F C Dm G
    "curious": [[62, 65, 69], [60, 64, 67], [58, 62, 65], [57, 61, 64]],
}


def bed(t0, t1, mood, bpm=100, drums=False, arp=True, vol=1.0):
    beat = 60 / bpm
    bar = beat * 4
    prog = PROG[mood]
    t = t0; k = 0
    while t < t1:
        ch = prog[k % len(prog)]
        d = min(bar, t1 - t)
        add(music, pad([m - 12 for m in ch] + ch[:1], d + 0.5, 0.06 * vol), t)
        if arp:
            pattern = [0, 1, 2, 1, 0, 2, 1, 2]
            for j in range(8):
                tj = t + j * beat / 2
                if tj < t1:
                    add(music, pluck(ch[pattern[j]] + 12, vol=0.07 * vol), tj)
        if drums:
            for j in range(4):
                tj = t + j * beat
                if tj < t1:
                    if j % 2 == 0: add(music, kick(), tj, vol)
                    add(music, hat(), tj + beat / 2, vol)
        t += bar; k += 1


S = lambda k: secs[k]
TRK = {k: sf.read(f"music_{k}.wav")[0] for k in ("play", "emo")}


def place(k, t0, t1, off=0.0, vol=0.5, fade=1.0):
    x = TRK[k]; n = int((t1 - t0) * SR); i0 = int(off * SR)
    idx = (np.arange(n) + i0) % len(x)
    seg = x[idx].copy(); tt = np.arange(n) / SR
    seg *= np.minimum(1, tt / fade) * np.minimum(1, (t1 - t0 - tt) / fade)
    add(music, seg, t0, vol)


def seg_music(kind, s0, s1, **kw):
    t0, t1 = S(s0)[0] - 0.4, S(s1)[1] + 0.5
    if kind in TRK: place(kind, t0, t1, kw.get("off", 0), kw.get("vol", 0.5))
    else: bed(t0, t1, kind, kw.get("bpm", 100), drums=kw.get("drums", False), arp=kw.get("arp", True), vol=kw.get("vol", 0.9))

PLAN = [("tense", "s00", "s00", dict(bpm=110, drums=True, arp=False, vol=1.1)),
        ("play", "s01", "s03", dict(off=0)), ("curious", "s04", "s04", {}),
        ("play", "s05", "s06", dict(off=40)), ("emo", "s07", "s07", dict(off=0, vol=0.55)),
        ("warm", "s08", "s08", dict(bpm=104, drums=True)), ("play", "s09", "s10", dict(off=80)),
        ("curious", "s11", "s11", {}), ("tense", "s12", "s13", dict(bpm=96, drums=True)),
        ("curious", "s14", "s14", dict(bpm=92)), ("emo", "s15", "s15", dict(off=20, vol=0.5)),
        ("curious", "s16", "s16", {}), ("tense", "s17", "s17", dict(bpm=100, arp=True)),
        ("tense", "s18", "s18", dict(bpm=124, drums=True)), ("emo", "s19", "s19", dict(off=40, vol=0.5)),
        ("play", "s20", "s20", dict(off=120)), ("curious", "s21", "s21", {}),
        ("tense", "s22", "s22", dict(bpm=128, drums=True)), ("warm", "s23", "s23", dict(bpm=100, drums=True)),
        ("tense", "s24", "s24", dict(bpm=138, drums=True, vol=1.2)), ("emo", "s25", "s25", dict(off=60, vol=0.55)),
        ("warm", "s26", "s26", dict(bpm=96)), ("emo", "s27", "s27", dict(off=0, vol=0.5))]
for k, a0, a1, kw in PLAN: seg_music(k, a0, a1, **kw)

for t in EV["pop"]: add(fx, pop(), t, 0.4)
for t in EV["spark"]: add(fx, chime(), t, 0.7)
for t in EV["cut"]: add(fx, whoosh(0.45, 0.35), t - 0.22, 0.6)
for t in EV["hit"]: add(fx, boom(70, 0.5), t, 0.8); add(fx, bonk(), t, 0.35)
for t in EV["beam"]: add(fx, riser(1.2), t, 0.7); add(fx, noise(2.5) * env(int(2.5 * SR), 0.05, 1.0) * 0.4, t + 0.2, 0.6)
_ls = -9
for t in EV["shake"]:
    if t - _ls > 1.2: add(fx, boom(45, 0.9), t, 0.4); _ls = t
_lf = -9
for t in EV["flash"]:
    if t - _lf > 2.0: add(fx, boom(40, 1.8), t, 1.0)
    _lf = t

def LT(i): return L[i]["t0"]
add(fx, sting(), LT(5) + 0.3, 0.9)            # monster
add(fx, sting(False), LT(24) + 1.0, 0.7)      # power 5
add(fx, sting(), LT(51), 0.7)                 # the moment
add(fx, sting(False), LT(61) + 1.6, 0.8)      # one push-up
add(fx, sting(), LT(93), 0.8)                 # vegeta
add(fx, sting(False), LT(138), 0.8)           # touch
add(fx, sting(), LT(142), 0.8)                # pop
add(fx, crowd(8.0), LT(158), 0.5)
add(fx, crowd(5.0), LT(164), 0.4)
add(fx, sting(False), LT(169), 1.0)           # 50 million
add(fx, riser(2.5), LT(181), 0.9)             # super saiyan
add(fx, riser(2.0), LT(183) + 3, 0.8)
add(fx, whoosh(3.0, 0.8), LT(188) + 1.2, 0.8)
add(fx, sting(), LT(206), 0.8)

# ---------------- mix ----------------
voice, sr = sf.read("voice.wav")
assert sr == SR
voice = np.pad(voice, (0, max(0, N - len(voice))))[:N]
venv = np.convolve(np.abs(voice), np.ones(4800) / 4800, "same")
duck = 1 - np.clip(venv * 7, 0, 0.6)
mix = music * duck * 0.9 + fx * (0.75 + 0.25 * duck) + voice * 1.15
mix *= np.clip((T - t_all) / 1.2, 0, 1)
mix = np.tanh(mix * 1.1) / np.tanh(1.1)
mix /= max(1e-6, np.abs(mix).max() / 0.95)
sf.write("mix.wav", mix.astype(np.float32), SR)
print("ok", round(T, 2))
