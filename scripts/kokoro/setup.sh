#!/usr/bin/env bash
# One-time setup for Kokoro narration: a Python venv, the Kokoro-82M ONNX model and the voices.
# Everything comes from PyPI and npm, so no Hugging Face access or API key is needed.
set -euo pipefail
cd "$(dirname "$0")/../.."
mkdir -p .kokoro
python3 -m venv .kokoro/venv
.kokoro/venv/bin/pip install --quiet kokoro-onnx soundfile
tmp="$(mktemp -d)"
(cd "$tmp" && npm pack --silent kokoro-q8-shards@1.0.0 kokoro-local-runtime@0.1.0 >/dev/null \
	&& mkdir shards runtime && tar xzf kokoro-q8-shards-1.0.0.tgz -C shards && tar xzf kokoro-local-runtime-0.1.0.tgz -C runtime)
cat "$tmp"/shards/package/kokoro-q8.part{0,1,2,3,4,5}.bin > .kokoro/model_quantized.onnx
expected=fbae9257e1e05ffc727e951ef9b9c98418e6d79f1c9b6b13bd59f5c9028a1478
actual="$(shasum -a 256 .kokoro/model_quantized.onnx 2>/dev/null || sha256sum .kokoro/model_quantized.onnx)"
[[ "$actual" == "$expected"* ]] || { echo "Model checksum mismatch" >&2; exit 1; }
.kokoro/venv/bin/python -I scripts/kokoro/mkvoices.py "$tmp/runtime/package/voices" .kokoro/voices.npz
rm -rf "$tmp"
echo "Kokoro is ready. Generate narration with: bun run narrate:kokoro"
