import { useId } from 'react';

/**
 * Brand mark: a teardrop "pearl" (Sri Lanka's outline is famously a teardrop,
 * "the pearl of the Indian Ocean") holding a rising sun over ocean waves.
 * Keep in sync with public/favicon.svg and public/logo.svg.
 */
export function LogoMark({ size = 40, className }: { size?: number; className?: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 64 64" aria-hidden focusable="false">
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="#ffb547" />
          <stop offset="0.55" stopColor="#f2643d" />
          <stop offset="1" stopColor="#c23a5b" />
        </linearGradient>
        <linearGradient id={`${id}-sea`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#12a594" />
          <stop offset="1" stopColor="#063c39" />
        </linearGradient>
        <radialGradient id={`${id}-sun`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff6dc" />
          <stop offset="1" stopColor="#ffd27a" />
        </radialGradient>
        <clipPath id={`${id}-clip`}>
          <path d="M32 3C24 12 11 25 11 40.5 11 52.4 20.4 61 32 61s21-8.6 21-20.5C53 25 40 12 32 3Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-clip)`}>
        <rect width="64" height="64" fill={`url(#${id}-sky)`} />
        <circle className="logo-sun" cx="32" cy="38" r="10" fill={`url(#${id}-sun)`} />
        <path d="M0 41c6-3.2 10.5-3.2 16 0s10 3.2 16 0 10.5-3.2 16 0 10 3.2 16 0V64H0Z" fill={`url(#${id}-sea)`} />
        <path d="M0 49c6-3 10.5-3 16 0s10 3 16 0 10.5-3 16 0 10 3 16 0" fill="none" stroke="#7fe0cf" strokeWidth="2" strokeLinecap="round" opacity=".75" />
        <path d="M6 56c5-2.4 9-2.4 13 0s8 2.4 13 0 9-2.4 13 0 8 2.4 13 0" fill="none" stroke="#7fe0cf" strokeWidth="1.6" strokeLinecap="round" opacity=".45" />
      </g>
      <path
        d="M32 3C24 12 11 25 11 40.5 11 52.4 20.4 61 32 61s21-8.6 21-20.5C53 25 40 12 32 3Z"
        fill="none"
        stroke="rgba(255,255,255,.55)"
        strokeWidth="1.5"
      />
      <path d="M26.5 20.5c1.6-3 3.4-5.4 5.5-7.6" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" opacity=".7" />
    </svg>
  );
}

/** Mark + two-line wordmark. `tone="light"` for dark backgrounds. */
export function Logo({ tone = 'dark', size = 40 }: { tone?: 'dark' | 'light'; size?: number }) {
  return (
    <span className={`brand brand-${tone}`}>
      <LogoMark size={size} className="brand-mark" />
      <span className="brand-word">
        <span className="brand-top">Explore</span>
        <span className="brand-main">Sri Lanka</span>
      </span>
    </span>
  );
}
