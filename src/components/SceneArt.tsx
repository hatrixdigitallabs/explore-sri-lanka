import { useId } from 'react';
import type { CategoryId } from '../data/types';

/**
 * Procedural, lightweight SVG scenery used when a destination has no photos.
 * Keeps Phase 1 free of image-licensing issues and heavy assets; real photos
 * can be added per destination via `photos` in the data and take precedence.
 */

export type Variant = 0 | 1 | 2 | 3; // day, dawn, sunset, dusk

const SKIES: Record<Variant, { top: string; bottom: string; sun: string; land: string[]; sea: string }> = {
  0: { top: '#7cc6df', bottom: '#e5f4ef', sun: '#fff4c7', land: ['#7fb48a', '#4f9466', '#2d6e4b', '#1d5038'], sea: '#2b9bb5' },
  1: { top: '#f3b38e', bottom: '#fde6cf', sun: '#ffd47e', land: ['#c7a780', '#8f8a62', '#5e7350', '#3c5640'], sea: '#5f9fb0' },
  2: { top: '#e4704f', bottom: '#f9c27c', sun: '#ffe08a', land: ['#b4655a', '#7d4a52', '#4d3446', '#2c2234'], sea: '#c26b5a' },
  3: { top: '#1d2f52', bottom: '#7b5f84', sun: '#f6ecd3', land: ['#4a4b72', '#373a5c', '#262a46', '#181b31'], sea: '#2c3e66' },
};

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}
function rng(seed: number) {
  let a = seed || 1;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Smooth ridge path across the full width. */
function ridge(r: () => number, baseY: number, amp: number, points = 6) {
  const step = 800 / points;
  let d = `M0 ${baseY + (r() - 0.5) * amp}`;
  for (let i = 1; i <= points; i++) {
    const x = i * step;
    const y = baseY + (r() - 0.5) * amp * 2;
    const cx = x - step / 2;
    const cy = baseY - amp * (0.4 + r());
    d += ` Q${cx} ${cy} ${x} ${y}`;
  }
  return `${d} L800 500 L0 500 Z`;
}

function Palm({ x, y, s, color }: { x: number; y: number; s: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={color} stroke={color}>
      <path d="M0 0 Q8 -60 22 -120" fill="none" strokeWidth="6" strokeLinecap="round" />
      <g transform="translate(22 -120)">
        <path d="M0 0 Q-30 -18 -60 4 Q-30 -6 0 0" />
        <path d="M0 0 Q30 -22 64 0 Q30 -8 0 0" />
        <path d="M0 0 Q-12 -34 -40 -40 Q-14 -22 0 0" />
        <path d="M0 0 Q14 -36 44 -38 Q16 -20 0 0" />
        <path d="M0 0 Q-34 6 -52 34 Q-26 10 0 0" />
        <path d="M0 0 Q34 4 54 32 Q26 8 0 0" />
      </g>
    </g>
  );
}

function Stupa({ x, y, s, color }: { x: number; y: number; s: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={color}>
      <rect x="-70" y="-14" width="140" height="14" />
      <rect x="-60" y="-24" width="120" height="10" />
      <path d="M-52 -24 A52 52 0 0 1 52 -24 Z" />
      <rect x="-12" y="-92" width="24" height="18" />
      <path d="M-8 -92 L0 -150 L8 -92 Z" />
    </g>
  );
}

function Rock({ x, y, s, color }: { x: number; y: number; s: number; color: string }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      fill={color}
      d="M-110 0 C-100 -40 -86 -120 -60 -150 C-30 -160 30 -162 62 -148 C86 -118 98 -50 112 0 Z"
    />
  );
}

function Elephant({ x, y, s, color }: { x: number; y: number; s: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={color}>
      <ellipse cx="0" cy="-42" rx="46" ry="30" />
      <circle cx="44" cy="-52" r="22" />
      <path d="M58 -44 Q72 -20 64 4 L56 4 Q62 -18 50 -36 Z" />
      <path d="M30 -64 Q18 -40 34 -30 Q42 -48 30 -64 Z" opacity="0.85" />
      <rect x="-36" y="-20" width="14" height="24" rx="4" />
      <rect x="-14" y="-20" width="14" height="24" rx="4" />
      <rect x="12" y="-20" width="14" height="24" rx="4" />
      <rect x="28" y="-24" width="13" height="28" rx="4" />
      <path d="M-46 -48 Q-56 -30 -50 -18" fill="none" stroke={color} strokeWidth="3" />
    </g>
  );
}

function Tree({ x, y, s, color }: { x: number; y: number; s: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={color}>
      <rect x="-3" y="-50" width="6" height="50" />
      <ellipse cx="0" cy="-58" rx="48" ry="12" />
      <ellipse cx="-14" cy="-66" rx="26" ry="9" />
      <ellipse cx="16" cy="-66" rx="24" ry="8" />
    </g>
  );
}

export interface SceneArtProps {
  category: CategoryId;
  seed: string;
  variant?: Variant;
  label?: string;
  className?: string;
}

