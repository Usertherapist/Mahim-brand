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
 * Exact geometric construction circles for the 3 asymmetrical crescents of MAHIM.
 * Every crescent is formed by the exact mathematical intersection of an outer and inner circle.
 */
export const MAHIM_CIRCLES: CircleDef[] = [
  // Crescent 1: Top Crown (Waxing Moon / Headscarf Crown)
  { id: 'C1', label: 'Crown Outer (R 62)', cx: 100, cy: 102, r: 62, crescentIndex: 0, role: 'outer' },
  { id: 'C2', label: 'Crown Inner (R 62)', cx: 97, cy: 122, r: 62, crescentIndex: 0, role: 'inner' },
  // Crescent 2: Middle Inner Drape (Cheek & Chin Crescent)
  { id: 'C3', label: 'Inner Drape Outer (R 58)', cx: 97, cy: 146, r: 58, crescentIndex: 1, role: 'outer' },
  { id: 'C4', label: 'Inner Drape Inner (R 55)', cx: 109, cy: 132, r: 55, crescentIndex: 1, role: 'inner' },
  // Crescent 3: Bottom Outer Drape (Flowing Scarf Crescent)
  { id: 'C5', label: 'Outer Drape Outer (R 66)', cx: 100, cy: 164, r: 66, crescentIndex: 2, role: 'outer' },
  { id: 'C6', label: 'Outer Drape Inner (R 63)', cx: 95, cy: 147, r: 63, crescentIndex: 2, role: 'inner' },
];

/**
 * Computes exact SVG crescent path from the intersection of outer circle C_out and inner circle C_in.
 * Returns the lune formed by C_out minus C_in.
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

  // Two exact intersection points P1 and P2
  const p1 = { x: xm + rx, y: ym + ry };
  const p2 = { x: xm - rx, y: ym - ry };

  // Check which arc of outer circle lies outside inner circle using midpoint test
  const ang1 = Math.atan2(p1.y - outer.cy, p1.x - outer.cx);
  const ang2 = Math.atan2(p2.y - outer.cy, p2.x - outer.cx);

  // Normalize clockwise sweep from p1 to p2 on outer circle
  let sweepCw = ang2 - ang1;
  if (sweepCw < 0) sweepCw += Math.PI * 2;

  const midCwAngle = ang1 + sweepCw / 2;
  const midCw = {
    x: outer.cx + outer.r * Math.cos(midCwAngle),
    y: outer.cy + outer.r * Math.sin(midCwAngle),
  };
  const midCwOutsideInner = Math.hypot(midCw.x - inner.cx, midCw.y - inner.cy) > inner.r;

  const outerLargeArc = midCwOutsideInner ? (sweepCw > Math.PI ? 1 : 0) : (Math.PI * 2 - sweepCw > Math.PI ? 1 : 0);
  const outerSweepFlag = midCwOutsideInner ? 1 : 0;

  // For inner arc returning from p2 back to p1, pick the arc that lies INSIDE outer circle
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

  const innerLargeArc = iMidCwInsideOuter ? (iSweepCw > Math.PI ? 1 : 0) : (Math.PI * 2 - iSweepCw > Math.PI ? 1 : 0);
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
 * Mahim Final Mark — Three asymmetrical golden crescents
 */
