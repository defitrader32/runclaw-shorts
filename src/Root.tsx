import { Composition } from "remotion";
import { HumanShort } from "./compositions/HumanShort";
import { DeployShort } from "./compositions/DeployShort";
import { PrivacyShort } from "./compositions/PrivacyShort";
import { TransformationShort } from "./compositions/TransformationShort";
import {
  V1LossAversion,
  V2SocialProof,
  V3Contrast,
  V4FreeTier,
  V5Authority,
  V6Urgency,
  V7IKEAEffect,
  V8Reciprocity,
  V9PresentBias,
  V10Zeigarnik,
} from "./compositions/VideoFactory";

const COMMON = { fps: 30, width: 1080, height: 1920 };

// Free stock footage URLs (Mixkit - no key needed)

export const RemotionRoot: React.FC = () => (
  <>
    {/* Human-style with stock footage + voiceover + captions */}
    <Composition
      id="V10-Human"
      component={HumanShort}
      durationInFrames={420} // 14 seconds @ 30fps
      {...COMMON}
      defaultProps={{
        videoUrl: "https://assets.mixkit.co/videos/34538/34538-720.mp4",
        audioFile: "audio/V10-Zeigarnik.wav",
      }}
    />
    {/* Original 3 */}
    <Composition id="DeployShort" component={DeployShort} durationInFrames={450} {...COMMON}
      defaultProps={{ headline: "Deploy your own AI agent in 2 minutes", subtext: "No coding. No servers. Just yours.", cta: "runclaw.run — Free to start" }} />
    <Composition id="PrivacyShort" component={PrivacyShort} durationInFrames={450} {...COMMON}
      defaultProps={{ headline: "Your AI keys. Your server. Your privacy.", subtext: "Zero-knowledge hosting — we never see your data.", cta: "runclaw.run — Free to start" }} />
    <Composition id="TransformationShort" component={TransformationShort} durationInFrames={450} {...COMMON}
      defaultProps={{ headline: "I didn't know what a VPS was.", subtext: "Now I run my own private AI agent.", cta: "runclaw.run — Free to start" }} />

    {/* 10 Psychology-driven videos */}
    <Composition id="V1-LossAversion"   component={V1LossAversion}   durationInFrames={310} {...COMMON} defaultProps={{}} />
    <Composition id="V2-SocialProof"    component={V2SocialProof}    durationInFrames={320} {...COMMON} defaultProps={{}} />
    <Composition id="V3-Contrast"       component={V3Contrast}       durationInFrames={330} {...COMMON} defaultProps={{}} />
    <Composition id="V4-FreeTier"       component={V4FreeTier}       durationInFrames={320} {...COMMON} defaultProps={{}} />
    <Composition id="V5-Authority"      component={V5Authority}      durationInFrames={330} {...COMMON} defaultProps={{}} />
    <Composition id="V6-Urgency"        component={V6Urgency}        durationInFrames={320} {...COMMON} defaultProps={{}} />
    <Composition id="V7-IKEAEffect"     component={V7IKEAEffect}     durationInFrames={330} {...COMMON} defaultProps={{}} />
    <Composition id="V8-Reciprocity"    component={V8Reciprocity}    durationInFrames={330} {...COMMON} defaultProps={{}} />
    <Composition id="V9-PresentBias"    component={V9PresentBias}    durationInFrames={330} {...COMMON} defaultProps={{}} />
    <Composition id="V10-Zeigarnik"     component={V10Zeigarnik}     durationInFrames={330} {...COMMON} defaultProps={{}} />
  </>
);
