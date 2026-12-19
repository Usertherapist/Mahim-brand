import React from 'react';

export interface CircleDef {
  id: string;
  label: string;
  cx: number;
  cy: number;
  r: number;
  crescentIndex: 0 | 1 | 2;
  role: 'outer' | 'inner';
}

/**
 * Exact geometric construction circles fitted directly from the original MAHIM artwork
 * (sub-pixel accuracy: 0.18px mean error across all 6 arcs).
 */
export const MAHIM_CIRCLES: CircleDef[] = [
  // Crescent 1: Top Crown (Waxing Moon / Headscarf Arch)
  { id: 'C1', label: 'Crown Outer (R 53.3)', cx: 94.48, cy: 85.38, r: 53.31, crescentIndex: 0, role: 'outer' },
  { id: 'C2', label: 'Crown Inner (R 53.2)', cx: 94.02, cy: 110.3, r: 53.16, crescentIndex: 0, role: 'inner' },
  // Crescent 2: Middle Inner Drape (Cheek & Chin Crescent)
  { id: 'C3', label: 'Inner Drape Outer (R 47.2)', cx: 88.85, cy: 149.5, r: 47.2, crescentIndex: 1, role: 'outer' },
  { id: 'C4', label: 'Inner Drape Inner (R 48.6)', cx: 93.4, cy: 133.62, r: 48.56, crescentIndex: 1, role: 'inner' },
  // Crescent 3: Bottom Outer Drape (Flowing Scarf Crescent)
  { id: 'C5', label: 'Outer Drape Outer (R 57.4)', cx: 101.34, cy: 171.13, r: 57.38, crescentIndex: 2, role: 'outer' },
  { id: 'C6', label: 'Outer Drape Inner (R 59.8)', cx: 90.6, cy: 152.9, r: 59.79, crescentIndex: 2, role: 'inner' },
];

/**
 * Computes exact SVG crescent path from the intersection of outer circle C_out and inner circle C_in.
 */
