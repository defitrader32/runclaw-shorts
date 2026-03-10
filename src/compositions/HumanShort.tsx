/**
 * Human-style RunClaw Short
 * Uses:
 * - Remotion Video Toolkit: Audio, captions, TikTok-style word highlighting
 * - Qwen3 voiceover baked in via <Audio>
 * - Stock footage background (Pexels free URL)
 * - Animated text overlays with human feel
 */

import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
  Video,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";

const { fontFamily } = loadFont("normal", {
  weights: ["600", "700", "800", "900"],
  subsets: ["latin"],
});

// TikTok-style caption data for V10 voiceover
// timestamps in ms, matching the Qwen3 audio
const CAPTION_WORDS = [
  { text: "Most", fromMs: 0, toMs: 280 },
  { text: " developers", fromMs: 280, toMs: 700 },
  { text: " don't", fromMs: 700, toMs: 980 },
  { text: " know", fromMs: 980, toMs: 1200 },
  { text: " this", fromMs: 1200, toMs: 1420 },
  { text: " exists.", fromMs: 1420, toMs: 2000 },
  { text: " You", fromMs: 2200, toMs: 2450 },
  { text: " can", fromMs: 2450, toMs: 2700 },
  { text: " self-host", fromMs: 2700, toMs: 3200 },
  { text: " an AI agent", fromMs: 3200, toMs: 3900 },
  { text: " without", fromMs: 3900, toMs: 4300 },
  { text: " knowing", fromMs: 4300, toMs: 4700 },
  { text: " Linux.", fromMs: 4700, toMs: 5400 },
  { text: " No terminal.", fromMs: 5700, toMs: 6400 },
  { text: " No Docker.", fromMs: 6600, toMs: 7300 },
  { text: " No AWS.", fromMs: 7500, toMs: 8200 },
  { text: " Just a", fromMs: 8500, toMs: 8900 },
  { text: " Hetzner token", fromMs: 8900, toMs: 9600 },
  { text: " and 2 minutes.", fromMs: 9600, toMs: 10600 },
  { text: " The tool:", fromMs: 11000, toMs: 11600 },
  { text: " RunClaw.", fromMs: 11600, toMs: 12400 },
  { text: " runclaw.run", fromMs: 12600, toMs: 14000 },
];

// Caption component with TikTok-style word highlighting
const CaptionOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  // Group into lines of ~3-4 words
  const lines: typeof CAPTION_WORDS[] = [];
  let current: typeof CAPTION_WORDS = [];

  CAPTION_WORDS.forEach((word, i) => {
    current.push(word);
    if (current.length === 4 || i === CAPTION_WORDS.length - 1) {
      lines.push([...current]);
      current = [];
    }
  });

  // Find active line
  const activeLine = lines.find((line) => {
    const start = line[0].fromMs;
    const end = line[line.length - 1].toMs;
    return currentMs >= start - 100 && currentMs <= end + 300;
  });

  if (!activeLine) return null;

  const lineStart = activeLine[0].fromMs;
  const lineEntrance = spring({
    frame: frame - (lineStart / 1000) * fps,
    fps,
    config: { damping: 200 },
    durationInFrames: 12,
  });

  return (
    <div style={{
      position: "absolute",
      bottom: 220,
      left: 0,
      right: 0,
      display: "flex",
      justifyContent: "center",
      paddingHorizontal: 40,
      transform: `translateY(${interpolate(lineEntrance, [0, 1], [20, 0])}px)`,
      opacity: interpolate(lineEntrance, [0, 1], [0, 1]),
    }}>
      <div style={{
        background: "rgba(0,0,0,0.65)",
        borderRadius: 16,
        padding: "10px 22px",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: 4,
        maxWidth: 900,
      }}>
        {activeLine.map((word, i) => {
          const isActive = currentMs >= word.fromMs && currentMs < word.toMs;
          const wasSaid = currentMs >= word.toMs;

          return (
            <span key={i} style={{
              fontFamily,
              fontSize: 52,
              fontWeight: 800,
              color: isActive ? "#facc15" : wasSaid ? "rgba(255,255,255,0.7)" : "white",
              letterSpacing: "-0.5px",
              textShadow: isActive
                ? "0 2px 20px rgba(250,204,21,0.6)"
                : "0 2px 8px rgba(0,0,0,0.8)",
              transform: isActive ? "scale(1.08)" : "scale(1)",
              display: "inline-block",
              transition: "transform 0.1s",
            }}>
              {word.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

// Animated hook text at the top
const HookText: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 180 }, durationInFrames: 20 });

  return (
    <div style={{
      position: "absolute",
      top: 80,
      left: 0,
      right: 0,
      display: "flex",
      justifyContent: "center",
      transform: `translateY(${interpolate(entrance, [0, 1], [-30, 0])}px)`,
      opacity: interpolate(entrance, [0, 1], [0, 1]),
    }}>
      <div style={{
        background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
        borderRadius: 50,
        padding: "10px 28px",
        fontFamily,
        fontSize: 32,
        fontWeight: 800,
        color: "white",
        letterSpacing: "-0.3px",
        boxShadow: "0 4px 20px rgba(99,102,241,0.5)",
      }}>
        🤫 Most devs don't know this...
      </div>
    </div>
  );
};

// RunClaw CTA at the bottom
const CTAOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Show CTA from 11 seconds onward
  const showAt = 11 * fps;
  const entrance = spring({
    frame: frame - showAt,
    fps,
    config: { damping: 200 },
    durationInFrames: 18,
  });

  if (frame < showAt) return null;

  return (
    <div style={{
      position: "absolute",
      bottom: 80,
      left: 0,
      right: 0,
      display: "flex",
      justifyContent: "center",
      transform: `translateY(${interpolate(entrance, [0, 1], [40, 0])}px)`,
      opacity: interpolate(entrance, [0, 1], [0, 1]),
    }}>
      <div style={{
        background: "linear-gradient(135deg, #6366f1, #8b5cf6, #a855f7)",
        borderRadius: 100,
        padding: "16px 44px",
        fontFamily,
        fontSize: 34,
        fontWeight: 800,
        color: "white",
        letterSpacing: "-0.3px",
        boxShadow: "0 8px 32px rgba(99,102,241,0.5)",
      }}>
        runclaw.run — Free to start 🚀
      </div>
    </div>
  );
};

// Dark gradient overlay on the video
const VideoOverlay: React.FC = () => (
  <AbsoluteFill style={{
    background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.2) 40%, rgba(0,0,0,0.2) 60%, rgba(0,0,0,0.75) 100%)",
  }} />
);

export interface HumanShortProps {
  videoUrl: string;  // stock footage URL or local path
  audioFile: string; // voiceover wav file in public/audio/
}

export const HumanShort: React.FC<HumanShortProps> = ({ videoUrl, audioFile }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {/* Background stock footage - loops, muted */}
      <Video
        src={videoUrl}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
        muted
        loop
      />

      {/* Dark gradient overlay */}
      <VideoOverlay />

      {/* Qwen3 voiceover */}
      <Audio src={staticFile(audioFile)} volume={1} />

      {/* Hook badge at top */}
      <HookText />

      {/* TikTok-style captions */}
      <CaptionOverlay />

      {/* RunClaw CTA */}
      <CTAOverlay />
    </AbsoluteFill>
  );
};
