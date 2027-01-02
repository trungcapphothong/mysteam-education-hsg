import React from "react";
import { AbsoluteFill, interpolate, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import lessonData from "../data/bai_giang_tin12_mau.json";

const COLORS = {
  bgDark: "#0D2B2C",
  teal: "#0F766E",
  gold: "#F5C542",
  mint: "#86EFAC",
  emerald: "#16A34A",
  white: "#FFFFFF",
  slate: "#0F172A",
};

interface ChalkLine {
  text: string;
  color: "white" | "gold" | "mint";
}

interface QuizOption {
  letter: string;
  label: string;
}

const SubtitleBar: React.FC<{ speaker: string; text: string }> = ({ speaker, text }) => (
  <div
    style={{
      position: "absolute",
      left: 64,
      right: 64,
      bottom: 24,
      background: "rgba(10, 16, 26, 0.86)",
      border: "1px solid rgba(255,255,255,0.16)",
      borderRadius: 16,
      padding: "24px 32px 18px",
      color: COLORS.white,
      fontSize: 28,
      fontWeight: 700,
      textAlign: "center",
      lineHeight: 1.4,
    }}
  >
    <div
      style={{
        position: "absolute",
        top: -18,
        left: 26,
        background: COLORS.teal,
        color: COLORS.white,
        padding: "4px 16px",
        borderRadius: 10,
        fontSize: 20,
        fontWeight: 800,
      }}
    >
      {speaker}
    </div>
    {text}
  </div>
);

const HeroScene: React.FC<{ headline: string; goldLine: string; speaker: string; subtitle: string; course: string }> = ({
  headline,
  goldLine,
  speaker,
  subtitle,
  course,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(130deg, #0b3b3c 0%, #124e5e 52%, #1d3557 100%)",
        fontFamily: "'Be Vietnam Pro', 'Noto Sans', sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 120,
          left: 96,
          right: 96,
          transform: `translateY(${interpolate(pop, [0, 1], [32, 0])}px)`,
          opacity: pop,
        }}
      >
        <div
          style={{
            display: "inline-block",
            background: COLORS.teal,
            color: COLORS.white,
            padding: "8px 20px",
            borderRadius: 12,
            fontSize: 24,
            fontWeight: 700,
            marginBottom: 24,
          }}
        >
          {course}
        </div>
        <h1 style={{ fontSize: 78, fontWeight: 800, color: COLORS.white, margin: "0 0 18px", lineHeight: 1.15 }}>
          {headline}
        </h1>
        <p style={{ fontSize: 36, fontWeight: 700, color: COLORS.gold, margin: 0 }}>{goldLine}</p>
      </div>
      <SubtitleBar speaker={speaker} text={subtitle} />
    </AbsoluteFill>
  );
};

