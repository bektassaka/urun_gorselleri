import React from "react";
import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";

export type Scene = {
  img: string;
  text: string; // *kelime* = vurgulu
  dur: number; // saniye
  num?: string; // büyük numara rozeti
  label?: string; // alt etiket (ürün adı / ölçü)
  dark?: boolean; // karanlıktan aydınlığa açılış
};

export type ReelProps = {
  scenes: Scene[];
  endImg: string;
  cta: { kicker: string; word: string; sub: string };
};

export const FPS = 30;
export const END_SEC = 5;
export const reelDuration = (p: ReelProps) =>
  Math.round((p.scenes.reduce((a, s) => a + s.dur, 0) + END_SEC) * FPS);

const GOLD = "#FFC94A";
const FONT = "Inter, 'DejaVu Sans', sans-serif";

const Rich: React.FC<{ text: string }> = ({ text }) => {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("*") ? (
          <span key={i} style={{ color: GOLD }}>
            {p.slice(1, -1)}
          </span>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
};

const Photo: React.FC<{ img: string; frames: number; first: boolean; dark?: boolean }> = ({
  img,
  frames,
  first,
  dark,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  // giriş "punch": hızlı yaklaşma, sonra yavaş Ken Burns
  const punch = spring({ frame: f, fps, config: { damping: 18, mass: 0.6 } });
  const startScale = first ? 1.25 : 1.1;
  const scale = interpolate(punch, [0, 1], [startScale, 1.0]) + interpolate(f, [0, frames], [0, 0.07]);
  const y = interpolate(f, [0, frames], [0, -30]);
  const bright = dark
    ? interpolate(f, [0, 14, 20, 30], [0.12, 0.12, 0.6, 1], { extrapolateRight: "clamp" })
    : 1;
  return (
    <AbsoluteFill style={{ backgroundColor: "#111" }}>
      <Img
        src={staticFile(img)}
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: `blur(40px) brightness(${0.45 * bright})`,
          transform: "scale(1.2)",
        }}
      />
      <Img
        src={staticFile(img)}
        style={{
          position: "absolute",
          left: 0,
          top: 230,
          width: 1080,
          height: 1620,
          objectFit: "cover",
          transform: `translateY(${y}px) scale(${scale})`,
          filter: `brightness(${bright})`,
        }}
      />
    </AbsoluteFill>
  );
};

const Caption: React.FC<{ text: string; hook: boolean; still?: boolean }> = ({ text, hook, still }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = hook || still ? 1 : spring({ frame: f, fps, config: { damping: 14 } });
  return (
    <div
      style={{
        position: "absolute",
        top: 150,
        left: 60,
        right: 60,
        display: "flex",
        justifyContent: "center",
        transform: `translateY(${interpolate(s, [0, 1], [-40, 0])}px)`,
        opacity: s,
      }}
    >
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: hook ? 76 : 66,
          lineHeight: 1.15,
          color: "white",
          textAlign: "center",
          background: "rgba(10,10,10,0.72)",
          padding: "26px 38px",
          borderRadius: 28,
          letterSpacing: -1,
        }}
      >
        <Rich text={text} />
      </div>
    </div>
  );
};

const Badge: React.FC<{ num: string }> = ({ num }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 10, mass: 0.5 } });
  return (
    <div
      style={{
        position: "absolute",
        right: 70,
        top: 520,
        width: 190,
        height: 190,
        borderRadius: 95,
        background: GOLD,
        color: "#1b1b1b",
        fontFamily: FONT,
        fontWeight: 900,
        fontSize: 120,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${s})`,
        boxShadow: "0 12px 40px rgba(0,0,0,0.45)",
      }}
    >
      {num}
    </div>
  );
};

const Label: React.FC<{ text: string }> = ({ text }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [4, 12], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        bottom: 300,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity: o,
      }}
    >
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: 56,
          color: "#1b1b1b",
          background: "rgba(255,255,255,0.92)",
          padding: "14px 32px",
          borderRadius: 18,
        }}
      >
        {text}
      </div>
    </div>
  );
};

const Brand: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 60,
      left: 0,
      right: 0,
      textAlign: "center",
      fontFamily: FONT,
      fontWeight: 700,
      fontSize: 34,
      color: "rgba(255,255,255,0.85)",
      letterSpacing: 2,
    }}
  >
    3DBOYUTHANE
  </div>
);

const EndCard: React.FC<{ img: string; cta: ReelProps["cta"] }> = ({ img, cta }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const showAt = 2 * fps;
  const s = spring({ frame: f - showAt, fps, config: { damping: 12 } });
  const pulse = 1 + 0.04 * Math.sin(Math.max(0, f - showAt - 15) / 5);
  return (
    <AbsoluteFill>
      <Photo img={img} frames={END_SEC * fps} first={false} />
      <AbsoluteFill
        style={{
          background: `rgba(0,0,0,${interpolate(f, [showAt - 6, showAt + 6], [0, 0.7], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })})`,
        }}
      />
      {f >= showAt - 2 && (
        <AbsoluteFill
          style={{
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONT,
            color: "white",
            textAlign: "center",
            transform: `scale(${interpolate(s, [0, 1], [0.6, 1])})`,
            opacity: s,
          }}
        >
          <div style={{ fontSize: 70, fontWeight: 700 }}>{cta.kicker}</div>
          <div
            style={{
              fontSize: cta.word.length > 7 ? 150 : 190,
              fontWeight: 900,
              color: "#1b1b1b",
              background: GOLD,
              padding: "10px 60px",
              borderRadius: 36,
              margin: "30px 0",
              transform: `scale(${pulse})`,
              letterSpacing: -2,
            }}
          >
            {cta.word}
          </div>
          <div style={{ fontSize: 62, fontWeight: 700, maxWidth: 900, lineHeight: 1.2 }}>{cta.sub}</div>
          <div style={{ fontSize: 48, fontWeight: 600, marginTop: 70, opacity: 0.85 }}>@3d_boyuthane</div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

export const Reel: React.FC<ReelProps> = ({ scenes, endImg, cta }) => {
  let from = 0;
  const seqs = scenes.map((s, i) => {
    const d = Math.round(s.dur * FPS);
    const el = (
      <Sequence key={i} from={from} durationInFrames={d}>
        <Photo img={s.img} frames={d} first={i === 0} dark={s.dark} />
        {s.num && <Badge num={s.num} />}
        {s.label && <Label text={s.label} />}
        <Caption text={s.text} hook={i === 0} still={i > 0 && scenes[i - 1].text === s.text} />
      </Sequence>
    );
    from += d;
    return el;
  });
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {seqs}
      <Sequence from={from} durationInFrames={END_SEC * FPS}>
        <EndCard img={endImg} cta={cta} />
      </Sequence>
      <Brand />
    </AbsoluteFill>
  );
};

// kullanılmayan import uyarısını önlemek için
export const _e = Easing;
