"""Kokoro narration worker.

Reads a JSON job list on stdin: [{"id", "words": [{"word", "code", "paragraphBreak"}], "out"}]
plus top-level {"model", "voices", "voice", "speed", "pronunciations"}.
For each job it writes a 24 kHz mono WAV to job["out"] and prints one JSON line:
{"id", "spans": [[start, end], ...], "duration"} with one span per transcript word.

Kokoro does not report word timestamps, so each sentence is synthesized on its own
(keeping natural prosody inside the sentence) and word times inside a sentence are
spread by phoneme count, with extra weight for commas. Sentence edges are exact.
"""
import json, re, sys
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

SR = 24000
SENTENCE_GAP = 0.32
PARAGRAPH_GAP = 0.65

SYMBOLS = [
    ("==", " equals equals "), ("!=", " not equals "), ("<=", " less than or equal to "),
    (">=", " greater than or equal to "), ("&&", " and "), ("||", " or "), ("+=", " plus equals "),
    ("-=", " minus equals "), ("*=", " times equals "), ("/=", " divided equals "), ("++", " plus plus "),
    ("--", " minus minus "), ("//", " slash slash "), ("/*", " slash star "), ("*/", " star slash "),
    ("->", " arrow "), ("[]", " array "), ("()", ""), ("{}", " braces "),
]
SINGLE = {
    ";": " semicolon ", "{": " open brace ", "}": " close brace ", "(": " ", ")": " ",
    "[": " open bracket ", "]": " close bracket ", "=": " equals ", "+": " plus ", "-": " minus ",
    "*": " times ", "/": " slash ", "%": " percent ", "!": " not ", "<": " less than ", ">": " greater than ",
    ".": " dot ", ",": " comma ", "\"": " ", "'": " ", "_": " underscore ", ":": " colon ", "?": " question mark ",
    "&": " and ", "|": " pipe ", "\\": " backslash ", "@": " at ", "#": " hash ",
}

def split_camel(s):
    s = re.sub(r"([a-z])([A-Z])", r"\1 \2", s)
    return s

def speak_code(text, pron):
    if text in pron:
        return pron[text]
    out = text
    for k, v in pron.items():
        if len(k) > 1 and k in out and not k.isalpha():
            out = out.replace(k, f" {v} ")
    for sym, spoken in SYMBOLS:
        out = out.replace(sym, spoken)
    out = "".join(SINGLE.get(c, c) for c in out)
    words = []
    for w in out.split():
        if w in pron:
            words.append(pron[w])
        elif re.fullmatch(r"[A-Za-z]+", w):
            words.append(split_camel(w))
        else:
            words.append(w)
    return " ".join(words) or text

def speak_word(w, pron):
    raw = w["word"]
    if w.get("code"):
        # keep trailing sentence punctuation that parseTranscript attached after a code span
        m = re.match(r"^(.*?)([.,!?;:]*)$", raw, re.S)
        body, punct = m.group(1), m.group(2)
        if body.endswith(punct) and punct:  # punctuation belonged to code? leave as is
            pass
        return speak_code(body, pron) + punct
    m = re.match(r"^([\"'(]*)(.*?)([\"').,!?;:]*)$", raw)
    pre, core, post = m.groups()
    if core in pron:
        core = pron[core]
    elif core.lower() in pron:
        core = pron[core.lower()]
    core = core.replace("—", ",").replace("–", ",")
    return pre + core + post

def sentences(words):
    """Group word indices into sentences; flag paragraph starts."""
    groups, cur = [], []
    for i, w in enumerate(words):
        if w.get("paragraphBreak") and cur:
            groups.append(cur); cur = []
        cur.append(i)
        if re.search(r"[.!?][\"')]*$", w["word"]) and not w.get("code"):
            groups.append(cur); cur = []
    if cur:
        groups.append(cur)
    return groups

def main():
    job = json.load(sys.stdin)
    pron = job.get("pronunciations", {})
    k = Kokoro(job["model"], job["voices"])
    voice, speed = job.get("voice", "af_heart"), float(job.get("speed", 1.0))
    for item in job["jobs"]:
        words = item["words"]
        spoken = [speak_word(w, pron) for w in words]
        chunks, spans, t = [], [None] * len(words), 0.0
        for gi, g in enumerate(sentences(words)):
            if gi > 0:
                gap = PARAGRAPH_GAP if words[g[0]].get("paragraphBreak") else SENTENCE_GAP
                chunks.append(np.zeros(int(gap * SR), dtype=np.float32)); t += gap
            text = " ".join(spoken[i] for i in g)
            audio, sr = k.create(text, voice=voice, speed=speed, lang="en-us", trim=True)
            assert sr == SR
            dur = len(audio) / SR
            weights = []
            for i in g:
                ph = k.tokenizer.phonemize(re.sub(r"[^\w\s']", " ", spoken[i]), "en-us")
                wgt = max(1, len(ph.replace(" ", ""))) + 1.5
                pause = 4.0 if re.search(r"[,;:]$", spoken[i]) else 0.0
                weights.append((wgt, pause))
            total = sum(a + b for a, b in weights)
            unit = dur / total if total else 0
            cur = t
            for i, (wgt, pause) in zip(g, weights):
                spans[i] = [round(cur, 3), round(cur + wgt * unit, 3)]
                cur += (wgt + pause) * unit
            chunks.append(audio.astype(np.float32)); t += dur
        tail = np.zeros(int(0.4 * SR), dtype=np.float32)
        full = np.concatenate(chunks + [tail])
        sf.write(item["out"], full, SR)
        print(json.dumps({"id": item["id"], "spans": spans, "duration": len(full) / SR, "spoken": spoken}), flush=True)

if __name__ == "__main__":
    main()
