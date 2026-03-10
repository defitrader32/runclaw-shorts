import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export { fontFamily as interFont };

interface AnimatedTextProps {
  text: string;
  delay?: number;
  style?: React.CSSProperties;
  direction?: "up" | "left" | "right";
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  delay = 0,
  style = {},
  direction = "up",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - delay,
    fps,
    config: { damping: 180, stiffness: 120 },
    durationInFrames: 25,
  });

  const translateY = direction === "up" ? interpolate(entrance, [0, 1], [50, 0]) : 0;
  const translateX =
    direction === "left"
      ? interpolate(entrance, [0, 1], [-60, 0])
      : direction === "right"
      ? interpolate(entrance, [0, 1], [60, 0])
      : 0;
  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const scale = interpolate(entrance, [0, 1], [0.92, 1]);

  return (
    <div
      style={{
        transform: `translateY(${translateY}px) translateX(${translateX}px) scale(${scale})`,
        opacity,
        fontFamily,
        ...style,
      }}
    >
      {text}
    </div>
  );
};
