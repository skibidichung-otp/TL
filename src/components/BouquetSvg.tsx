import { BOUQUET_CATALOG } from "../data/wellnessData";
import type { BouquetId } from "../types";

interface BouquetSvgProps {
  bouquetId: BouquetId;
  className?: string;
}

function MiniLavender({ x, y, tilt = 0 }: { x: number; y: number; tilt?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
      <path d="M0 30 Q-1 14 0 -10" stroke="#5F9479" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      {[-8, -2, 4, 10, 15].map((fy, i) => (
        <g key={i}>
          <ellipse cx={-3.8} cy={fy} rx={3.1} ry={3.8} transform={`rotate(-25 -3.8 ${fy})`} fill={i % 2 === 0 ? "#9B7BE0" : "#B59BF0"} />
          <ellipse cx={3.8} cy={fy + 1} rx={3.1} ry={3.8} transform={`rotate(25 3.8 ${fy + 1})`} fill={i % 2 === 0 ? "#8B69CC" : "#A786E6"} />
        </g>
      ))}
      <ellipse cx="0" cy="-12" rx="3.1" ry="4.4" fill="#C4AEF7" />
    </g>
  );
}

function MiniDaisy({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  const petals = Array.from({ length: 10 }, (_, i) => i * 36);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {petals.map((deg) => (
        <ellipse
          key={deg}
          cx="0"
          cy="-10"
          rx="3.4"
          ry="8.2"
          transform={`rotate(${deg})`}
          fill="#FFFFFF"
          stroke="#E2EAE5"
          strokeWidth="0.9"
        />
      ))}
      <circle cx="0" cy="0" r="6" fill="#F4C244" />
      <circle cx="-1" cy="-1" r="3.4" fill="#FBD968" />
    </g>
  );
}

function MiniTulip({
  x,
  y,
  tilt = 0,
  color = "#F28EB4",
  dark = "#DC6E9A",
  light = "#F9B1CC",
}: {
  x: number;
  y: number;
  tilt?: number;
  color?: string;
  dark?: string;
  light?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
      <path d="M0 -13 C-8 -7 -9 7 -4 13 L4 13 C9 7 8 -7 0 -13 Z" fill={dark} />
      <path d="M-12 -8 C-15 2 -10 12 -1 13 C-1 2 -4 -6 -12 -8 Z" fill={color} />
      <path d="M12 -8 C15 2 10 12 1 13 C1 2 4 -6 12 -8 Z" fill={dark} />
      <path d="M0 -9 C-7 -5 -7 9 0 13 C7 9 7 -5 0 -9 Z" fill={light} />
      <path d="M-6 12 Q0 16 6 12 Z" fill="#4BA358" />
    </g>
  );
}

function MiniSunflower({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {petals.map((deg) => (
        <path
          key={deg}
          d="M0 -7 Q-4.2 -13 0 -20 Q4.2 -13 0 -7 Z"
          transform={`rotate(${deg})`}
          fill={deg % 60 === 0 ? "#F0AC24" : "#FFD449"}
        />
      ))}
      <circle cx="0" cy="0" r="8.8" fill="#68412A" />
      <circle cx="0" cy="0" r="6.8" fill="#7D5035" />
      <circle cx="-2.4" cy="-2" r="0.9" fill="#4E2F1D" />
      <circle cx="2.4" cy="-1.6" r="0.9" fill="#4E2F1D" />
      <circle cx="0" cy="2.6" r="0.9" fill="#4E2F1D" />
    </g>
  );
}

function BabysBreath({ x, y }: { x: number; y: number }) {
  return (
    <g fill="#FFFFFF" opacity="0.95">
      <circle cx={x} cy={y} r="2.7" />
      <circle cx={x + 6} cy={y - 3} r="2.2" />
      <circle cx={x - 5} cy={y - 4} r="2.1" />
      <circle cx={x + 3} cy={y + 4} r="1.9" />
    </g>
  );
}

