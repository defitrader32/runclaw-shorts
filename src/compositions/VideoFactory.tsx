/**
 * RunClaw Video Factory
 * 10 unique shorts using copywriting, social hooks & marketing psychology
 *
 * Psychology used per video:
 * V1 - Loss Aversion ("what you're losing right now")
 * V2 - Social Proof + Bandwagon
 * V3 - Contrast Effect (before/after)
 * V4 - Zero-Price Effect (free tier hook)
 * V5 - Authority + Curse of Knowledge (expert reveal)
 * V6 - Scarcity / Urgency
 * V7 - IKEA Effect (you built this)
 * V8 - Reciprocity (give value first)
 * V9 - Present Bias (immediate benefit)
 * V10 - Zeigarnik (open loop hook)
 */

import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
} from "remotion";
import { TransitionSeries, springTiming, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { loadFont } from "@remotion/google-fonts/Inter";
import { Particles } from "../components/Particles";
import { Logo } from "../components/Logo";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

// ─── Reusable primitives ───────────────────────────────────────────────────

const BG_DARK = "linear-gradient(160deg, #05080f 0%, #0d0b1a 100%)";
const BG_RED  = "linear-gradient(160deg, #0a0505 0%, #160808 100%)";
const BG_GREEN = "linear-gradient(160deg, #040d06 0%, #071410 100%)";
const PURPLE = "#6366f1";
const VIOLET = "#8b5cf6";
const GREEN  = "#34d399";
const RED    = "#f87171";
const MUTED  = "#94a3b8";
const WHITE  = "#f1f5f9";

const AnimIn: React.FC<{
  delay?: number;
  dir?: "up" | "left" | "right" | "scale";
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ delay = 0, dir = "up", children, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 180, stiffness: 120 }, durationInFrames: 28 });
  const opacity = interpolate(s, [0, 1], [0, 1]);
  const ty = dir === "up"    ? interpolate(s, [0, 1], [48, 0]) : 0;
  const tx = dir === "left"  ? interpolate(s, [0, 1], [-56, 0])
           : dir === "right" ? interpolate(s, [0, 1], [56, 0]) : 0;
  const sc = dir === "scale" ? interpolate(s, [0, 1], [0.7, 1]) : 1;

  return (
    <div style={{
      transform: `translateY(${ty}px) translateX(${tx}px) scale(${sc})`,
      opacity,
      fontFamily,
      ...style,
    }}>
      {children}
    </div>
  );
};

const CTAButton: React.FC<{ delay?: number; text?: string }> = ({
  delay = 50,
  text = "runclaw.run — Free to start",
}) => (
  <AnimIn delay={delay} dir="scale">
    <div style={{
      background: `linear-gradient(135deg, ${PURPLE}, ${VIOLET}, #a855f7)`,
      color: "white",
      fontSize: 28,
      fontFamily,
      fontWeight: 800,
      padding: "18px 44px",
      borderRadius: 100,
      textAlign: "center",
      boxShadow: "0 8px 32px rgba(99,102,241,0.5)",
      letterSpacing: "-0.3px",
    }}>
      {text}
    </div>
  </AnimIn>
);

const OutroSlide: React.FC<{ headline: string; sub: string; ctaText?: string }> = ({
  headline, sub, ctaText,
}) => {
  const frame = useCurrentFrame();
  const glow = 1 + Math.sin(frame * 0.07) * 0.018;
  return (
    <AbsoluteFill style={{
      background: BG_DARK,
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: 64, gap: 28,
    }}>
      <Particles />
      <div style={{
        position: "absolute", width: 340, height: 340, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(99,102,241,0.14) 0%, transparent 70%)",
        transform: `scale(${glow})`,
      }} />
      <Logo delay={5} size="lg" />
      <AnimIn delay={15} style={{ color: WHITE, fontSize: 48, fontWeight: 900, textAlign: "center", lineHeight: 1.2, letterSpacing: "-0.8px" }}>
        {headline}
      </AnimIn>
      <AnimIn delay={28} style={{ color: MUTED, fontSize: 32, fontWeight: 500, textAlign: "center", lineHeight: 1.5 }}>
        {sub}
      </AnimIn>
      <CTAButton delay={44} text={ctaText} />
    </AbsoluteFill>
  );
};

