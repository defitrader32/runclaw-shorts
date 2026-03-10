import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { fade } from "@remotion/transitions/fade";
import { AnimatedText, interFont } from "../components/AnimatedText";
import { Logo } from "../components/Logo";
import { Particles } from "../components/Particles";

interface DeployShortProps {
  headline: string;
  subtext: string;
  cta: string;
}

const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bgPulse = interpolate(Math.sin(frame * 0.04), [-1, 1], [0, 1]);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, #09090f 0%, #0f0a1e 50%, #130a1f 100%)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 64,
        gap: 36,
      }}
    >
      <Particles />

      {/* Emoji with bounce */}
      <div style={{
        fontSize: 110,
        filter: "drop-shadow(0 8px 32px rgba(248,113,113,0.4))",
        transform: `translateY(${Math.sin(frame * 0.08) * 6}px)`,
      }}>
        😤
      </div>

      <AnimatedText
        text="Self-hosting an AI agent:"
        delay={5}
        style={{
          color: "#94a3b8",
          fontSize: 38,
          fontWeight: 600,
          textAlign: "center",
        }}
      />
      <AnimatedText
        text="3 hours. 47 tabs. Still broken."
        delay={18}
        style={{
          color: "#f87171",
          fontSize: 46,
          fontWeight: 800,
          textAlign: "center",
          lineHeight: 1.2,
          textShadow: "0 0 40px rgba(248,113,113,0.3)",
        }}
      />
      <AnimatedText
        text="There's a better way 👇"
        delay={38}
        style={{
          color: "#e2e8f0",
          fontSize: 36,
          fontWeight: 600,
          textAlign: "center",
        }}
      />
    </AbsoluteFill>
  );
};

const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const timerProgress = interpolate(frame, [5, 100], [0, 120], {
    extrapolateRight: "clamp",
  });
  const minutes = Math.floor(timerProgress / 60);
  const seconds = Math.floor(timerProgress % 60);
  const timerText = `${minutes}:${seconds.toString().padStart(2, "0")}`;

  const timerGlow = interpolate(Math.sin(frame * 0.1), [-1, 1], [0.6, 1.0]);

  const steps = [
    { icon: "🖥️", label: "Hetzner VPS provisioned", showAt: 15 },
    { icon: "🤖", label: "OpenClaw installed", showAt: 32 },
    { icon: "🔑", label: "LLM keys configured", showAt: 49 },
    { icon: "🟢", label: "Your agent is LIVE", showAt: 66 },
  ];

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(160deg, #05080f 0%, #080f1a 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 56,
        gap: 28,
      }}
    >
      <Particles />

      <AnimatedText
        text="With RunClaw:"
        delay={0}
        style={{
          color: "#6366f1",
          fontSize: 36,
          fontWeight: 700,
          textAlign: "center",
          letterSpacing: "0.5px",
          textTransform: "uppercase",
        }}
      />

      {/* Timer */}
      <div style={{
        color: "#a5b4fc",
        fontSize: 96,
        fontFamily: interFont,
        fontWeight: 900,
        letterSpacing: "-4px",
        opacity: timerGlow,
        textShadow: `0 0 60px rgba(99,102,241,${timerGlow * 0.7})`,
      }}>
        {timerText}
      </div>

      <div style={{
        color: "#475569",
        fontSize: 26,
        fontFamily: interFont,
        fontWeight: 600,
        letterSpacing: "2px",
        textTransform: "uppercase",
        marginTop: -16,
      }}>
        minutes to deploy ⚡
      </div>

      {/* Steps */}
      <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 12, width: "100%" }}>
        {steps.map(({ icon, label, showAt }) => {
          const entrance = spring({
            frame: frame - showAt,
            fps,
            config: { damping: 200 },
          });
          return (
            <div
              key={label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                opacity: interpolate(entrance, [0, 1], [0, 1]),
                transform: `translateX(${interpolate(entrance, [0, 1], [-40, 0])}px)`,
                background: "rgba(99,102,241,0.08)",
                border: "1px solid rgba(99,102,241,0.2)",
                borderRadius: 16,
                padding: "14px 20px",
              }}
            >
              <span style={{ fontSize: 32 }}>{icon}</span>
              <span style={{ color: "#e2e8f0", fontSize: 28, fontFamily: interFont, fontWeight: 600 }}>
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Scene3: React.FC<{ subtext: string; cta: string }> = ({ subtext, cta }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const glowScale = 1 + Math.sin(frame * 0.07) * 0.015;

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(160deg, #05080f 0%, #0f0b20 50%, #130d25 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 64,
        gap: 32,
      }}
    >
      <Particles />

      {/* Glow orb behind logo */}
      <div style={{
        position: "absolute",
        width: 300,
        height: 300,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)",
        transform: `scale(${glowScale})`,
      }} />

      <Logo delay={5} size="lg" />

      <AnimatedText
        text="Deploy your own AI agent"
        delay={15}
        style={{
          color: "white",
          fontSize: 54,
          fontWeight: 900,
          textAlign: "center",
          lineHeight: 1.15,
          letterSpacing: "-1px",
        }}
      />
      <AnimatedText
        text={subtext}
        delay={28}
        style={{
          color: "#94a3b8",
          fontSize: 34,
          fontWeight: 500,
          textAlign: "center",
          lineHeight: 1.45,
        }}
      />

      {/* CTA button */}
      <div style={{ marginTop: 8 }}>
        <AnimatedText
          text={cta}
          delay={45}
          style={{
            background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)",
            color: "white",
            fontSize: 30,
            fontWeight: 800,
            padding: "18px 44px",
            borderRadius: 100,
            textAlign: "center",
            boxShadow: "0 8px 32px rgba(99,102,241,0.45)",
            letterSpacing: "-0.3px",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

export const DeployShort: React.FC<DeployShortProps> = ({ headline, subtext, cta }) => {
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={120}>
        <Scene1 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={springTiming({ config: { damping: 200 }, durationInFrames: 20 })}
      />
      <TransitionSeries.Sequence durationInFrames={140}>
        <Scene2 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming({ config: { damping: 200 }, durationInFrames: 18 })}
      />
      <TransitionSeries.Sequence durationInFrames={160}>
        <Scene3 subtext={subtext} cta={cta} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