export function BouquetSvg({ bouquetId, className = "w-40 h-40" }: BouquetSvgProps) {
  const meta = BOUQUET_CATALOG.find((b) => b.id === bouquetId) ?? BOUQUET_CATALOG[0];

  const renderBlooms = () => {
    switch (bouquetId) {
      case "morning_meadow":
        return (
          <g>
            <MiniDaisy x={44} y={48} scale={0.95} />
            <MiniDaisy x={76} y={46} scale={0.95} />
            <MiniDaisy x={60} y={35} scale={1.12} />
            <MiniDaisy x={48} y={64} scale={0.85} />
            <MiniDaisy x={73} y={62} scale={0.85} />
            <BabysBreath x={34} y={58} />
            <BabysBreath x={86} y={58} />
          </g>
        );
      case "lavender_dream":
        return (
          <g>
            <MiniLavender x={40} y={46} tilt={-24} />
            <MiniLavender x={80} y={46} tilt={24} />
            <MiniLavender x={50} y={38} tilt={-10} />
            <MiniLavender x={70} y={38} tilt={10} />
            <MiniLavender x={60} y={34} tilt={0} />
            <BabysBreath x={46} y={60} />
            <BabysBreath x={74} y={60} />
            <MiniDaisy x={60} y={60} scale={0.78} />
          </g>
        );
      case "pink_promise":
        return (
          <g>
            <MiniTulip x={39} y={50} tilt={-22} />
            <MiniTulip x={81} y={50} tilt={22} />
            <MiniTulip x={50} y={39} tilt={-9} color="#F7A1C4" dark="#E06E9F" light="#FFBDD8" />
            <MiniTulip x={70} y={39} tilt={9} color="#F7A1C4" dark="#E06E9F" light="#FFBDD8" />
            <MiniTulip x={60} y={49} tilt={0} color="#F080AE" dark="#CE5B89" light="#FFA9CB" />
            <BabysBreath x={33} y={62} />
            <BabysBreath x={86} y={61} />
          </g>
        );
      case "sunlit_joy":
        return (
          <g>
            <MiniSunflower x={41} y={52} scale={0.88} />
            <MiniSunflower x={79} y={52} scale={0.88} />
            <MiniSunflower x={60} y={38} scale={1.14} />
            <MiniDaisy x={50} y={66} scale={0.82} />
            <MiniDaisy x={71} y={65} scale={0.82} />
            <BabysBreath x={34} y={39} />
            <BabysBreath x={86} y={39} />
          </g>
        );
      case "pastel_whisper":
        return (
          <g>
            <MiniLavender x={40} y={44} tilt={-20} />
            <MiniLavender x={80} y={44} tilt={20} />
            <MiniTulip x={49} y={48} tilt={-10} />
            <MiniTulip x={71} y={48} tilt={10} color="#F7A6C7" dark="#DF74A1" light="#FFC6DE" />
            <MiniDaisy x={60} y={36} scale={1.0} />
            <MiniDaisy x={60} y={62} scale={0.85} />
            <BabysBreath x={35} y={60} />
            <BabysBreath x={85} y={60} />
          </g>
        );
      case "royal_garden":
      default:
        return (
          <g>
            <MiniLavender x={38} y={42} tilt={-24} />
            <MiniLavender x={82} y={42} tilt={24} />
            <MiniSunflower x={60} y={35} scale={1.02} />
            <MiniTulip x={43} y={56} tilt={-18} />
            <MiniTulip x={77} y={56} tilt={18} />
            <MiniDaisy x={60} y={60} scale={0.96} />
            <BabysBreath x={49} y={40} />
            <BabysBreath x={71} y={40} />
          </g>
        );
    }
  };

  return (
    <svg viewBox="0 0 120 132" className={className} aria-hidden="true">
      {/* Subtle sparkle stars around bouquet */}
      <g fill={meta.accentColor} opacity="0.8">
        <path d="M18 28 L19.8 33 L24.8 34.8 L19.8 36.6 L18 41.6 L16.2 36.6 L11.2 34.8 L16.2 33 Z" />
        <path d="M102 22 L103.5 26 L107.5 27.5 L103.5 29 L102 33 L100.5 29 L96.5 27.5 L100.5 26 Z" />
        <circle cx="96" cy="54" r="2.2" />
        <circle cx="24" cy="56" r="2" />
      </g>

      {/* Back wrapper collar */}
      <path
        d="M22 52 Q60 32 98 52 L82 94 L38 94 Z"
        fill={meta.wrapBack}
        stroke="rgba(90,70,110,0.12)"
        strokeWidth="1.2"
      />

      {/* Lush foliage leaves framing the bouquet */}
      <g>
        <ellipse cx="32" cy="56" rx="14" ry="7" transform="rotate(-35 32 56)" fill="#58B362" />
        <ellipse cx="88" cy="56" rx="14" ry="7" transform="rotate(35 88 56)" fill="#4DA358" />
        <ellipse cx="42" cy="36" rx="12" ry="6" transform="rotate(-65 42 36)" fill="#6EC972" />
        <ellipse cx="78" cy="36" rx="12" ry="6" transform="rotate(65 78 36)" fill="#62BF68" />
        <ellipse cx="60" cy="30" rx="10" ry="6" transform="rotate(-90 60 30)" fill="#5CB862" />
      </g>

      {/* Stems peeking slightly */}
      <g stroke="#4E9655" strokeWidth="3.2" strokeLinecap="round">
        <line x1="56" y1="68" x2="54" y2="118" />
        <line x1="60" y1="68" x2="60" y2="120" />
        <line x1="64" y1="68" x2="66" y2="118" />
      </g>

      {/* Botanical blooms */}
      {renderBlooms()}

      {/* Front pleated wrapping paper cone */}
      <path
        d="M27 66 Q45 78 60 72 Q75 78 93 66 L68 112 L52 112 Z"
        fill={meta.wrapFront}
        stroke="rgba(90,70,110,0.14)"
        strokeWidth="1.3"
      />
      <path
        d="M27 66 L56 112 L52 112 Z"
        fill="rgba(255,255,255,0.32)"
      />
      <path
        d="M93 66 L64 112 L68 112 Z"
        fill="rgba(90,70,110,0.08)"
      />

      {/* Ribbon wrap band + bow */}
      <path
        d="M47 93 Q60 99 73 93 L71 100 Q60 106 49 100 Z"
        fill={meta.ribbonColor}
      />
      <path
        d="M60 96 C46 86 42 103 58 100 Z"
        fill={meta.ribbonColor}
      />
      <path
        d="M60 96 C74 86 78 103 62 100 Z"
        fill={meta.ribbonColor}
      />
      <path
        d="M57 100 L50 116 L56 112 L59 101 Z"
        fill={meta.ribbonColor}
      />
      <path
        d="M63 100 L70 116 L64 112 L61 101 Z"
        fill={meta.ribbonColor}
      />
      <circle cx="60" cy="98" r="4.5" fill={meta.ribbonColor} stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
    </svg>
  );
}