// ─── VIDEO 1: Loss Aversion ─────────────────────────────────────────────────
// Hook: "Right now your API keys are on someone else's server. Every minute you wait."

const V1Scene1 = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame * 0.08) * 0.04;
  return (
    <AbsoluteFill style={{ background: BG_RED, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 64, gap: 28 }}>
      <Particles />
      <div style={{ fontSize: 110, transform: `scale(${pulse})`, filter: "drop-shadow(0 0 30px rgba(248,113,113,0.5))" }}>⚠️</div>
      <AnimIn delay={5} style={{ color: RED, fontSize: 46, fontWeight: 900, textAlign: "center", lineHeight: 1.2 }}>
        Right now...
      </AnimIn>
      <AnimIn delay={18} style={{ color: WHITE, fontSize: 38, fontWeight: 700, textAlign: "center", lineHeight: 1.3 }}>
        Your API keys are sitting on someone else's server.
      </AnimIn>
      <AnimIn delay={35} style={{ color: MUTED, fontSize: 30, fontWeight: 500, textAlign: "center" }}>
        Every minute you wait is a minute they could leak.
      </AnimIn>
    </AbsoluteFill>
  );
};

export const V1LossAversion: React.FC = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={130}><V1Scene1 /></TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={springTiming({ config: { damping: 200 }, durationInFrames: 20 })} />
    <TransitionSeries.Sequence durationInFrames={160}>
      <OutroSlide
        headline="Move your AI to your own server."
        sub="Zero-knowledge privacy. Deploy in 2 minutes."
        ctaText="Fix this now — runclaw.run"
      />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);

// ─── VIDEO 2: Social Proof ───────────────────────────────────────────────────
// Hook: "Devs are ditching cloud AI for this"

