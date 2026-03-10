import { useCurrentFrame } from "remotion";

const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: (i * 137.5) % 100,
  y: (i * 73.1) % 100,
  size: 2 + (i % 4),
  speed: 0.3 + (i % 5) * 0.15,
  opacity: 0.15 + (i % 4) * 0.08,
  hue: 240 + (i % 3) * 30,
}));

export const Particles: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      {PARTICLES.map((p) => {
        const yOffset = (frame * p.speed) % 110;
        const xWave = Math.sin(frame * 0.02 + p.id) * 3;

        return (
          <div
            key={p.id}
            style={{
              position: "absolute",
              left: `${p.x + xWave}%`,
              top: `${(p.y - yOffset + 110) % 110 - 5}%`,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              background: `hsl(${p.hue}, 80%, 70%)`,
              opacity: p.opacity,
              filter: "blur(0.5px)",
            }}
          />
        );
      })}
    </div>
  );
};
