#!/usr/bin/env python3
"""
RunClaw YouTube Shorts Auto-Uploader
Usage: python3 upload_youtube.py --video out/deploy-short.mp4 --title "Your title" --description "Your description"
"""

import argparse
import os
import sys
import pickle
from pathlib import Path

from google_auth_oauthlib.flow import InstalledAppFlow
from google.auth.transport.requests import Request
from googleapiclient.discovery import build
from googleapiclient.http import MediaFileUpload

SCOPES = ["https://www.googleapis.com/auth/youtube.upload"]
CLIENT_SECRETS = Path(__file__).parent / "client_secrets.json"
TOKEN_FILE = Path(__file__).parent / "youtube_token.pkl"

DEFAULTS = {
    "description": (
        "Deploy your own self-hosted AI agent in minutes — no coding required.\n\n"
        "🔗 Try it free: https://runclaw.run\n\n"
        "#RunClaw #AIAgent #SelfHosted #AI #Tech #OpenClaw #PrivacyFirst"
    ),
    "tags": ["RunClaw", "AI agent", "self-hosted AI", "OpenClaw", "privacy", "tech", "AI tools"],
    "category_id": "28",  # Science & Technology
}


def get_authenticated_service():
    creds = None

    # Load saved token if it exists
    if TOKEN_FILE.exists():
        with open(TOKEN_FILE, "rb") as f:
            creds = pickle.load(f)

    # Refresh or re-authenticate
    if not creds or not creds.valid:
        if creds and creds.expired and creds.refresh_token:
            creds.refresh(Request())
        else:
            flow = InstalledAppFlow.from_client_secrets_file(str(CLIENT_SECRETS), SCOPES)
            creds = flow.run_local_server(port=0)

        # Save for next time
        with open(TOKEN_FILE, "wb") as f:
            pickle.dump(creds, f)

    return build("youtube", "v3", credentials=creds)


def upload_video(youtube, video_path: str, title: str, description: str, tags: list):
    print(f"\n📤 Uploading: {video_path}")
    print(f"   Title: {title}")

    body = {
        "snippet": {
            "title": title,
            "description": description,
            "tags": tags,
            "categoryId": DEFAULTS["category_id"],
        },
        "status": {
            "privacyStatus": "public",  # change to "private" to review before publishing
            "selfDeclaredMadeForKids": False,
        },
    }

    media = MediaFileUpload(
        video_path,
        mimetype="video/mp4",
        resumable=True,
        chunksize=1024 * 1024,
    )

    request = youtube.videos().insert(
        part=",".join(body.keys()),
        body=body,
        media_body=media,
    )

    response = None
    while response is None:
        status, response = request.next_chunk()
        if status:
            pct = int(status.progress() * 100)
            print(f"   Progress: {pct}%", end="\r")

    video_id = response["id"]
    print(f"\n✅ Uploaded! https://youtube.com/shorts/{video_id}")
    return video_id


def main():
    parser = argparse.ArgumentParser(description="Upload RunClaw videos to YouTube Shorts")
    parser.add_argument("--video", required=True, help="Path to the MP4 file")
    parser.add_argument("--title", required=True, help="Video title")
    parser.add_argument("--description", default=DEFAULTS["description"], help="Video description")
    parser.add_argument("--tags", nargs="+", default=DEFAULTS["tags"], help="Video tags")
    parser.add_argument("--private", action="store_true", help="Upload as private (review before publishing)")
    args = parser.parse_args()

    if not os.path.exists(args.video):
        print(f"❌ Video file not found: {args.video}")
        sys.exit(1)

    print("🔐 Authenticating with YouTube...")
    youtube = get_authenticated_service()

    upload_video(
        youtube=youtube,
        video_path=args.video,
        title=args.title,
        description=args.description,
        tags=args.tags,
    )


if __name__ == "__main__":
    main()
