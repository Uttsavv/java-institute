# Kokoro narration

Lesson narration is generated with [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) (Apache-2.0),
a small open neural text-to-speech model that runs locally on the CPU. No account or API key is needed.

```bash
scripts/kokoro/setup.sh          # once: venv, model (~90 MB) and voices into .kokoro/ (gitignored)
bun run narrate:kokoro           # generate audio for every section whose transcript changed
bun run narrate:kokoro variables # only one chapter
bun run narrate:kokoro -- --force --voice am_michael   # regenerate everything with another voice
```

The default voice is `af_heart`. Other good English voices: `af_bella`, `am_michael`, `am_fenrir`, `bf_emma`, `bm_george`.

Kokoro does not return word timestamps. `worker.py` synthesizes one sentence at a time, so sentence
boundaries are exact, and spreads word times inside a sentence by phoneme count. That is accurate enough
for the code animations, which fire on spoken words.

Code in transcripts (anything in backticks) is read aloud using `pronunciations.json` and a few rules in
`worker.py` (`IO.println` becomes "I O dot print line", `&&` becomes "and and", and so on). Add an entry
there when a word is mispronounced, then run `bun run narrate:kokoro -- --force <chapter>`.

To use ElevenLabs instead, the original `bun narrate generate` command still works with an API key.
