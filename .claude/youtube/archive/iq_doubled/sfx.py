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


bed(0, S("s00")[1] + 0.6, "tense", 96, drums=True, arp=False, vol=1.1)
place("play", S("s01")[0] - 0.6, S("s05")[1] + 0.5, 0, 0.55)
bed(S("s06")[0] - 0.3, S("s06")[1] + 0.4, "curious", 90, vol=0.8)
place("play", S("s07")[0] - 0.3, S("s08")[1] + 0.5, 30, 0.55)
bed(S("s09")[0] - 0.3, S("s09")[1] + 0.4, "curious", 84, vol=0.75)
place("emo", S("s10")[0] - 0.3, S("s10")[1] + 0.5, 0, 0.6)
bed(S("s11")[0] - 0.4, S("s11")[1] + 0.4, "sad", 72, arp=False, vol=0.8)
for kk, mm in enumerate([69, 67, 64, 62, 60, 64, 62, 57, 60, 59, 57]):
    add(music, piano(mm), S("s11")[0] + 1 + kk * 4.0)
place("emo", S("s12")[0] - 0.3, L[95]["t1"] + 0.3, 12, 0.65)
place("play", S("s13")[0] + 0.5, L[104]["t0"], 0, 0.5)
bed(L[104]["t0"], T, "tense", 90, arp=False, vol=0.9)

# ---------------- events ----------------
for t in EV["pop"]: add(fx, pop(), t, 0.45)
for t in EV["spark"]: add(fx, chime(), t, 0.9)
for t in EV["cut"]: add(fx, whoosh(0.45, 0.35), t - 0.22, 0.8)
for t in EV["shake"]: add(fx, boom(), t, 0.9)
_lf = -9
for t in EV["flash"]:
    if t - _lf > 0.6: add(fx, boom(45, 1.8), t, 1.2)
    _lf = t


def LT(i): return L[i]["t0"]
def LE(i): return L[i]["t1"]
def W(i, word, n=0):
    c = 0
    for w in L[i]["words"]:
        if word.lower() in w[0].lower():
            if c == n: return L[i]["t0"] + w[1]
            c += 1
    return L[i]["t0"]


# IQ doubles: ding + small riser
for t in [LT(6) + 0.6, LT(23) + 0.6, LT(31) + 0.5, LT(37) + 0.5, LT(40) + 0.5, LT(47) + 0.5, LT(55) + 0.5,
          LT(64) + 0.5, LT(71) + 0.3, LT(72) + 0.3, LT(80) + 0.5, LT(86) + 0.4, W(87, "doubles"), W(9, "200")]:
    add(fx, riser(0.6), t - 0.4, 0.5); add(fx, ding(), t + 0.2, 0.7)
add(fx, riser(1.4), W(1, "Why") - 1.4, 1.2); add(fx, sting(), W(1, "Why"), 1.0)
add(fx, chime(), W(5, "click"), 1.2)
add(fx, sting(), LT(12) + 1.2, 0.6)
add(fx, crowd(4.0), LT(21), 0.5)
add(fx, register(), W(28, "eight"), 0.8)
add(fx, crowd(LE(39) - LT(38)), LT(38), 0.35)
add(fx, crowd(2.5), W(38, "feet") + 0.8, 0.7)
add(fx, sting(False), LT(46), 0.7)
add(fx, sting(), LT(53) + 0.5, 0.5)
add(fx, sting(False), LT(85), 0.7)
for k in range(int((LE(94) - LT(94)) / 0.5)): add(fx, tick(), LT(94) + k * 0.5, 0.6)
add(fx, chime(2349), W(106, "200"), 1.4); add(fx, chime(3136), W(106, "200") + 0.25, 0.9)
add(fx, sting(), LT(107), 0.9)
add(fx, whoosh(3.0, 0.8), LT(108) - 1.0, 0.8)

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
