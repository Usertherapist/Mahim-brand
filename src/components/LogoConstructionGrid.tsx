import React, { useState } from 'react';
import { MAHIM_CIRCLES, MAHIM_CRESCENT_PATHS } from './MahimMarks';

interface LogoConstructionGridProps {
  lang: 'fa' | 'en';
}

export const LogoConstructionGrid: React.FC<LogoConstructionGridProps> = ({ lang }) => {
  const [activeCrescent, setActiveCrescent] = useState<number | null>(null);
  const [showCircles, setShowCircles] = useState(true);
  const [showClearspace, setShowClearspace] = useState(true);
  const [wireframeOnly, setWireframeOnly] = useState(false);

  const crescentMeta = [
    {
      index: 0,
      en: '01 · Crown Crescent',
      fa: '۰۱ · هلال تاج (بالا)',
      descEn: 'Carved by C1 (R 62) & C2 (R 62) offset vertically by 20u — echoes the top arch of a silk headscarf.',
      descFa: 'حاصل تقاطع دو دایره C1 و C2 با شعاع ۶۲ و جابه‌جایی عمودی — تداعی‌گر قوس بالایی شال.',
    },
    {
      index: 1,
      en: '02 · Inner Drape',
      fa: '۰۲ · هلال میانی (چین درونی)',
      descEn: 'Carved by C3 (R 58) & C4 (R 55) — frames the serene negative space of the female face.',
      descFa: 'حاصل تقاطع دایره‌های C3 و C4 — دربرگیرنده فضای منفی آرام چهره زنانه.',
    },
    {
      index: 2,
      en: '03 · Outer Drape',
      fa: '۰۳ · هلال بیرونی (سیالیت شال)',
      descEn: 'Carved by C5 (R 66) & C6 (R 63) — anchors the silhouette with a sweeping golden crescent.',
      descFa: 'حاصل تقاطع دایره‌های C5 و C6 — تکمیل‌کننده ریتم سیال و ایستایی نشان.',
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
      {/* Interactive Blueprint Canvas */}
      <div className="lg:col-span-7">
        <div className="relative rounded-[2rem] border border-[#E6B800]/20 bg-white/75 backdrop-blur-md p-6 sm:p-10 shadow-[0_24px_80px_-32px_rgba(230,184,0,0.18)] overflow-hidden">
          {/* Subtle architectural grid background */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.28]"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(230,184,0,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(230,184,0,0.14) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />

          {/* Top bar controls */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-6">
            <span className="font-sans-latin text-[11px] uppercase tracking-[0.26em] text-[#8A7A58]">
              CIRCULAR GEOMETRY · 6-CIRCLE SYSTEM
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowCircles((v) => !v)}
                className={`px-3 py-1 rounded-full text-[11px] transition-all border ${
                  showCircles
                    ? 'bg-[#E6B800]/15 border-[#E6B800]/50 text-[#7A6000]'
                    : 'bg-transparent border-[#1A1815]/10 text-[#1A1815]/50'
                }`}
              >
                {lang === 'fa' ? 'دایره‌های سازنده' : 'Circles'}
              </button>
              <button
                type="button"
                onClick={() => setShowClearspace((v) => !v)}
                className={`px-3 py-1 rounded-full text-[11px] transition-all border ${
                  showClearspace
                    ? 'bg-[#E6B800]/15 border-[#E6B800]/50 text-[#7A6000]'
                    : 'bg-transparent border-[#1A1815]/10 text-[#1A1815]/50'
                }`}
              >
                {lang === 'fa' ? 'حریم امن (x)' : 'Clearspace'}
              </button>
              <button
                type="button"
                onClick={() => setWireframeOnly((v) => !v)}
                className={`px-3 py-1 rounded-full text-[11px] transition-all border ${
                  wireframeOnly
                    ? 'bg-[#1A1815] border-[#1A1815] text-[#FAF7F2]'
                    : 'bg-transparent border-[#1A1815]/10 text-[#1A1815]/60'
                }`}
              >
                {lang === 'fa' ? 'حالت خطی' : 'Outline'}
              </button>
            </div>
          </div>

          {/* Precision SVG Diagram */}
          <div className="relative z-10 flex items-center justify-center py-2">
            <svg
              viewBox="-40 -10 280 295"
              className="w-full max-w-[440px] h-auto select-none"
              role="img"
              aria-label="MAHIM Circular Construction Grid"
            >
              {/* Clearspace bounding box (1x margin) */}
              {showClearspace && (
                <g className="transition-opacity duration-500">
                  {/* Outer safe zone */}
                  <rect
                    x="10"
                    y="10"
                    width="180"
                    height="250"
                    fill="none"
                    stroke="rgba(184, 145, 0, 0.35)"
                    strokeWidth="0.75"
                    strokeDasharray="3 3"
                  />
                  {/* Inner logo bounding box */}
                  <rect
                    x="34"
                    y="40"
                    width="132"
                    height="190"
                    fill="none"
                    stroke="rgba(26, 24, 21, 0.16)"
                    strokeWidth="0.65"
                  />
                  {/* Center vertical & horizontal axes */}
                  <line
                    x1="100"
                    y1="4"
                    x2="100"
                    y2="266"
                    stroke="rgba(26, 24, 21, 0.12)"
                    strokeWidth="0.6"
                    strokeDasharray="2 4"
                  />
                  <line
                    x1="4"
                    y1="135"
                    x2="196"
                    y2="135"
                    stroke="rgba(26, 24, 21, 0.12)"
                    strokeWidth="0.6"
                    strokeDasharray="2 4"
                  />
                  {/* x-unit labels */}
                  <text
                    x="100"
                    y="28"
                    textAnchor="middle"
                    fill="#9C8446"
                    fontSize="8.5"
                    fontFamily="DM Sans, sans-serif"
                    letterSpacing="1.5"
                  >
                    1x
                  </text>
                  <text
                    x="100"
                    y="251"
                    textAnchor="middle"
                    fill="#9C8446"
                    fontSize="8.5"
                    fontFamily="DM Sans, sans-serif"
                    letterSpacing="1.5"
                  >
                    1x
                  </text>
                  <text
                    x="22"
                    y="138"
                    textAnchor="middle"
                    fill="#9C8446"
                    fontSize="8.5"
                    fontFamily="DM Sans, sans-serif"
                  >
                    1x
                  </text>
                  <text
                    x="178"
                    y="138"
                    textAnchor="middle"
                    fill="#9C8446"
                    fontSize="8.5"
                    fontFamily="DM Sans, sans-serif"
                  >
                    1x
                  </text>
                </g>
              )}

              {/* 6 Construction Circles */}
              {showCircles &&
                MAHIM_CIRCLES.map((c) => {
                  const isHighlighted =
                    activeCrescent === null || activeCrescent === c.crescentIndex;
                  const isFocused = activeCrescent === c.crescentIndex;
                  return (
                    <g
                      key={c.id}
                      style={{
                        opacity: isHighlighted ? 1 : 0.14,
                        transition: 'opacity 320ms ease',
                      }}
                    >
                      <circle
                        cx={c.cx}
                        cy={c.cy}
                        r={c.r}
                        fill="none"
                        stroke={
                          isFocused
                            ? c.role === 'outer'
                              ? '#C49A00'
                              : '#1A1815'
                            : c.role === 'outer'
                              ? 'rgba(204, 160, 0, 0.45)'
                              : 'rgba(26, 24, 21, 0.24)'
                        }
                        strokeWidth={isFocused ? 1.15 : 0.7}
                        strokeDasharray={c.role === 'inner' ? '3.5 3' : undefined}
                      />
                      {/* Center crosshair */}
                      <circle
                        cx={c.cx}
                        cy={c.cy}
                        r={isFocused ? 2.2 : 1.5}
                        fill={c.role === 'outer' ? '#E6B800' : '#1A1815'}
                      />
                      {isFocused && (
                        <text
                          x={c.cx + (c.role === 'outer' ? -14 : 8)}
                          y={c.cy + (c.role === 'outer' ? -6 : 11)}
                          fill={c.role === 'outer' ? '#9A7800' : '#1A1815'}
                          fontSize="7.5"
                          fontFamily="DM Sans, sans-serif"
                        >
                          {c.id} · R{c.r}
                        </text>
                      )}
                    </g>
                  );
                })}

              {/* The 3 Golden Crescents */}
              {MAHIM_CRESCENT_PATHS.map((d, idx) => {
                const isDimmed = activeCrescent !== null && activeCrescent !== idx;
                return (
                  <path
                    key={idx}
                    d={d}
                    fill={wireframeOnly ? 'rgba(230, 184, 0, 0.1)' : '#E6B800'}
                    stroke="#B89100"
                    strokeWidth={wireframeOnly ? 1.25 : 0.4}
                    onMouseEnter={() => setActiveCrescent(idx)}
                    onMouseLeave={() => setActiveCrescent(null)}
                    className="cursor-pointer transition-all duration-300"
                    style={{ opacity: isDimmed ? 0.22 : 1 }}
                  />
                );
              })}
            </svg>
          </div>
        </div>
      </div>

      {/* Explanatory Cards for Each Crescent */}
      <div className="lg:col-span-5 space-y-4">
        <p className="font-sans-latin text-[11px] uppercase tracking-[0.28em] text-[#A68938]">
          {lang === 'fa' ? 'ساختار هندسی و گرید دایره‌ای' : 'GEOMETRIC BLUEPRINT'}
        </p>
        <h3 className="font-editorial text-3xl sm:text-4xl font-light text-[#1A1815] leading-tight">
          {lang === 'fa'
            ? 'سه هلال، شش دایره، یک سکوت شاعرانه'
            : 'Three Crescents, Six Circles, Pure Poetic Balance'}
        </h3>
        <p className="text-sm leading-relaxed text-[#5C5447] font-light">
          {lang === 'fa'
            ? 'نشان نهایی ماهیم از هم‌پوشانی دقیق شش دایره متقاطع ساخته شده است. روی هر هلال یا کارت زیر حرکت کنید تا دایره‌های سازنده آن را ببینید.'
            : 'The final MAHIM emblem is carved purely from six intersecting circles. Hover over any crescent or layer below to inspect its exact circular geometry.'}
        </p>

        <div className="pt-3 space-y-3">
          {crescentMeta.map((item) => {
            const active = activeCrescent === item.index;
            return (
              <button
                key={item.index}
                type="button"
                onMouseEnter={() => setActiveCrescent(item.index)}
                onMouseLeave={() => setActiveCrescent(null)}
                onClick={() =>
                  setActiveCrescent((prev) => (prev === item.index ? null : item.index))
                }
                className={`w-full text-start rounded-2xl p-5 border transition-all duration-300 ${
                  active
                    ? 'bg-white border-[#E6B800]/60 shadow-[0_14px_40px_-18px_rgba(230,184,0,0.35)]'
                    : 'bg-white/50 border-[#1A1815]/8 hover:bg-white/80'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-1.5">
                  <span className="text-sm font-medium text-[#1A1815]">
                    {lang === 'fa' ? item.fa : item.en}
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E6B800]/80 shrink-0" />
                </div>
                <p className="text-xs leading-relaxed text-[#6E6557] font-light">
                  {lang === 'fa' ? item.descFa : item.descEn}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