const V2Scene1 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stats = [
    { num: "2 min", label: "to deploy your first agent", delay: 10 },
    { num: "100%", label: "of your data stays on your server", delay: 25 },
    { num: "$0", label: "to start — free tier available", delay: 40 },
  ];
  return (
    <AbsoluteFill style={{ background: BG_DARK, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 56, gap: 24 }}>
      <Particles />
      <AnimIn delay={0} style={{ color: MUTED, fontSize: 34, fontWeight: 600, textAlign: "center", marginBottom: 8 }}>
        Devs are ditching cloud AI for this 👇
      </AnimIn>
      {stats.map(({ num, label, delay }) => {
        const s = spring({ frame: frame - delay, fps, config: { damping: 200 } });
        return (
          <div key={num} style={{
            opacity: interpolate(s, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(s, [0, 1], [30, 0])}px)`,
            background: "rgba(99,102,241,0.08)",
            border: "1px solid rgba(99,102,241,0.2)",
            borderRadius: 20,
            padding: "20px 32px",
            width: "100%",
            display: "flex", alignItems: "center", gap: 20,
          }}>
            <span style={{ color: PURPLE, fontSize: 52, fontFamily, fontWeight: 900, letterSpacing: "-2px", minWidth: 100 }}>{num}</span>
            <span style={{ color: WHITE, fontSize: 26, fontFamily, fontWeight: 500, lineHeight: 1.3 }}>{label}</span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export const V2SocialProof: React.FC = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={140}><V2Scene1 /></TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={springTiming({ config: { damping: 200 }, durationInFrames: 18 })} />
    <TransitionSeries.Sequence durationInFrames={160}>
      <OutroSlide
        headline="Self-hosted AI. No DevOps needed."
        sub="Your server. Your keys. Your agent."
        ctaText="runclaw.run — Start free"
      />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);

// ─── VIDEO 3: Contrast (Before/After) ───────────────────────────────────────

const V3Scene1 = () => (
  <AbsoluteFill style={{ background: BG_DARK, display: "flex", flexDirection: "column", padding: 48, gap: 0 }}>
    <Particles />
    {/* Before */}
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16, borderBottom: "1px solid rgba(255,255,255,0.08)", paddingBottom: 32 }}>
      <AnimIn delay={3} style={{ color: RED, fontSize: 26, fontFamily, fontWeight: 800, letterSpacing: "2px", textTransform: "uppercase" }}>❌ Before RunClaw</AnimIn>
      {["AWS docs. 3 hours. Still confused.", "API keys exposed to third parties.", "Shared infra. No real privacy.", "Server breaks. No one to call."].map((t, i) => (
        <AnimIn key={t} delay={10 + i * 12} style={{ color: "#64748b", fontSize: 26, fontFamily, fontWeight: 500 }}>• {t}</AnimIn>
      ))}
    </div>
    {/* After */}
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16, paddingTop: 32 }}>
      <AnimIn delay={55} style={{ color: GREEN, fontSize: 26, fontFamily, fontWeight: 800, letterSpacing: "2px", textTransform: "uppercase" }}>✅ After RunClaw</AnimIn>
      {["Click deploy. Done in 2 minutes.", "Keys encrypted in YOUR browser.", "Dedicated VPS. Yours alone.", "Full SSH access + dashboard."].map((t, i) => (
        <AnimIn key={t} delay={62 + i * 12} dir="right" style={{ color: WHITE, fontSize: 26, fontFamily, fontWeight: 500 }}>• {t}</AnimIn>
      ))}
    </div>
  </AbsoluteFill>
);

export const V3Contrast: React.FC = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={150}><V3Scene1 /></TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={springTiming({ config: { damping: 200 }, durationInFrames: 18 })} />
    <TransitionSeries.Sequence durationInFrames={160}>
      <OutroSlide headline="The easier way to self-host AI." sub="No Linux knowledge. No DevOps. Just yours." />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);

// ─── VIDEO 4: Zero-Price Effect ──────────────────────────────────────────────

const V4Scene1 = () => {
  const frame = useCurrentFrame();
  const bounce = Math.sin(frame * 0.1) * 8;
  return (
    <AbsoluteFill style={{ background: BG_GREEN, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 64, gap: 28 }}>
      <Particles />
      <div style={{ fontSize: 120, transform: `translateY(${bounce}px)`, filter: "drop-shadow(0 0 30px rgba(52,211,153,0.4))" }}>🆓</div>
      <AnimIn delay={5} style={{ color: GREEN, fontSize: 62, fontFamily, fontWeight: 900, textAlign: "center", letterSpacing: "-2px", textShadow: "0 0 40px rgba(52,211,153,0.3)" }}>
        FREE.
      </AnimIn>
      <AnimIn delay={20} style={{ color: WHITE, fontSize: 38, fontFamily, fontWeight: 700, textAlign: "center", lineHeight: 1.25 }}>
        Your first self-hosted AI agent costs $0.
      </AnimIn>
      <AnimIn delay={36} style={{ color: MUTED, fontSize: 30, fontFamily, fontWeight: 500, textAlign: "center", lineHeight: 1.5 }}>
        RunClaw is free for 1 agent. Pay Hetzner directly (~€4/mo). That's it.
      </AnimIn>
    </AbsoluteFill>
  );
};

export const V4FreeTier: React.FC = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={140}><V4Scene1 /></TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={springTiming({ config: { damping: 200 }, durationInFrames: 20 })} />
    <TransitionSeries.Sequence durationInFrames={160}>
      <OutroSlide headline="Start free. Own your AI forever." sub="Deploy 1 agent free. No catch. No credit card needed." ctaText="runclaw.run — It's free" />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);

// ─── VIDEO 5: Authority (Expert Reveal) ─────────────────────────────────────

const V5Scene1 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const steps = [
    { t: "Most AI tools store your API keys on their servers.", delay: 5, color: MUTED },
    { t: "They can read your prompts. Log your data. Sell it.", delay: 22, color: RED },
    { t: "Self-hosted AI fixes this.", delay: 40, color: WHITE },
    { t: "But setting up a VPS takes 3+ hours.", delay: 55, color: MUTED },
    { t: "RunClaw does it for you in 2 minutes.", delay: 72, color: GREEN },
  ];
  return (
    <AbsoluteFill style={{ background: BG_DARK, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 60, gap: 22 }}>
      <Particles />
      <AnimIn delay={0} style={{ color: PURPLE, fontSize: 28, fontFamily, fontWeight: 700, textAlign: "center", letterSpacing: "1px", textTransform: "uppercase", marginBottom: 8 }}>
        🔍 The truth about AI privacy
      </AnimIn>
      {steps.map(({ t, delay, color }) => {
        const s = spring({ frame: frame - delay, fps, config: { damping: 200 } });
        return (
          <div key={t} style={{
            color,
            fontSize: 30,
            fontFamily,
            fontWeight: 600,
            textAlign: "center",
            lineHeight: 1.4,
            opacity: interpolate(s, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(s, [0, 1], [24, 0])}px)`,
          }}>{t}</div>
        );
      })}
    </AbsoluteFill>
  );
};

