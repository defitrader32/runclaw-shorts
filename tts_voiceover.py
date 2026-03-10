#!/usr/bin/env python3
"""
RunClaw Qwen3-TTS Voiceover Generator
Runs 100% locally on your M4 Max — no API keys, no cost.

First time setup:
  bash setup_tts.sh

Usage:
  python3.14 tts_voiceover.py --video V1-LossAversion   # one video
  python3.14 tts_voiceover.py --all                     # all 13 videos
  python3.14 tts_voiceover.py --text "Your text here" --out audio/test.wav
"""

import argparse
import subprocess
import sys
from pathlib import Path

# Voiceover scripts — one per video, tight and punchy for 15-sec shorts
SCRIPTS = {
    "V1-LossAversion": (
        "Right now, your API keys are sitting on someone else's server. "
        "Every minute you wait is a minute they could leak. "
        "RunClaw moves your AI to your own private server in just 2 minutes. "
        "Zero knowledge. Total privacy. Free to start at runclaw dot run."
    ),
    "V2-SocialProof": (
        "Developers are ditching cloud AI and moving to self-hosted agents. "
        "With RunClaw: deploy in 2 minutes, your data stays on your server, "
        "and your first agent is completely free. "
        "No DevOps skills needed. Try it at runclaw dot run."
    ),
    "V3-Contrast": (
        "Before RunClaw: hours of AWS docs, API keys exposed, no real privacy. "
        "After RunClaw: click deploy, done in 2 minutes. "
        "Keys encrypted in your browser. Dedicated server. Full control. "
        "The easier way to self-host AI. runclaw dot run."
    ),
    "V4-FreeTier": (
        "Your first self-hosted AI agent costs zero dollars. "
        "RunClaw is free for one agent. You pay Hetzner directly — about 4 euros a month. "
        "No catch. No credit card needed. "
        "Start free at runclaw dot run."
    ),
    "V5-Authority": (
        "Here's the truth about AI privacy. "
        "Most AI tools store your API keys on their servers. They can read your prompts. Log your data. "
        "Self-hosted AI fixes this — but setting up a server takes hours. "
        "RunClaw does it for you in 2 minutes. runclaw dot run."
    ),
    "V6-Urgency": (
        "Every second you use cloud AI, your API keys and prompts are on their servers. "
        "RunClaw deploys your own private agent in the same amount of time. "
        "Take back your AI privacy. runclaw dot run — do it now."
    ),
    "V7-IKEAEffect": (
        "You paste your Hetzner token. You pick your agent. You click deploy. "
        "Your agent. Your server. Your rules. "
        "You built this in 2 minutes. runclaw dot run."
    ),
    "V8-Reciprocity": (
        "Free AI hosting cheat sheet. "
        "Self-hosted AI means your keys never leave your machine. "
        "Hetzner VPS costs from 4 euros a month. "
        "RunClaw deploys everything in 2 minutes flat. Free to start. "
        "runclaw dot run."
    ),
    "V9-PresentBias": (
        "Here's what happens the minute you sign up for RunClaw. "
        "Your Hetzner server is live. Your agent is installed. "
        "In under 2 minutes, your private AI is running. "
        "Not tomorrow. Right now. runclaw dot run."
    ),
    "V10-Zeigarnik": (
        "Most developers don't know this exists. "
        "You can self-host an AI agent without knowing Linux. "
        "No terminal. No Docker. No AWS. "
        "Just a Hetzner token and 2 minutes. "
        "The tool is RunClaw. runclaw dot run."
    ),
    "DeployShort": (
        "Self-hosting an AI agent used to take hours. "
        "With RunClaw, it takes 2 minutes. "
        "No coding. No servers to manage. Just your private AI, ready to go. "
        "runclaw dot run — free to start."
    ),
    "PrivacyShort": (
        "Every AI tool you use has your API keys on their servers. Not yours. "
        "RunClaw encrypts your keys in your browser — we never see them. "
        "Your AI. Your keys. Your privacy. runclaw dot run."
    ),
    "TransformationShort": (
        "I didn't know what a VPS was. "
        "I found RunClaw, pasted my Hetzner token, clicked deploy. "
        "Now I run my own private AI agent. "
        "You can too. runclaw dot run — free to start."
    ),
}

