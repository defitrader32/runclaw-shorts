#!/bin/bash
# RunClaw Qwen3-TTS Setup Script
# Run this once in Terminal to set up local TTS on your M4 Max

set -e
echo "🎙️  Setting up Qwen3-TTS locally on your Mac Studio M4 Max..."
echo ""

# Install the Qwen3-TTS package
echo "📦 Installing Qwen3-TTS..."
python3.14 -m pip install --break-system-packages \
  git+https://github.com/QwenLM/Qwen3-TTS.git

echo ""
echo "📦 Installing audio dependencies..."
python3.14 -m pip install --break-system-packages \
  soundfile librosa

echo ""
echo "✅ Setup complete! Now run:"
echo "   cd ~/runclaw-shorts"
echo "   python3.14 tts_voiceover.py --video V1-LossAversion"
echo ""
echo "First run will download the model (~1.5GB) — takes a few minutes."
