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

NUM_WORDS = {"1": "one", "2": "two", "3": "three"}

def speak_big_o(inner):
    inner = inner.replace("²", "^2").replace("³", "^3")
    inner = re.sub(r"\^2\b", " squared", inner)
    inner = re.sub(r"\^3\b", " cubed", inner)
    inner = re.sub(r"2\^n", "two to the n", inner)
    inner = inner.replace("*", " times ").replace("+", " plus ").replace("·", " times ")
    inner = NUM_WORDS.get(inner.strip(), inner)
    return "O of " + " ".join(inner.split())

def speak_value(text):
    """Read printed values naturally: [3, 1, 3] -> "3, 1, 3", -1 -> "minus 1"."""
    body = text
    if len(body) >= 2 and body[0] in "[{" and body[-1] in "]}":
        body = body[1:-1]
        if not body.strip():
            return "empty"
    body = body.replace("[", " ").replace("]", ",").replace("=", " is ").replace('"', "").replace("_", "")
    body = re.sub(r",\s*,", ",", body).strip().rstrip(",")
    body = re.sub(r"(^|[\s,(])-(\d)", r"\1minus \2", body)
    return " ".join(body.split())

VALUE_RE = re.compile(r"""-?\d[\d_.,]*|[\[{][^\[\]{}();]*[\]}]|\[\[.*\]\]|-?\d+(\s*,\s*-?\d+)+|true|false|null""")

def humanize_code(text, pron):
    """Rewrite common Java shapes the way people say them, before symbol reading."""
    t = text
    t = re.sub(r"\bnew (\w+)\[(\w+)\]\[(\w+)\]", r"new \1 grid \2 by \3", t)
    t = re.sub(r"\bnew (\w+)\[(\w+)\]", r"new \1 array of \2", t)
    t = re.sub(r"\b(\w+)\[([^\[\]]+)\]\[([^\[\]]+)\]", r"\1 of \2 and \3", t)
    t = re.sub(r"\b(\w+)\[([^\[\]]+)\]", r"\1 of \2", t)
    t = re.sub(r"\b(\w+)\[\]", r"\1 array", t)
    for _ in range(2):
        t = re.sub(r"\b(\w+)<([\w ,?]*)>", lambda m: m.group(1) + (" of " + m.group(2).replace(",", " and") if m.group(2).strip() else ""), t)
    t = re.sub(r"\(\)", "", t)
    def call(m):
        name, args = m.group(1), m.group(2).strip().replace('"', "")
        if not args:
            return name
        args = re.sub(r"\s*,\s*", " and ", args)
        short = name in ("fib", "f", "g", "h") or name[:1].isupper()
        return name + (" of " if short else " ") + args
    t = re.sub(r"(\b\w+)\(([^()]*)\)", call, t)
    t = t.replace("::", " double colon ").replace("==", " double equals ").replace("%", " mod ").replace(";", "")
    t = re.sub(r"'(.)'", r"\1", t)
    t = re.sub(r"\s+,", ",", t).strip().rstrip(",")
    return t

def speak_code(text, pron):
    if text in pron:
        return pron[text]
    m = re.fullmatch(r"O\((.+)\)", text)
    if m:
        return speak_big_o(m.group(1))
    if VALUE_RE.fullmatch(text):
        return speak_value(text)
    text = humanize_code(text, pron)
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