VOICE_STYLE = (
    "Confident, clear, friendly male voice. "
    "Tech-savvy but approachable. Energetic but not rushed. "
    "Natural pauses between sentences."
)

PYTHON = "python3.14"


def check_deps():
    try:
        result = subprocess.run(
            [PYTHON, "-c", "from qwen_tts import Qwen3TTSModel; print('ok')"],
            capture_output=True, text=True, timeout=15
        )
        return result.returncode == 0
    except Exception:
        return False


def generate_tts(text: str, out_path: str) -> bool:
    out = Path(out_path)
    out.parent.mkdir(parents=True, exist_ok=True)

    print(f"🎙️  Generating: {out_path}")
    print(f"   {text[:80]}...")

    tts_script = f"""
import sys, torch, soundfile as sf
from qwen_tts import Qwen3TTSModel

device = "mps" if torch.backends.mps.is_available() else "cpu"
print(f"Device: {{device}}")

print("Loading Qwen3-TTS (downloading ~1.5GB on first run)...")
model = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-0.6B-VoiceDesign")

print("Generating voiceover...")
audio, sr = model.generate_voice_design(
    text={repr(text)},
    voice_description={repr(VOICE_STYLE)},
)

sf.write({repr(str(out))}, audio, sr)
print(f"✅ Saved: {repr(str(out))}")
"""

    result = subprocess.run(
        [PYTHON, "-c", tts_script],
        cwd=Path(__file__).parent,
    )
    return result.returncode == 0


def merge_audio_video(video_id: str) -> bool:
    video = Path(f"out/{video_id}.mp4")
    audio = Path(f"audio/{video_id}.wav")
    output = Path(f"out/{video_id}-voiced.mp4")

    if not video.exists():
        print(f"❌ Video not found: {video}")
        return False
    if not audio.exists():
        print(f"❌ Audio not found: {audio}")
        return False

    print(f"🎬 Merging → {output.name}")
    result = subprocess.run([
        "ffmpeg", "-y",
        "-i", str(video),
        "-i", str(audio),
        "-filter_complex", "[1:a]volume=0.9,apad[vo];[vo]atrim=0:15[trimmed]",
        "-map", "0:v",
        "-map", "[trimmed]",
        "-c:v", "copy",
        "-c:a", "aac",
        "-shortest",
        str(output),
    ], capture_output=True, text=True)

    if result.returncode == 0:
        print(f"✅ {output}")
        return True
    print(f"❌ FFmpeg: {result.stderr[-200:]}")
    return False


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--text", help="Custom text to speak")
    parser.add_argument("--out", default="audio/test.wav")
    parser.add_argument("--video", help="Video ID to voice (e.g. V1-LossAversion)")
    parser.add_argument("--all", action="store_true", help="Voice all 13 videos")
    args = parser.parse_args()

    if not check_deps():
        print("❌ Qwen3-TTS not installed.")
        print("   Run this first: bash ~/runclaw-shorts/setup_tts.sh")
        return

    if args.text:
        generate_tts(args.text, args.out)
        return

    if args.video:
        if args.video not in SCRIPTS:
            print(f"❌ Unknown: {args.video}")
            print(f"   Options: {', '.join(SCRIPTS)}")
            return
        ok = generate_tts(SCRIPTS[args.video], f"audio/{args.video}.wav")
        if ok:
            merge_audio_video(args.video)
        return

    if args.all:
        print(f"🚀 Voicing all {len(SCRIPTS)} RunClaw videos...\n")
        done, failed = [], []
        for vid, script in SCRIPTS.items():
            ok = generate_tts(script, f"audio/{vid}.wav")
            if ok:
                merge_audio_video(vid)
                done.append(vid)
            else:
                failed.append(vid)
        print(f"\n✅ {len(done)} voiced  ❌ {len(failed)} failed")
        if failed:
            print(f"   Failed: {', '.join(failed)}")
        return

    parser.print_help()


if __name__ == "__main__":
    main()
