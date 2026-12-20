"""Makes natural-sounding voice clips for every line the site reads aloud with a device voice.
Run once on your PC (needs internet), then push the new content/voice folder:
    py -3.12 -m pip install edge-tts
    py -3.12 make_voice.py
Re-run it after adding lessons: clips that already exist are skipped.
Options:  --fr fr-FR-HenriNeural   --en en-GB-RyanNeural   --ar ar-SA-ZariyahNeural   --rate -5%   --dry
List all voices with:  py -3.12 -m edge_tts --list-voices"""
import argparse, asyncio, json, os, re, sys
ap = argparse.ArgumentParser()
ap.add_argument("--fr", default="fr-FR-DeniseNeural"); ap.add_argument("--en", default="en-GB-SoniaNeural")
ap.add_argument("--ar", default="ar-DZ-AminaNeural"); ap.add_argument("--rate", default="-4%"); ap.add_argument("--dry", action="store_true")
A = ap.parse_args(); VOICE = {"fr": A.fr, "en": A.en, "ar": A.ar}
OUT = "content/voice"

def norm(t): return " ".join(t.split())
def h(lang, t):  # same FNV-1a pair as voice.js, over UTF-16 code units
    raw = (lang + "|" + norm(t)).encode("utf-16-le"); a, b = 0x811C9DC5, 0x9747B28C
    for i in range(0, len(raw), 2):
        c = raw[i] | (raw[i + 1] << 8)
        a = ((a ^ c) * 16777619) & 0xFFFFFFFF; b = ((b ^ c) * 16777619) & 0xFFFFFFFF
    return "%08x%08x" % (a, b)
SENT = re.compile(r'\S.*?(?:[.!?؟…]+["»”)]*(?=\s|$)|$)')

def lines():
    mods = json.load(open("content/modules.json", encoding="utf-8")); seen = {}
    for m in mods:
        d = json.load(open(f"content/{m}.json", encoding="utf-8"))
        for l in d["lessons"]:
            if l.get("doc"): continue   # official-document sheets have no read-aloud
            if d["cat"] == "interpretation" and l.get("chunks") and not l.get("audio"):
                for c in l["chunks"]: seen[h(d.get("from") or d["lang"], c)] = (d.get("from") or d["lang"], norm(c))
            elif d["cat"] == "translation":
                for p in l.get("paras", []):
                    if p.get("h") or p.get("m") or not p.get("src"): continue
                    for s in SENT.findall(p["src"]):
                        if s.strip(): seen[h(d["from"], s)] = (d["from"], norm(s))
    return seen

async def main():
    import edge_tts
    seen = lines(); os.makedirs(OUT, exist_ok=True)
    todo = {k: v for k, v in seen.items() if not os.path.exists(f"{OUT}/{k}.mp3")}
    print(f"{len(seen)} lines, {len(todo)} to make")
    if A.dry: return
    sem = asyncio.Semaphore(4); done = 0
    async def one(k, lang, text):
        nonlocal done
        for tries in range(3):
            try:
                async with sem: await edge_tts.Communicate(text, VOICE[lang], rate=A.rate).save(f"{OUT}/{k}.mp3")
                break
            except Exception as e:
                if tries == 2: print("failed:", text[:50], e)
        done += 1
        if done % 25 == 0: print(f"  {done}/{len(todo)}")
    await asyncio.gather(*(one(k, l, t) for k, (l, t) in todo.items()))
    have = sorted(f[:-4] for f in os.listdir(OUT) if f.endswith(".mp3") and os.path.getsize(f"{OUT}/{f}") > 500)
    json.dump(have, open(f"{OUT}/index.json", "w"))
    print("Done.", len(have), "clips,", round(sum(os.path.getsize(f"{OUT}/{k}.mp3") for k in have) / 1e6, 1), "MB. Push the content/voice folder.")
asyncio.run(main())
