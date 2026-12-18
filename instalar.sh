#!/bin/zsh
# Instalación en Mac (Apple Silicon). Uso: ./instalar.sh
set -e
echo "→ Instalando herramientas del sistema…"
if ! command -v brew >/dev/null; then
  /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
  eval "$(/opt/homebrew/bin/brew shellenv)"
fi
brew install node ffmpeg yt-dlp whisper-cpp python@3.12
command -v claude >/dev/null || npm install -g @anthropic-ai/claude-code

echo "→ Motor de video…"
cd editor
npm install
mkdir -p models
[ -f models/ggml-small.bin ] || curl -L -o models/ggml-small.bin https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-small.bin
[ -x tts-venv/bin/edge-tts ] || { python3.12 -m venv tts-venv && tts-venv/bin/pip install -q edge-tts; }
cd ..
echo "✓ Listo. Abre la carpeta con: claude"
