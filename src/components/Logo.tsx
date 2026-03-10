import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";

const { fontFamily } = loadFont("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});

export const Logo: React.FC<{ delay?: number; size?: "sm" | "md" | "lg" }> = ({
  delay = 0,
  size = "md",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - delay,
    fps,
    config: { damping: 15, stiffness: 180 },
    durationInFrames: 30,
  });

  const scale = interpolate(entrance, [0, 1], [0.4, 1]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);

  const sizes = {
    sm: { icon: 36, text: 22, gap: 8, radius: 9 },
    md: { icon: 52, text: 30, gap: 12, radius: 13 },
    lg: { icon: 68, text: 40, gap: 16, radius: 17 },
  };
  const s = sizes[size];

  return (
    <div
      style={{
        transform: `scale(${scale})`,
        opacity,
        display: "flex",
        alignItems: "center",
        gap: s.gap,
      }}
    >
      <div
        style={{
          width: s.icon,
          height: s.icon,
          borderRadius: s.radius,
          background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: s.icon * 0.55,
          boxShadow: "0 4px 20px rgba(99,102,241,0.5)",
        }}
      >
        🦀
      </div>
      <span
        style={{
          color: "white",
          fontSize: s.text,
          fontWeight: 800,
          letterSpacing: "-0.8px",
          fontFamily,
          textShadow: "0 2px 10px rgba(0,0,0,0.4)",
        }}
      >
        RunClaw
      </span>
    </div>
  );
};
