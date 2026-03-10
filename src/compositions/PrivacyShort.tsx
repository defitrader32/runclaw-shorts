import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { fade } from "@remotion/transitions/fade";
import { AnimatedText, interFont } from "../components/AnimatedText";
import { Logo } from "../components/Logo";
import { Particles } from "../components/Particles";

interface PrivacyShortProps {
  headline: string;
  subtext: string;
  cta: string;
}

const Scene1: React.FC = () => {
  const frame = useCurrentFrame();

  const redPulse = interpolate(Math.sin(frame * 0.06), [-1, 1], [0.7, 1.0]);

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(160deg, #0a0505 0%, #150808 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 64,
        gap: 32,
      }}
    >
      <Particles />

      <div style={{
        fontSize: 110,
        opacity: redPulse,
        filter: `drop-shadow(0 0 30px rgba(248,113,113,${redPulse * 0.6}))`,
        transform: `scale(${redPulse * 0.05 + 0.95})`,
      }}>
        🔑
      </div>

      <AnimatedText
        text="Every AI tool you use..."
        delay={5}
        style={{
          color: "#94a3b8",
          fontSize: 40,
          fontWeight: 600,
          textAlign: "center",
        }}
      />
      <AnimatedText
        text="Has your API keys."
        delay={20}
        style={{
          color: "#f87171",
          fontSize: 54,
          fontWeight: 900,
          textAlign: "center",
          letterSpacing: "-1px",
          textShadow: "0 0 50px rgba(248,113,113,0.4)",
        }}
      />
      <AnimatedText
        text="On their servers. Not yours."
        delay={38}
        style={{
          color: "#64748b",
          fontSize: 34,
          fontWeight: 500,
          textAlign: "center",
          lineHeight: 1.4,
        }}
      />
    </AbsoluteFill>
  );
};

const ComparisonRow: React.FC<{
  label: string;
  bad: string;
  good: string;
  delay: number;
}> = ({ label, bad, good, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame: frame - delay, fps, config: { damping: 200 } });
  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const translateY = interpolate(entrance, [0, 1], [24, 0]);

  return (
    <div style={{ opacity, transform: `translateY(${translateY}px)`, width: "100%" }}>
      <div style={{
        color: "#475569",
        fontSize: 20,
        fontFamily: interFont,
        fontWeight: 600,
        textTransform: "uppercase",
        letterSpacing: "1px",
        marginBottom: 6,
      }}>
        {label}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <div style={{
          background: "rgba(248,113,113,0.08)",
          border: "1px solid rgba(248,113,113,0.25)",
          borderRadius: 14,
          padding: "12px 16px",
          color: "#f87171",
          fontSize: 22,
          fontFamily: interFont,
          fontWeight: 600,
        }}>
          {bad}
        </div>
        <div style={{
          background: "rgba(52,211,153,0.08)",
          border: "1px solid rgba(52,211,153,0.25)",
          borderRadius: 14,
          padding: "12px 16px",
          color: "#34d399",
          fontSize: 22,
          fontFamily: interFont,
          fontWeight: 600,
        }}>
          {good}
        </div>
      </div>
    </div>
  );
};

const Scene2: React.FC = () => {
  const rows = [
    { label: "API keys stored", bad: "❌ Their servers", good: "✅ Your server", delay: 5 },
    { label: "Your data", bad: "❌ They log it", good: "✅ You control it", delay: 22 },
    { label: "Privacy", bad: "🤷 Trust us", good: "🔒 Zero-knowledge", delay: 39 },
    { label: "Cancel plan", bad: "❌ Data gone", good: "✅ Server stays yours", delay: 56 },
  ];

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(160deg, #050a0f 0%, #080f18 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 48,
        gap: 20,
      }}
    >
      <Particles />

      {/* Header */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, width: "100%", marginBottom: 4 }}>
        <div />
        <div style={{ color: "#f87171", fontSize: 26, fontFamily: interFont, fontWeight: 800, textAlign: "center" }}>
          Others
        </div>
        <div style={{ color: "#34d399", fontSize: 26, fontFamily: interFont, fontWeight: 800, textAlign: "center" }}>
          RunClaw
        </div>
      </div>

      {rows.map((r) => (
        <ComparisonRow key={r.label} {...r} />
      ))}
    </AbsoluteFill>
  );
};

const Scene3: React.FC<{ headline: string; subtext: string; cta: string }> = ({ headline, subtext, cta }) => {
  const frame = useCurrentFrame();
  const glowPulse = 1 + Math.sin(frame * 0.06) * 0.02;

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(160deg, #05080f 0%, #0f0b20 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 64,
        gap: 32,
      }}
    >
      <Particles />
      <div style={{
        position: "absolute",
        width: 320,
        height: 320,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)",
        transform: `scale(${glowPulse})`,
      }} />

      <Logo delay={5} size="lg" />

      <AnimatedText text={headline} delay={15} style={{
        color: "white",
        fontSize: 50,
        fontWeight: 900,
        textAlign: "center",
        lineHeight: 1.2,
        letterSpacing: "-1px",
      }} />
      <AnimatedText text={subtext} delay={28} style={{
        color: "#94a3b8",
        fontSize: 32,
        fontWeight: 500,
        textAlign: "center",
        lineHeight: 1.5,
      }} />
      <AnimatedText text={cta} delay={45} style={{
        background: "linear-gradient(135deg, #6366f1, #8b5cf6, #a855f7)",
        color: "white",
        fontSize: 30,
        fontWeight: 800,
        padding: "18px 44px",
        borderRadius: 100,
        textAlign: "center",
        boxShadow: "0 8px 32px rgba(99,102,241,0.45)",
      }} />
    </AbsoluteFill>
  );
};

export const PrivacyShort: React.FC<PrivacyShortProps> = ({ headline, subtext, cta }) => {
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={120}>
        <Scene1 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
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