export function SceneArt({ category, seed, variant = 0, label, className }: SceneArtProps) {
  const uid = useId().replace(/:/g, '');
  const r = rng(hash(seed + variant));
  const p = SKIES[variant];
  const sunX = 140 + r() * 520;
  const sunY = 90 + r() * 90;

  const layers = (count: number, start: number, amp: number) =>
    Array.from({ length: count }, (_, i) => (
      <path key={i} d={ridge(r, start + i * 48, amp - i * 8, 5 + i)} fill={p.land[Math.min(i, 3)]} />
    ));

  let scene: JSX.Element;
  switch (category) {
    case 'beach': {
      const palms = Array.from({ length: 2 + Math.floor(r() * 2) }, (_, i) => (
        <Palm key={i} x={60 + i * 90 + r() * 40} y={430 + r() * 20} s={0.9 + r() * 0.6} color={p.land[3]} />
      ));
      scene = (
        <>
          <rect x="0" y="300" width="800" height="200" fill={p.sea} />
          <path d="M0 312 Q200 304 400 312 T800 310" stroke="#fff" strokeOpacity="0.35" strokeWidth="3" fill="none" />
          <path d="M0 360 Q200 350 400 362 T800 356" stroke="#fff" strokeOpacity="0.25" strokeWidth="2" fill="none" />
          <path d={`M0 420 Q300 ${380 + r() * 20} 800 400 L800 500 L0 500 Z`} fill="#f1dcb0" />
          <path d={`M0 430 Q300 ${392 + r() * 20} 800 410`} stroke="#fff" strokeOpacity="0.7" strokeWidth="4" fill="none" />
          {palms}
        </>
      );
      break;
    }
    case 'hills': {
      const rows = Array.from({ length: 9 }, (_, i) => (
        <path
          key={i}
          d={`M0 ${380 + i * 14} Q400 ${350 + i * 14 + r() * 10} 800 ${372 + i * 14}`}
          stroke={p.land[1]}
          strokeOpacity="0.6"
          strokeWidth="5"
          fill="none"
          strokeDasharray="10 7"
        />
      ));
      scene = (
        <>
          {layers(3, 230, 70)}
          <path d={ridge(r, 380, 30, 4)} fill={p.land[2]} />
          {rows}
        </>
      );
      break;
    }
    case 'heritage': {
      const useRock = r() > 0.5;
      scene = (
        <>
          {layers(2, 300, 40)}
          {useRock ? (
            <Rock x={420 + r() * 120} y={420} s={1 + r() * 0.3} color={p.land[2]} />
          ) : (
            <Stupa x={400 + r() * 160} y={420} s={1.1 + r() * 0.5} color="#f4efe6" />
          )}
          <path d={ridge(r, 440, 16, 4)} fill={p.land[3]} />
          <Palm x={90 + r() * 80} y={470} s={0.9} color={p.land[3]} />
        </>
      );
      break;
    }
    case 'wildlife': {
      scene = (
        <>
          {layers(2, 300, 40)}
          <rect x="0" y="390" width="800" height="110" fill={variant === 0 ? '#c9b56e' : p.land[1]} />
          <Tree x={170 + r() * 80} y={400} s={1.2} color={p.land[3]} />
          <Tree x={620 + r() * 80} y={396} s={0.8} color={p.land[3]} />
          <Elephant x={430 + r() * 60} y={440} s={1 + r() * 0.3} color={p.land[3]} />
          <Elephant x={330 + r() * 30} y={450} s={0.6} color={p.land[3]} />
        </>
      );
      break;
    }
    case 'nature': {
      const fx = 330 + r() * 140;
      scene = (
        <>
          {layers(2, 220, 80)}
          <path d={`M${fx - 18} 260 L${fx + 18} 260 L${fx + 40} 440 L${fx - 40} 440 Z`} fill="#e8f6f8" opacity="0.9" />
          <path d={`M${fx - 6} 270 L${fx - 2} 430`} stroke="#fff" strokeWidth="3" opacity="0.8" />
          <path d={`M${fx + 8} 270 L${fx + 14} 430`} stroke="#fff" strokeWidth="2" opacity="0.7" />
          <path d={ridge(r, 400, 40, 8)} fill={p.land[3]} />
          <ellipse cx={fx} cy="452" rx="90" ry="14" fill="#bfe6ee" opacity="0.8" />
        </>
      );
      break;
    }
    default: {
      const blds = Array.from({ length: 14 }, (_, i) => {
        const w = 30 + r() * 30;
        const h = 60 + r() * 160;
        return <rect key={i} x={i * 58 + r() * 10} y={380 - h} width={w} height={h} fill={p.land[2 + (i % 2)]} />;
      });
      scene = (
        <>
          {blds}
          <rect x="0" y="380" width="800" height="120" fill={p.sea} />
          <path d="M0 395 Q400 385 800 395" stroke="#fff" strokeOpacity="0.3" strokeWidth="3" fill="none" />
          <rect x="0" y="440" width="800" height="60" fill={p.land[1]} />
        </>
      );
    }
  }

  return (
    <svg
      className={className}
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <linearGradient id={`sky${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.top} />
          <stop offset="1" stopColor={p.bottom} />
        </linearGradient>
        <radialGradient id={`glow${uid}`}>
          <stop offset="0" stopColor={p.sun} stopOpacity="0.9" />
          <stop offset="1" stopColor={p.sun} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="500" fill={`url(#sky${uid})`} />
      <circle cx={sunX} cy={sunY} r="110" fill={`url(#glow${uid})`} />
      <circle cx={sunX} cy={sunY} r={variant === 3 ? 26 : 38} fill={p.sun} />
      {variant === 3 &&
        Array.from({ length: 24 }, (_, i) => (
          <circle key={i} cx={r() * 800} cy={r() * 220} r={r() * 1.6 + 0.4} fill="#fff" opacity={0.5 + r() * 0.5} />
        ))}
      {scene}
    </svg>
  );
}
