"""Gemini multi-speaker TTS for the blink video.
Groups script lines into a few big requests (free tier = 10 requests/day/model).
Usage: python3 tts_gem.py plan   |   python3 tts_gem.py run <job_name|all>
"""
import os, re, sys, json, base64, wave, urllib.request, urllib.error

HERE = os.path.dirname(os.path.abspath(__file__))
MODEL = os.environ.get("TTS_MODEL", "gemini-3.1-flash-tts-preview")
VOICE = {"O": "Gacrux", "N": "Charon", "Z": "Puck", "M": "Kore", "B": "Algenib", "L": "Achird",
         "R": "Aoede", "K": "Sulafat", "C": "Orus", "P": "Leda"}
NAME = {"O": "OldZap", "N": "Narrator", "Z": "Zap", "M": "Mom", "B": "Brock", "L": "Leo",
        "R": "Reporter", "K": "OldLady", "C": "ShopOwner", "P": "LunaStarr"}
STYLE = {
    "O": "a warm, wise 60-year-old man with a soft, slightly raspy voice",
    "N": "an energetic, cinematic storyteller for a kids animated What If video: fast, punchy and curious, like a hit YouTube narrator, with short dramatic pauses only before big reveals",
    "Z": "an easygoing, funny, slightly panicked young man in his early twenties",
    "M": "a warm, loving, funny mom",
    "B": "a big tough school bully, cocky",
    "L": "a goofy, friendly young man in his early twenties, a bit out of breath",
    "R": "an energetic TV news reporter",
    "K": "a kind, sad 80-year-old grandmother",
    "C": "a friendly but tired corner-store owner",
    "P": "a glamorous, bubbly, confident pop star",
}


def parse():
    out, sec = [], None
    for l in open(os.path.join(HERE, "script.md")):
        m = re.match(r"^## (s\d\d)", l)
        if m:
            sec = m.group(1)
            continue
        m = re.match(r"^([NZOMLBCRKP]): (.+)", l.strip())
        if m:
            out.append({"i": len(out), "sec": sec, "sp": m.group(1), "text": m.group(2).strip()})
    return out


def jobs(lines):
    nz = [x for x in lines if x["sp"] in "NZ"]
    secs = sorted({x["sec"] for x in nz})
    tot = sum(len(x["text"].split()) for x in nz)
    J, k, acc, cur = {}, 0, 0, []
    for sc in secs:
        its = [x for x in nz if x["sec"] == sc]
        cur += its; acc += sum(len(x["text"].split()) for x in its)
        if acc >= tot / 5 - 5 and k < 4:
            J[f"nz{k}"] = (["N", "Z"], cur); k += 1; acc, cur = 0, []
    if cur:
        J[f"nz{k}"] = (["N", "Z"], cur)
    J["rk"] = (["R", "K"], [x for x in lines if x["sp"] in "RK"])
    J["mp"] = (["M", "P"], [x for x in lines if x["sp"] in "MP"])
    J["l"] = (["L", "Z"], [x for x in lines if x["sp"] == "L"])
    return J


def call(spk, items, out):
    style = " ".join(f"{NAME[s]} sounds like {STYLE[s]}." for s in spk)
    text = ("Read this script aloud. " + style +
            " Leave a short natural pause between lines.\n\n" +
            "\n".join(f"{NAME[x['sp']]}: {x['text']}" for x in items))
    if "3.8" in MODEL:
        contents = [{"role": "user", "parts": [{"text": x["text"], "speechMetadata": {"speaker": NAME[x["sp"]]}} for x in items]}]
        sysi = {"parts": [{"text": "Voice this kids animated YouTube story. " + style + " Leave a short natural pause between lines."}]}
    else:
        contents = [{"parts": [{"text": text}]}]
        sysi = None
    body = {"contents": contents,
            "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {
                "multiSpeakerVoiceConfig": {"speakerVoiceConfigs": [
                    {"speaker": NAME[s], "voiceConfig": {"prebuiltVoiceConfig": {"voiceName": VOICE[s]}}}
                    for s in spk]}}}}
    pass
    r = urllib.request.Request(
        f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent",
        data=json.dumps(body).encode(),
        headers={"x-goog-api-key": os.environ["GEMINI_API_KEY"], "Content-Type": "application/json"})
    try:
        d = json.load(urllib.request.urlopen(r, timeout=600))
    except urllib.error.HTTPError as e:
        print("ERR", e.code, e.read().decode()[:600])
        return False
    pcm = b"".join(base64.b64decode(p["inlineData"]["data"])
                   for p in d["candidates"][0]["content"]["parts"] if "inlineData" in p)
    with wave.open(out, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(pcm)
    print("OK", out, round(len(pcm) / 48000, 1), "s", d["candidates"][0].get("finishReason"))
    return True


if __name__ == "__main__":
    L = parse()
    J = jobs(L)
    json.dump(L, open(os.path.join(HERE, "lines.json"), "w"), indent=1)
    if sys.argv[1] == "plan":
        for k, (s, it) in J.items():
            print(k, s, len(it), "lines", sum(len(x["text"].split()) for x in it), "words")
    else:
        os.makedirs(os.path.join(HERE, "vo"), exist_ok=True)
        names = list(J) if sys.argv[2] == "all" else sys.argv[2].split(",")
        for k in names:
            out = os.path.join(HERE, "vo", f"{k}.wav")
            if os.path.exists(out):
                print("skip", k); continue
            json.dump([x["i"] for x in J[k][1]], open(os.path.join(HERE, "vo", f"{k}.json"), "w"))
            if not call(*J[k], out):
                break
