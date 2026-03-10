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

interface TransformationShortProps {
  headline: string;
  subtext: string;
  cta: string;
}

const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const wobble = Math.sin(frame * 0.12) * 5;

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(160deg, #0a0508 0%, #130812 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 64,
        gap: 30,
      }}
    >
      <Particles />

      <div style={{ fontSize: 120, transform: `rotate(${wobble}deg)`, filter: "drop-shadow(0 8px 24px rgba(248,113,113,0.3))" }}>
        😵‍💫
      </div>

      <AnimatedText text={`"I want my own AI agent"`} delay={5} style={{
        color: "#e2e8f0",
        fontSize: 44,
        fontWeight: 800,
        textAlign: "center",
        fontStyle: "italic",
        letterSpacing: "-0.5px",
        lineHeight: 1.2,
      }} />
      <AnimatedText text="But I don't know Linux." delay={20} style={{
        color: "#f87171",
        fontSize: 38,
        fontWeight: 700,
        textAlign: "center",
      }} />
      <AnimatedText text="Or Docker. Or SSH. Or terminals..." delay={36} style={{
        color: "#475569",
        fontSize: 32,
        fontWeight: 500,
        textAlign: "center",
      }} />
    </AbsoluteFill>
  );
};

const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const steps = [
    { num: "1", text: "Go to runclaw.run", delay: 5 },
    { num: "2", text: "Paste your Hetzner token", delay: 22 },
    { num: "3", text: 'Click "Deploy"', delay: 39 },
    { num: "✓", text: "Agent is live. Done.", delay: 56, highlight: true },
  ];

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(160deg, #040d06 0%, #071410 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 56,
        gap: 24,
      }}
    >
      <Particles />

      <AnimatedText text="Then I found RunClaw." delay={0} style={{
        color: "#34d399",
        fontSize: 50,
        fontWeight: 900,
        textAlign: "center",
        letterSpacing: "-1px",
        textShadow: "0 0 40px rgba(52,211,153,0.3)",
        marginBottom: 8,
      }} />

      {steps.map(({ num, text, delay, highlight }) => {
        const entrance = spring({ frame: frame - delay, fps, config: { damping: 200 } });
        const opacity = interpolate(entrance, [0, 1], [0, 1]);
        const translateX = interpolate(entrance, [0, 1], [-50, 0]);

        return (
          <div key={text} style={{
            opacity,
            transform: `translateX(${translateX}px)`,
            display: "flex",
            alignItems: "center",
            gap: 20,
            width: "100%",
            background: highlight
              ? "rgba(52,211,153,0.1)"
              : "rgba(255,255,255,0.04)",
            border: highlight
              ? "1px solid rgba(52,211,153,0.3)"
              : "1px solid rgba(255,255,255,0.06)",
            borderRadius: 18,
            padding: "16px 24px",
          }}>
            <div style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              background: highlight
                ? "rgba(52,211,153,0.2)"
                : "rgba(99,102,241,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: highlight ? "#34d399" : "#a5b4fc",
              fontSize: 22,
              fontFamily: interFont,
              fontWeight: 800,
              flexShrink: 0,
            }}>
              {num}
            </div>
            <span style={{
              color: highlight ? "#34d399" : "#e2e8f0",
              fontSize: 30,
              fontFamily: interFont,
              fontWeight: highlight ? 700 : 500,
            }}>
              {text}
            </span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const Scene3: React.FC<{ headline: string; subtext: string; cta: string }> = ({ headline, subtext, cta }) => {
  const frame = useCurrentFrame();
  const glowPulse = 1 + Math.sin(frame * 0.07) * 0.02;
  const robotBounce = Math.sin(frame * 0.08) * 8;

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(160deg, #05080f 0%, #0f0b20 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 64,
        gap: 28,
      }}
    >
      <Particles />
      <div style={{
        position: "absolute",
        width: 340,
        height: 340,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)",
        transform: `scale(${glowPulse})`,
      }} />

      <div style={{
        fontSize: 100,
        transform: `translateY(${robotBounce}px)`,
        filter: "drop-shadow(0 0 30px rgba(99,102,241,0.5))",
      }}>
        🤖
      </div>

      <Logo delay={5} size="lg" />

      <AnimatedText text={headline} delay={15} style={{
        color: "white",
        fontSize: 46,
        fontWeight: 900,
        textAlign: "center",
        lineHeight: 1.2,
        letterSpacing: "-0.8px",
      }} />
      <AnimatedText text={subtext} delay={28} style={{
        color: "#94a3b8",
        fontSize: 32,
        fontWeight: 500,
        textAlign: "center",
        lineHeight: 1.5,
      }} />
      <AnimatedText text={cta} delay={44} style={{
        background: "linear-gradient(135deg, #6366f1, #8b5cf6, #a855f7)",
        color: "white",
        fontSize: 30,
        fontWeight: 800,
        padding: "18px 44px",
        borderRadius: 100,
        textAlign: "center",
        boxShadow: "0 8px 32px rgba(99,102,241,0.5)",
      }} />
    </AbsoluteFill>
  );
};

export const TransformationShort: React.FC<TransformationShortProps> = ({ headline, subtext, cta }) => {
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={120}>
        <Scene1 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-left" })}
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
        <Scene3 headline={headline} subtext={subtext} cta={cta} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