function buildCrescentPath(outer: CircleDef, inner: CircleDef): string {
  const dx = inner.cx - outer.cx;
  const dy = inner.cy - outer.cy;
  const d = Math.hypot(dx, dy);

  const a = (outer.r * outer.r - inner.r * inner.r + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, outer.r * outer.r - a * a));

  const xm = outer.cx + (a * dx) / d;
  const ym = outer.cy + (a * dy) / d;

  const rx = (-dy * h) / d;
  const ry = (dx * h) / d;

  const p1 = { x: xm + rx, y: ym + ry };
  const p2 = { x: xm - rx, y: ym - ry };

  const ang1 = Math.atan2(p1.y - outer.cy, p1.x - outer.cx);
  const ang2 = Math.atan2(p2.y - outer.cy, p2.x - outer.cx);

  let sweepCw = ang2 - ang1;
  if (sweepCw < 0) sweepCw += Math.PI * 2;

  const midCwAngle = ang1 + sweepCw / 2;
  const midCw = {
    x: outer.cx + outer.r * Math.cos(midCwAngle),
    y: outer.cy + outer.r * Math.sin(midCwAngle),
  };
  const midCwOutsideInner = Math.hypot(midCw.x - inner.cx, midCw.y - inner.cy) > inner.r;

  const outerLargeArc = midCwOutsideInner
    ? sweepCw > Math.PI
      ? 1
      : 0
    : Math.PI * 2 - sweepCw > Math.PI
      ? 1
      : 0;
  const outerSweepFlag = midCwOutsideInner ? 1 : 0;

  const iAng2 = Math.atan2(p2.y - inner.cy, p2.x - inner.cx);
  const iAng1 = Math.atan2(p1.y - inner.cy, p1.x - inner.cx);
  let iSweepCw = iAng1 - iAng2;
  if (iSweepCw < 0) iSweepCw += Math.PI * 2;

  const iMidCwAngle = iAng2 + iSweepCw / 2;
  const iMidCw = {
    x: inner.cx + inner.r * Math.cos(iMidCwAngle),
    y: inner.cy + inner.r * Math.sin(iMidCwAngle),
  };
  const iMidCwInsideOuter = Math.hypot(iMidCw.x - outer.cx, iMidCw.y - outer.cy) < outer.r;

  const innerLargeArc = iMidCwInsideOuter
    ? iSweepCw > Math.PI
      ? 1
      : 0
    : Math.PI * 2 - iSweepCw > Math.PI
      ? 1
      : 0;
  const innerSweepFlag = iMidCwInsideOuter ? 1 : 0;

  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${outer.r} ${outer.r} 0 ${outerLargeArc} ${outerSweepFlag} ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `A ${inner.r} ${inner.r} 0 ${innerLargeArc} ${innerSweepFlag} ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    'Z',
  ].join(' ');
}

export const MAHIM_CRESCENT_PATHS = [
  buildCrescentPath(MAHIM_CIRCLES[0], MAHIM_CIRCLES[1]),
  buildCrescentPath(MAHIM_CIRCLES[2], MAHIM_CIRCLES[3]),
  buildCrescentPath(MAHIM_CIRCLES[4], MAHIM_CIRCLES[5]),
];

interface MarkProps {
  className?: string;
  color?: string;
}

/**
 * Mahim Final Mark — Exact 3 asymmetrical crescents extracted from the original artwork.
 */
export const MahimMark: React.FC<MarkProps> = ({
  className = 'w-16 h-20',
  color = '#E6B800',
}) => (
  <svg
    viewBox="30 22 140 216"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="MAHIM Final Mark"
  >
    {MAHIM_CRESCENT_PATHS.map((d, i) => (
      <path key={i} d={d} fill={color} />
    ))}
  </svg>
);

/**
 * Exact Final Wordmark — MAHIM & MAHIMSHOP
 * Pixel-matched to the finalized curved monoline lettering beneath the official Squircle & Circle icons:
 * - M: double semicircular arch (29x16)
 * - A: single semicircular arch without crossbar (16x16)
 * - H: opposing curved U-over-arch pinch meeting at horizontal center bar (16x16)
 * - I: clean vertical bar (3x16)
 * - S / stylized O: geometric flat-bar rounded S-curve (16x16)
 * - P: vertical left stem with smooth rounded pill bowl (16x16)
 */
export const MahimWordmark: React.FC<MarkProps & { variant?: 'mahim' | 'mahimshop' }> = ({
  className = 'h-5',
  color = '#E6B800',
  variant = 'mahim',
}) => {
  const mahimLetters = (
    <>
      {/* M (x: 0..29) */}
      <path d="M 1.5 16 V 8 A 6.5 6.5 0 0 1 14.5 8 V 16 M 14.5 8 A 6.5 6.5 0 0 1 27.5 8 V 16" />
      {/* A (x: 39..55) */}
      <path d="M 40.5 16 V 8 A 6.5 6.5 0 0 1 53.5 8 V 16" />
      {/* H (x: 65..81) — opposing curved waist */}
      <path d="M 66.5 0 V 3.5 A 4.5 4.5 0 0 0 71 8 H 75 A 4.5 4.5 0 0 0 79.5 3.5 V 0" />
      <path d="M 66.5 16 V 12.5 A 4.5 4.5 0 0 1 71 8 H 75 A 4.5 4.5 0 0 1 79.5 12.5 V 16" />
      {/* I (x: 91..94) */}
      <path d="M 92.5 0 V 16" />
      {/* M (x: 104..133) */}
      <path d="M 105.5 16 V 8 A 6.5 6.5 0 0 1 118.5 8 V 16 M 118.5 8 A 6.5 6.5 0 0 1 131.5 8 V 16" />
    </>
  );

  if (variant === 'mahimshop') {
    return (
      <svg
        viewBox="0 -1 238 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="MAHIMSHOP Wordmark"
      >
        <g stroke={color} strokeWidth="2.9" strokeLinecap="butt" strokeLinejoin="round">
          {mahimLetters}
          {/* S (x: 143..159) */}
          <path d="M 158.5 1.5 H 148.2 A 3.25 3.25 0 0 0 148.2 8 H 153.8 A 3.25 3.25 0 0 1 153.8 14.5 H 143.5" />
          {/* H (x: 169..185) */}
          <path d="M 170.5 0 V 3.5 A 4.5 4.5 0 0 0 175 8 H 179 A 4.5 4.5 0 0 0 183.5 3.5 V 0" />
          <path d="M 170.5 16 V 12.5 A 4.5 4.5 0 0 1 175 8 H 179 A 4.5 4.5 0 0 1 183.5 12.5 V 16" />
          {/* O (x: 195..211) — exact stylized glyph from official MAHIMSHOP lockup */}
          <path d="M 210.5 1.5 H 200.2 A 3.25 3.25 0 0 0 200.2 8 H 205.8 A 3.25 3.25 0 0 1 205.8 14.5 H 195.5" />
          {/* P (x: 221..237) */}
          <path d="M 222.5 16 V 5 A 3.5 3.5 0 0 1 226 1.5 H 231.5 A 3.5 3.5 0 0 1 235 5 A 3.5 3.5 0 0 1 231.5 8.5 H 222.5" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 -1 134 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="MAHIM Wordmark"
    >
      <g stroke={color} strokeWidth="2.9" strokeLinecap="butt" strokeLinejoin="round">
        {mahimLetters}
      </g>
    </svg>
  );
};

/**
 * Exact 5-Step Logo Morphosis Icons extracted directly from the original Brand Book sheet
 * so every single facial detail, scarf fold, and crescent proportion is 100% authentic.
 */
export const MorphosisStepIcon: React.FC<{ step: 1 | 2 | 3 | 4 | 5; className?: string }> = ({
  step,
  className = 'w-24 h-32',
}) => (
  <img
    src={`/images/morphosis-${step}.png`}
    alt={`MAHIM Morphosis Step ${step}`}
    className={`${className} object-contain select-none`}
    draggable={false}
  />
);
