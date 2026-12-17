"""Nudge theme colours in src/styles.css until they meet the contrast rules in src/lib/contrast-rules.json."""
import json, re, sys
RULES = json.load(open("src/lib/contrast-rules.json"))
def hx(h): h = h.lstrip("#"); return [int(h[i:i+2], 16) for i in (0, 2, 4)]
def tohex(c): return "#" + "".join("%02x" % max(0, min(255, round(v))) for v in c)
def lum(h):
    f = lambda c: c/12.92 if c <= 0.03928 else ((c+0.055)/1.055)**2.4
    r, g, b = [v/255 for v in hx(h)]; return 0.2126*f(r)+0.7152*f(g)+0.0722*f(b)
def cr(a, b):
    la, lb = lum(a), lum(b); return (max(la, lb)+0.05)/(min(la, lb)+0.05)
def mix(a, b, t): return tohex([x+(y-x)*t for x, y in zip(hx(a), hx(b))])
s = open("src/styles.css").read()
def tune(m):
    head, body = m.group(1), m.group(2)
    d = dict(re.findall(r"--([\w-]+):\s*(#[0-9a-fA-F]{6})", body))
    dark = lum(d["color-canvas"]) < 0.2
    for token, rule in RULES["tokens"].items():
        target = d["color-fg"] if token != "color-fg" else ("#ffffff" if dark else "#000000")
        c = d[token]; t = 0
        while any(cr(c, d[bg]) < rule["min"] for bg in rule["on"]) and t < 1:
            t += 0.02; c = mix(d[token], target, t)
        if c != d[token]:
            print(f"{head[:60]} {token}: {d[token]} -> {c}", file=sys.stderr)
            body = re.sub(rf"(--{token}:\s*){d[token]}", rf"\g<1>{c}", body)
            d[token] = c
    return head + "{" + body + "}"
s = re.sub(r'(@theme\s*|:root\[data-theme="[^"]+"\]\[data-mode="[^"]+"\]\s*)\{(.*?)\}', tune, s, flags=re.S)
open("src/styles.css", "w").write(s)