const ChalkboardScene: React.FC<{
  boardTitle: string;
  lines: ChalkLine[];
  pillLabel?: string;
  speaker: string;
  subtitle: string;
}> = ({ boardTitle, lines, pillLabel, speaker, subtitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const showPill = frame >= fps * 6;

  return (
    <AbsoluteFill style={{ background: "#E8E2D5", fontFamily: "'Be Vietnam Pro', 'Noto Sans', sans-serif" }}>
      {/* Green Chalkboard bounded cleanly on left 66% */}
      <div
        style={{
          position: "absolute",
          top: 72,
          left: 64,
          width: 1240,
          height: 780,
          background: COLORS.bgDark,
          border: "12px solid #94A3B8",
          borderRadius: 10,
          padding: "40px 48px",
          boxShadow: "0 18px 40px rgba(15,23,42,0.22)",
        }}
      >
        <div style={{ fontSize: 38, fontWeight: 800, color: COLORS.gold, borderBottom: "3px solid rgba(255,255,255,0.3)", paddingBottom: 16 }}>
          {boardTitle}
        </div>
        <div style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 26 }}>
          {lines.map((ln, idx) => {
            const appearFrame = Math.floor(idx * fps * 1.1);
            const opacity = interpolate(frame, [appearFrame, appearFrame + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const col = ln.color === "gold" ? COLORS.gold : ln.color === "mint" ? COLORS.mint : COLORS.white;
            return (
              <div
                key={idx}
                style={{
                  opacity,
                  color: col,
                  fontSize: ln.color === "mint" ? 28 : 31,
                  fontFamily: ln.color === "mint" ? "'JetBrains Mono', monospace" : "inherit",
                  fontWeight: 700,
                }}
              >
                {ln.text}
              </div>
            );
          })}
        </div>
        {pillLabel && showPill && (
          <div
            style={{
              position: "absolute",
              bottom: 34,
              left: 48,
              background: "rgba(15,22,34,0.85)",
              border: `2px solid ${COLORS.gold}`,
              borderRadius: 999,
              padding: "12px 28px",
              color: COLORS.white,
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            {pillLabel}
          </div>
        )}
      </div>

      {/* Right panel reserved for Teacher character still / transparent cutout */}
      <div
        style={{
          position: "absolute",
          top: 72,
          right: 64,
          width: 480,
          height: 780,
          borderRadius: 16,
          background: "linear-gradient(180deg, rgba(15,118,110,0.12), rgba(15,118,110,0.24))",
          border: "2px dashed #0F766E",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 28,
          textAlign: "center",
          color: "#134E4A",
        }}
      >
        <div style={{ fontSize: 26, fontWeight: 800 }}>KHUNG NHÂN VẬT</div>
        <div style={{ fontSize: 20, marginTop: 10 }}>Đặt ảnh/video Thầy STEM-STEAM đứng bên phải bảng xanh tại đây</div>
      </div>

      <SubtitleBar speaker={speaker} text={subtitle} />
    </AbsoluteFill>
  );
};

const QuizScene: React.FC<{
  question: string;
  options: QuizOption[];
  correctIndex: number;
  revealAtSec: number;
  speaker: string;
  subtitle: string;
}> = ({ question, options, correctIndex, revealAtSec, speaker, subtitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const revealed = frame >= revealAtSec * fps;

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #0F172A 0%, #164E63 100%)",
        fontFamily: "'Be Vietnam Pro', 'Noto Sans', sans-serif",
      }}
    >
      <div style={{ position: "absolute", top: 76, left: 76, width: 1120 }}>
        <div
          style={{
            background: "rgba(14,22,34,0.88)",
            border: `2px solid ${COLORS.gold}`,
            borderRadius: 18,
            padding: "24px 32px",
            marginBottom: 26,
          }}
        >
          <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.gold, marginBottom: 8 }}>THỬ THÁCH TƯƠNG TÁC · QUIZ A / B / C</div>
          <div style={{ fontSize: 34, fontWeight: 800, color: COLORS.white }}>{question}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {options.map((opt, idx) => {
            const win = revealed && idx === correctIndex;
            return (
              <div
                key={opt.letter}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
                  padding: "22px 28px",
                  borderRadius: 18,
                  background: win ? COLORS.emerald : "rgba(16, 22, 32, 0.82)",
                  border: win ? "3px solid #BBF7D0" : "2px solid rgba(255,255,255,0.22)",
                  color: COLORS.white,
                  fontSize: 30,
                  fontWeight: 700,
                }}
              >
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 14,
                    background: win ? COLORS.white : COLORS.gold,
                    color: win ? COLORS.emerald : COLORS.slate,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 800,
                    fontSize: 32,
                  }}
                >
                  {opt.letter}
                </div>
                <div style={{ flex: 1 }}>{opt.label}</div>
                {win && (
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 999,
                      background: COLORS.white,
                      color: COLORS.emerald,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 28,
                      fontWeight: 900,
                    }}
                  >
                    ✓
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <SubtitleBar speaker={speaker} text={subtitle} />
    </AbsoluteFill>
  );
};

export const MySteamLessonVideo: React.FC = () => {
  const { fps } = useVideoConfig();
  let offset = 0;

  return (
    <AbsoluteFill>
      {lessonData.scenes.map((sc) => {
        const durFrames = Math.round(sc.durationSec * fps);
        const from = offset;
        offset += durFrames;
        return (
          <Sequence key={sc.id} from={from} durationInFrames={durFrames}>
            {sc.type === "hero_title" && (
              <HeroScene
                course={lessonData.meta.course}
                headline={sc.headline ?? ""}
                goldLine={sc.goldLine ?? ""}
                speaker={sc.speaker}
                subtitle={sc.subtitle}
              />
            )}
            {sc.type === "chalkboard" && (
              <ChalkboardScene
                boardTitle={sc.boardTitle ?? ""}
                lines={(sc.lines ?? []) as ChalkLine[]}
                pillLabel={sc.pillLabel}
                speaker={sc.speaker}
                subtitle={sc.subtitle}
              />
            )}
            {sc.type === "quiz_abc" && (
              <QuizScene
                question={sc.question ?? ""}
                options={(sc.options ?? []) as QuizOption[]}
                correctIndex={sc.correctIndex ?? 0}
                revealAtSec={sc.revealAtSec ?? 5}
                speaker={sc.speaker}
                subtitle={sc.subtitle}
              />
            )}
          </Sequence>
        );
      })}
      <div
        style={{
          position: "absolute",
          top: 22,
          right: 32,
          fontSize: 20,
          fontWeight: 700,
          color: "rgba(255,255,255,0.58)",
          fontFamily: "'Be Vietnam Pro', sans-serif",
        }}
      >
        {lessonData.meta.watermark}
      </div>
    </AbsoluteFill>
  );
};