export const MahimMark: React.FC<MarkProps> = ({
  className = 'w-16 h-20',
  color = '#E6B800',
}) => (
  <svg
    viewBox="0 0 200 260"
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
 * Final Rounded Wordmark — MAHIM & MAHIMSHOP
 * Only the finalized rounded-arch monoline typography seen beneath the final icons
 * and embroidered across the silk, velvet, and knitwear collections.
 */
export const MahimWordmark: React.FC<MarkProps & { variant?: 'mahim' | 'mahimshop' }> = ({
  className = 'h-5',
  color = '#E6B800',
  variant = 'mahim',
}) => {
  if (variant === 'mahimshop') {
    return (
      <svg
        viewBox="0 0 364 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="MAHIMSHOP Wordmark"
      >
        <g stroke={color} strokeWidth="3.1" strokeLinecap="round" strokeLinejoin="round">
          {/* M */}
          <path d="M 4 31 V 14 A 8 8 0 0 1 20 14 V 31 M 20 14 A 8 8 0 0 1 36 14 V 31" />
          {/* A */}
          <path d="M 52 31 V 15 A 10 10 0 0 1 72 15 V 31 M 56 21 H 68" />
          {/* H */}
          <path d="M 88 6 V 31 M 108 6 V 31 M 88 18.5 H 108" />
          {/* I */}
          <path d="M 124 6 V 31" />
          {/* M */}
          <path d="M 140 31 V 14 A 8 8 0 0 1 156 14 V 31 M 156 14 A 8 8 0 0 1 172 14 V 31" />
          {/* S */}
          <path d="M 212 11 C 212 7 206 6 201 6 C 194 6 190 9 190 13 C 190 17.5 198 18 204 19 C 210 20 214 22 214 26 C 214 30 208 31.5 201 31.5 C 195 31.5 190 30 189 27" />
          {/* H */}
          <path d="M 230 6 V 31 M 250 6 V 31 M 230 18.5 H 250" />
          {/* O */}
          <path d="M 278 6 A 12.5 12.5 0 1 0 278.1 6 Z" />
          {/* P */}
          <path d="M 308 31 V 6 H 321 A 7.5 7.5 0 0 1 321 21 H 308" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 178 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="MAHIM Wordmark"
    >
      <g stroke={color} strokeWidth="3.3" strokeLinecap="round" strokeLinejoin="round">
        {/* M */}
        <path d="M 4 31 V 14 A 8 8 0 0 1 20 14 V 31 M 20 14 A 8 8 0 0 1 36 14 V 31" />
        {/* A */}
        <path d="M 52 31 V 15 A 10 10 0 0 1 72 15 V 31 M 56 21 H 68" />
        {/* H */}
        <path d="M 88 6 V 31 M 108 6 V 31 M 88 18.5 H 108" />
        {/* I */}
        <path d="M 124 6 V 31" />
        {/* M */}
        <path d="M 140 31 V 14 A 8 8 0 0 1 156 14 V 31 M 156 14 A 8 8 0 0 1 172 14 V 31" />
      </g>
    </svg>
  );
};

/**
 * 5-Step Logo Morphosis Icons matching the Brand Book PDF:
 * 1: Moon shapes, 2: Female face, 3: Hijab/Scarf, 4: Mahim detail, 5: Mahim Final
 */
export const MorphosisStepIcon: React.FC<{ step: 1 | 2 | 3 | 4 | 5; className?: string }> = ({
  step,
  className = 'w-24 h-32',
}) => {
  const gold = '#E6B800';
  const softGold = 'rgba(230, 184, 0, 0.78)';

  const faceLines = (
    <g stroke={softGold} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {/* Closed serene eyes */}
      <path d="M 76 116 Q 82 120 88 116" />
      <path d="M 112 116 Q 118 120 124 116" />
      {/* Delicate brows */}
      <path d="M 74 108 Q 82 104 89 107" strokeWidth="1.1" />
      <path d="M 111 107 Q 118 104 126 108" strokeWidth="1.1" />
      {/* Subtle nose */}
      <path d="M 97 132 Q 100 135 103 132" strokeWidth="1.2" />
      {/* Gentle lips */}
      <path d="M 91 146 Q 100 144 109 146" strokeWidth="1.3" />
      <path d="M 94 148 Q 100 152 106 148" strokeWidth="1.1" />
    </g>
  );

  return (
    <svg viewBox="0 0 200 260" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {step === 1 &&
        MAHIM_CRESCENT_PATHS.map((d, i) => <path key={i} d={d} fill={gold} />)}

      {step === 2 && (
        <>
          <ellipse cx="100" cy="126" rx="43" ry="56" stroke={softGold} strokeWidth="1.5" />
          {faceLines}
        </>
      )}

      {step === 3 && (
        <>
          <ellipse cx="100" cy="126" rx="41" ry="54" stroke={softGold} strokeWidth="1.4" />
          <path
            d="M 46 135 C 42 78, 66 44, 100 44 C 134 44, 158 78, 154 135 C 151 174, 128 198, 100 202 C 72 198, 49 174, 46 135 Z"
            stroke={gold}
            strokeWidth="1.4"
          />
          <path
            d="M 38 158 C 36 86, 62 34, 100 34 C 138 34, 166 86, 164 158 C 160 202, 134 228, 100 232 C 66 228, 40 202, 38 158 Z"
            stroke={softGold}
            strokeWidth="1.2"
          />
          <path d="M 48 164 C 66 196, 126 206, 156 164" stroke={gold} strokeWidth="1.3" />
          {faceLines}
        </>
      )}

      {step === 4 && (
        <>
          {MAHIM_CRESCENT_PATHS.map((d, i) => (
            <path key={i} d={d} fill={gold} />
          ))}
          {faceLines}
        </>
      )}

      {step === 5 &&
        MAHIM_CRESCENT_PATHS.map((d, i) => <path key={i} d={d} fill={gold} />)}
    </svg>
  );
};