export const V5Authority: React.FC = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={155}><V5Scene1 /></TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={springTiming({ config: { damping: 200 }, durationInFrames: 20 })} />
    <TransitionSeries.Sequence durationInFrames={155}>
      <OutroSlide headline="Private AI on your own server." sub="Zero-knowledge. Deploy in 2 min. Cancel anytime." />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);

// ─── VIDEO 6: Urgency/Scarcity ───────────────────────────────────────────────

const V6Scene1 = () => {
  const frame = useCurrentFrame();
  const countDown = Math.max(0, 60 - Math.floor(frame * 0.5));
  const red = interpolate(frame, [0, 60], [0.5, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: BG_DARK, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 64, gap: 28 }}>
      <Particles />
      <AnimIn delay={0} style={{ color: MUTED, fontSize: 34, fontFamily, fontWeight: 600, textAlign: "center" }}>
        Every second you use ChatGPT/Claude...
      </AnimIn>
      <AnimIn delay={15} style={{ color: RED, fontSize: 38, fontFamily, fontWeight: 800, textAlign: "center", lineHeight: 1.3 }}>
        ...your API keys & prompts are on their servers.
      </AnimIn>
      <AnimIn delay={32} dir="scale" style={{
        color: `rgba(248,113,113,${red})`,
        fontSize: 100, fontFamily, fontWeight: 900, letterSpacing: "-4px",
        textShadow: `0 0 60px rgba(248,113,113,${red * 0.6})`,
      }}>
        {String(countDown).padStart(2, "0")}s
      </AnimIn>
      <AnimIn delay={45} style={{ color: MUTED, fontSize: 28, fontFamily, fontWeight: 500, textAlign: "center" }}>
        That's how long it takes RunClaw to deploy your private agent.
      </AnimIn>
    </AbsoluteFill>
  );
};

export const V6Urgency: React.FC = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={145}><V6Scene1 /></TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={springTiming({ config: { damping: 200 }, durationInFrames: 18 })} />
    <TransitionSeries.Sequence durationInFrames={155}>
      <OutroSlide headline="Take back your AI privacy." sub="Self-hosted. Zero-knowledge. Your server." ctaText="runclaw.run — Do it now" />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);

// ─── VIDEO 7: IKEA Effect (You built this) ───────────────────────────────────

