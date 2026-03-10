#!/usr/bin/env python3
"""
RunClaw YouTube Shorts Scheduler
Posts 8 videos/day, spaced at least 1 hour apart, at peak engagement times.

Peak hours for tech/dev audience (CST):
  8am, 9am, 12pm, 1pm, 3pm, 5pm, 7pm, 9pm

Usage:
  python3 schedule_upload.py --dry-run       # Preview full schedule
  python3 schedule_upload.py                 # Start scheduler (runs forever)
  python3 schedule_upload.py --add VIDEO TITLE DESC   # Add video to queue
"""

import argparse
import json
import os
import pickle
import subprocess
import time
from datetime import datetime, timedelta
from pathlib import Path
import zoneinfo

TZ = zoneinfo.ZoneInfo("America/Chicago")

# 8 slots per day, each at least 1 hour apart, peak engagement times
DAILY_SLOTS = [8, 9, 12, 13, 15, 17, 19, 21]  # hours in CST

VIDEO_QUEUE_FILE = Path(__file__).parent / "upload_queue.json"
LOG_FILE         = Path(__file__).parent / "upload_log.json"


def load_queue() -> list:
    if not VIDEO_QUEUE_FILE.exists():
        return []
    return json.loads(VIDEO_QUEUE_FILE.read_text())


def save_queue(queue: list):
    VIDEO_QUEUE_FILE.write_text(json.dumps(queue, indent=2))


def load_log() -> list:
    if not LOG_FILE.exists():
        return []
    return json.loads(LOG_FILE.read_text())


def log_upload(entry: dict):
    log = load_log()
    log.append(entry)
    LOG_FILE.write_text(json.dumps(log, indent=2))


def get_upcoming_slots(count: int = 20) -> list[tuple[datetime, str]]:
    """Return next N post datetimes with labels."""
    slots = []
    now = datetime.now(TZ)
    day = now.replace(hour=0, minute=0, second=0, microsecond=0)

    while len(slots) < count:
        for hour in DAILY_SLOTS:
            post_time = day.replace(hour=hour)
            if post_time > now:
                label = post_time.strftime("%a %b %d %I:%M %p CST")
                slots.append((post_time, label))
                if len(slots) >= count:
                    break
        day += timedelta(days=1)

    return slots


def upload_video(video_path: str, title: str, description: str):
    result = subprocess.run(
        ["python3", "upload_youtube.py",
         "--video", video_path,
         "--title", title,
         "--description", description],
        capture_output=True, text=True,
        cwd=Path(__file__).parent
    )
    if result.returncode == 0:
        for line in result.stdout.splitlines():
            if "youtube.com/shorts/" in line:
                return line.strip()
    print(f"  ❌ Upload error:\n{result.stderr[-500:]}")
    return None


def main():
    parser = argparse.ArgumentParser(description="RunClaw 8-posts/day YouTube scheduler")
    parser.add_argument("--dry-run", action="store_true", help="Preview schedule, don't upload")
    parser.add_argument("--add", nargs=3, metavar=("VIDEO", "TITLE", "DESCRIPTION"),
                        help="Add a video to the queue")
    args = parser.parse_args()

    # ── Add to queue ──────────────────────────────────────────────
    if args.add:
        video, title, desc = args.add
        if not Path(video).exists() and not Path(Path(__file__).parent / video).exists():
            print(f"⚠️  Warning: video file not found at '{video}'")
        queue = load_queue()
        queue.append({"video": video, "title": title, "description": desc})
        save_queue(queue)
        print(f"✅ Added: {title}")
        print(f"   Queue: {len(queue)} video(s)")
        return

    # ── Dry run ───────────────────────────────────────────────────
    queue = load_queue()

    if args.dry_run:
        if not queue:
            print("⚠️  Queue is empty. Add videos first with --add.")
            return

        print(f"\n📅 RunClaw Upload Schedule — 8 posts/day\n")
        print(f"   Videos in queue: {len(queue)}")
        print(f"   Slots: 8am, 9am, 12pm, 1pm, 3pm, 5pm, 7pm, 9pm CST\n")

        slots = get_upcoming_slots(40)
        last_day = None
        for i, (post_time, label) in enumerate(slots):
            day_str = post_time.strftime("%A, %B %d")
            if day_str != last_day:
                print(f"\n  📆 {day_str}")
                last_day = day_str
            video = queue[i % len(queue)]
            title_short = video["title"][:55] + "..." if len(video["title"]) > 55 else video["title"]
            print(f"    {post_time.strftime('%I:%M %p')} → {title_short}")
        return

    # ── Live scheduler ────────────────────────────────────────────
    if not queue:
        print("❌ Queue is empty. Add videos first:")
        print('   python3 schedule_upload.py --add out/deploy-short-v2.mp4 "Title" "Description"')
        return

    print("🚀 RunClaw Scheduler — 8 posts/day")
    print(f"   {len(queue)} video(s) in queue (cycling)")
    print(f"   Posting at: 8am, 9am, 12pm, 1pm, 3pm, 5pm, 7pm, 9pm CST")
    print("   Ctrl+C to stop\n")

    post_count = 0

    while True:
        queue = load_queue()
        if not queue:
            print("Queue empty — stopping.")
            break

        slots = get_upcoming_slots(1)
        if not slots:
            break

        post_time, label = slots[0]
        now = datetime.now(TZ)
        wait_seconds = (post_time - now).total_seconds()

        video = queue[post_count % len(queue)]
        wait_min = int(wait_seconds / 60)
        wait_hr  = wait_min // 60
        wait_rem = wait_min % 60

        print(f"⏳ [{post_count + 1}] Next: {label}")
        print(f"   Title: {video['title'][:60]}")
        if wait_hr > 0:
            print(f"   Waiting: {wait_hr}h {wait_rem}m\n")
        else:
            print(f"   Waiting: {wait_min}m\n")

        time.sleep(max(wait_seconds, 0))

        print(f"📤 Posting: {video['title'][:60]}")
        url = upload_video(video["video"], video["title"], video["description"])

        if url:
            print(f"✅ Live: {url}\n")
            log_upload({
                "post_number": post_count + 1,
                "timestamp": datetime.now(TZ).isoformat(),
                "slot": label,
                "title": video["title"],
                "url": url,
            })
            post_count += 1
        else:
            print("⚠️  Upload failed — skipping to next slot\n")
            post_count += 1  # still advance so we don't retry same slot forever


if __name__ == "__main__":
    main()