const V7Scene1 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const steps = [
    { icon: "1️⃣", text: "You paste your Hetzner token", delay: 8 },
    { icon: "2️⃣", text: "You pick your agent (OpenClaw, Goose...)", delay: 24 },
    { icon: "3️⃣", text: "You click Deploy", delay: 40 },
    { icon: "🤖", text: "YOUR agent. YOUR server. YOUR rules.", delay: 58, highlight: true },
  ];
  return (
    <AbsoluteFill style={{ background: BG_DARK, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 56, gap: 22 }}>
      <Particles />
      <AnimIn delay={0} style={{ color: WHITE, fontSize: 44, fontFamily, fontWeight: 900, textAlign: "center", lineHeight: 1.2, marginBottom: 8 }}>
        You built this AI setup.
      </AnimIn>
      {steps.map(({ icon, text, delay, highlight }) => {
        const s = spring({ frame: frame - delay, fps, config: { damping: 200 } });
        return (
          <div key={text} style={{
            display: "flex", alignItems: "center", gap: 18, width: "100%",
            background: highlight ? "rgba(52,211,153,0.1)" : "rgba(255,255,255,0.04)",
            border: `1px solid ${highlight ? "rgba(52,211,153,0.3)" : "rgba(255,255,255,0.07)"}`,
            borderRadius: 18, padding: "16px 24px",
            opacity: interpolate(s, [0, 1], [0, 1]),
            transform: `translateX(${interpolate(s, [0, 1], [-50, 0])}px)`,
          }}>
            <span style={{ fontSize: 36 }}>{icon}</span>
            <span style={{ color: highlight ? GREEN : WHITE, fontSize: 28, fontFamily, fontWeight: highlight ? 700 : 500, lineHeight: 1.3 }}>{text}</span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export const V7IKEAEffect: React.FC = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={150}><V7Scene1 /></TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={springTiming({ config: { damping: 200 }, durationInFrames: 20 })} />
    <TransitionSeries.Sequence durationInFrames={160}>
      <OutroSlide headline="Your agent. Your way." sub="Deploy in 2 min. Full root access. Cancel anytime." />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);

// ─── VIDEO 8: Reciprocity (Give value first) ─────────────────────────────────

const V8Scene1 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tips = [
    { icon: "💡", text: "Self-hosted AI = your keys never leave your machine", delay: 5 },
    { icon: "💡", text: "Hetzner VPS = from €4.15/mo. Cheapest way to run AI.", delay: 22 },
    { icon: "💡", text: "OpenClaw, Agent Zero, Goose = top open-source agents", delay: 39 },
    { icon: "💡", text: "RunClaw deploys all of this in 2 minutes flat.", delay: 56 },
  ];
  return (
    <AbsoluteFill style={{ background: BG_DARK, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 52, gap: 20 }}>
      <Particles />
      <AnimIn delay={0} style={{ color: PURPLE, fontSize: 30, fontFamily, fontWeight: 700, textAlign: "center", letterSpacing: "0.5px", marginBottom: 8 }}>
        Free AI hosting cheatsheet 🧵
      </AnimIn>
      {tips.map(({ icon, text, delay }) => {
        const s = spring({ frame: frame - delay, fps, config: { damping: 200 } });
        return (
          <div key={text} style={{
            display: "flex", alignItems: "flex-start", gap: 16, width: "100%",
            background: "rgba(99,102,241,0.07)",
            border: "1px solid rgba(99,102,241,0.18)",
            borderRadius: 16, padding: "14px 20px",
            opacity: interpolate(s, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(s, [0, 1], [24, 0])}px)`,
          }}>
            <span style={{ fontSize: 30, flexShrink: 0 }}>{icon}</span>
            <span style={{ color: WHITE, fontSize: 26, fontFamily, fontWeight: 500, lineHeight: 1.4 }}>{text}</span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export const V8Reciprocity: React.FC = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={150}><V8Scene1 /></TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={springTiming({ config: { damping: 200 }, durationInFrames: 18 })} />
    <TransitionSeries.Sequence durationInFrames={160}>
      <OutroSlide headline="RunClaw automates all of this." sub="Deploy your private AI agent in 2 minutes. Free to start." />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);

// ─── VIDEO 9: Present Bias ───────────────────────────────────────────────────

const V9Scene1 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeline = [
    { time: "2 min ago", event: "Clicked deploy on RunClaw", color: MUTED, delay: 5 },
    { time: "1 min ago", event: "Hetzner VPS provisioned ✅", color: MUTED, delay: 20 },
    { time: "30s ago", event: "Agent installed & configured ✅", color: MUTED, delay: 35 },
    { time: "NOW", event: "🟢 Your private AI is live.", color: GREEN, delay: 52 },
  ];
  return (
    <AbsoluteFill style={{ background: BG_DARK, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 56, gap: 20 }}>
      <Particles />
      <AnimIn delay={0} style={{ color: WHITE, fontSize: 42, fontFamily, fontWeight: 900, textAlign: "center", lineHeight: 1.2, marginBottom: 8 }}>
        What happens the minute you sign up:
      </AnimIn>
      {timeline.map(({ time, event, color, delay }) => {
        const s = spring({ frame: frame - delay, fps, config: { damping: 200 } });
        return (
          <div key={event} style={{
            display: "flex", alignItems: "center", gap: 20, width: "100%",
            opacity: interpolate(s, [0, 1], [0, 1]),
            transform: `translateX(${interpolate(s, [0, 1], [-40, 0])}px)`,
          }}>
            <span style={{ color: PURPLE, fontSize: 20, fontFamily, fontWeight: 700, minWidth: 90, textAlign: "right" }}>{time}</span>
            <div style={{ width: 2, height: 36, background: "rgba(99,102,241,0.3)", flexShrink: 0 }} />
            <span style={{ color, fontSize: 28, fontFamily, fontWeight: 600, lineHeight: 1.3 }}>{event}</span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export const V9PresentBias: React.FC = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={150}><V9Scene1 /></TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={springTiming({ config: { damping: 200 }, durationInFrames: 18 })} />
    <TransitionSeries.Sequence durationInFrames={160}>
      <OutroSlide headline="Your AI is live in 2 minutes." sub="Not tomorrow. Right now. Free to start." ctaText="runclaw.run — Start now" />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);

// ─── VIDEO 10: Zeigarnik (Open loop hook) ────────────────────────────────────

const V10Scene1 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dots = Math.floor(frame / 15) % 4;
  const dotStr = ".".repeat(dots);
  return (
    <AbsoluteFill style={{ background: BG_DARK, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 64, gap: 32 }}>
      <Particles />
      <AnimIn delay={0} style={{ color: MUTED, fontSize: 36, fontFamily, fontWeight: 600, textAlign: "center" }}>
        Most devs don't know this exists{dotStr}
      </AnimIn>
      <AnimIn delay={18} style={{ color: WHITE, fontSize: 50, fontFamily, fontWeight: 900, textAlign: "center", lineHeight: 1.2, letterSpacing: "-1px" }}>
        You can self-host an AI agent WITHOUT knowing Linux.
      </AnimIn>
      <AnimIn delay={40} style={{ color: MUTED, fontSize: 30, fontFamily, fontWeight: 500, textAlign: "center", lineHeight: 1.5 }}>
        No terminal. No Docker. No AWS. Just a Hetzner token and 2 minutes.
      </AnimIn>
      <AnimIn delay={60} dir="scale" style={{
        background: "rgba(99,102,241,0.15)",
        border: "1px solid rgba(99,102,241,0.35)",
        borderRadius: 16, padding: "14px 28px",
        color: "#a5b4fc", fontSize: 28, fontFamily, fontWeight: 700, textAlign: "center",
      }}>
        The tool: RunClaw 👇
      </AnimIn>
    </AbsoluteFill>
  );
};

export const V10Zeigarnik: React.FC = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={150}><V10Scene1 /></TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={springTiming({ config: { damping: 200 }, durationInFrames: 20 })} />
    <TransitionSeries.Sequence durationInFrames={160}>
      <OutroSlide headline="The easiest way to self-host AI." sub="Deploy your private agent in 2 minutes. No tech skills needed." />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);
