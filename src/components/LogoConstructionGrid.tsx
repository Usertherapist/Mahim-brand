import React, { useState } from 'react';
import { MAHIM_CIRCLES, MAHIM_CRESCENT_PATHS } from './MahimMarks';

interface LogoConstructionGridProps {
  lang: 'fa' | 'en';
  theme: 'light' | 'dark';
}

export const LogoConstructionGrid: React.FC<LogoConstructionGridProps> = ({ lang, theme }) => {
  const [activeCrescent, setActiveCrescent] = useState<number | null>(null);
  const [showCircles, setShowCircles] = useState(true);
  const [showClearspace, setShowClearspace] = useState(true);
  const [wireframeOnly, setWireframeOnly] = useState(false);

  const isDark = theme === 'dark';

  const crescentMeta = [
    {
      index: 0,
      en: '01 · Crown Crescent',
      fa: '۰۱ · هلال تاج (بالا)',
      descEn:
        'Carved by C1 (R 53.3) & C2 (R 53.2) offset vertically by 25u — forms the tall arched headscarf crown.',
      descFa:
        'حاصل تقاطع دو دایره C1 و C2 با شعاع ۵۳.۳ و جابه‌جایی عمودی ۲۵ واحد — قوس بلند بالایی شال.',
    },
    {
      index: 1,
      en: '02 · Inner Drape',
      fa: '۰۲ · هلال میانی (چین درونی)',
      descEn:
        'Carved by C3 (R 47.2) & C4 (R 48.6) — frames the serene negative space of the female face.',
      descFa:
        'حاصل تقاطع دایره‌های C3 و C4 با شعاع ۴۷.۲ و ۴۸.۶ — دربرگیرنده فضای منفی آرام چهره زنانه.',
    },
    {
      index: 2,
      en: '03 · Outer Drape',
      fa: '۰۳ · هلال بیرونی (سیالیت شال)',
      descEn:
        'Carved by C5 (R 57.4) & C6 (R 59.8) — sweeps gracefully around the base and up the right side.',
      descFa:
        'حاصل تقاطع دایره‌های C5 و C6 با شعاع ۵۷.۴ و ۵۹.۸ — تکمیل‌کننده قوس پایینی و ایستایی نشان.',
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
      {/* Interactive Blueprint Canvas */}
      <div className="lg:col-span-7">
        <div
          className={`relative rounded-[2rem] border p-6 sm:p-10 overflow-hidden transition-colors duration-500 ${
            isDark
              ? 'border-[#E6B800]/22 bg-[#11100C]/85 backdrop-blur-md shadow-[0_24px_80px_-32px_rgba(230,184,0,0.22)]'
              : 'border-[#E6B800]/20 bg-white/75 backdrop-blur-md shadow-[0_24px_80px_-32px_rgba(230,184,0,0.18)]'
          }`}
        >
          {/* Subtle architectural grid background */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              opacity: isDark ? 0.16 : 0.28,
              backgroundImage:
                'linear-gradient(to right, rgba(230,184,0,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(230,184,0,0.16) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />

          {/* Top bar controls */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-6">
            <span
              className={`font-sans-latin text-[11px] uppercase tracking-[0.26em] ${
                isDark ? 'text-[#C8B273]' : 'text-[#8A7A58]'
              }`}
            >
              CIRCULAR GEOMETRY · 6-CIRCLE SYSTEM
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowCircles((v) => !v)}
                className={`px-3 py-1 rounded-full text-[11px] transition-all border cursor-pointer ${
                  showCircles
                    ? isDark
                      ? 'bg-[#E6B800]/20 border-[#E6B800]/55 text-[#F4D56A]'
                      : 'bg-[#E6B800]/15 border-[#E6B800]/50 text-[#7A6000]'
                    : isDark
                      ? 'bg-transparent border-white/15 text-white/50'
                      : 'bg-transparent border-[#1A1815]/10 text-[#1A1815]/50'
                }`}
              >
                {lang === 'fa' ? 'دایره‌های سازنده' : 'Circles'}
              </button>
              <button
                type="button"
                onClick={() => setShowClearspace((v) => !v)}
                className={`px-3 py-1 rounded-full text-[11px] transition-all border cursor-pointer ${
                  showClearspace
                    ? isDark
                      ? 'bg-[#E6B800]/20 border-[#E6B800]/55 text-[#F4D56A]'
                      : 'bg-[#E6B800]/15 border-[#E6B800]/50 text-[#7A6000]'
                    : isDark
                      ? 'bg-transparent border-white/15 text-white/50'
                      : 'bg-transparent border-[#1A1815]/10 text-[#1A1815]/50'
                }`}
              >
                {lang === 'fa' ? 'حریم امن (x)' : 'Clearspace'}
              </button>
              <button
                type="button"
                onClick={() => setWireframeOnly((v) => !v)}
                className={`px-3 py-1 rounded-full text-[11px] transition-all border cursor-pointer ${
                  wireframeOnly
                    ? isDark
                      ? 'bg-[#E6B800] border-[#E6B800] text-[#0C0B09]'
                      : 'bg-[#1A1815] border-[#1A1815] text-[#FAF7F2]'
                    : isDark
                      ? 'bg-transparent border-white/15 text-white/65'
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
              viewBox="-35 -8 270 284"
              className="w-full max-w-[440px] h-auto select-none"
              role="img"
              aria-label="MAHIM Circular Construction Grid"
            >
              {/* Clearspace bounding box */}
              {showClearspace && (
                <g className="transition-opacity duration-500">
                  <rect
                    x="15"
                    y="6"
                    width="170"
                    height="248"
                    fill="none"
                    stroke={isDark ? 'rgba(230, 184, 0, 0.42)' : 'rgba(184, 145, 0, 0.38)'}
                    strokeWidth="0.75"
                    strokeDasharray="3 3"
                  />
                  <rect
                    x="41"
                    y="32"
                    width="118"
                    height="196"
                    fill="none"
                    stroke={isDark ? 'rgba(248, 245, 238, 0.22)' : 'rgba(26, 24, 21, 0.16)'}
                    strokeWidth="0.65"
                  />
                  <line
                    x1="100"
                    y1="0"
                    x2="100"
                    y2="262"
                    stroke={isDark ? 'rgba(248, 245, 238, 0.14)' : 'rgba(26, 24, 21, 0.12)'}
                    strokeWidth="0.6"
                    strokeDasharray="2 4"
                  />
                  <line
                    x1="4"
                    y1="130"
                    x2="196"
                    y2="130"
                    stroke={isDark ? 'rgba(248, 245, 238, 0.14)' : 'rgba(26, 24, 21, 0.12)'}
                    strokeWidth="0.6"
                    strokeDasharray="2 4"
                  />
                  <text
                    x="100"
                    y="22"
                    textAnchor="middle"
                    fill={isDark ? '#D8BC62' : '#9C8446'}
                    fontSize="8.5"
                    fontFamily="DM Sans, sans-serif"
                    letterSpacing="1.5"
                  >
                    1x
                  </text>
                  <text
                    x="100"
                    y="244"
                    textAnchor="middle"
                    fill={isDark ? '#D8BC62' : '#9C8446'}
                    fontSize="8.5"
                    fontFamily="DM Sans, sans-serif"
                    letterSpacing="1.5"
                  >
                    1x
                  </text>
                  <text
                    x="28"
                    y="133"
                    textAnchor="middle"
                    fill={isDark ? '#D8BC62' : '#9C8446'}
                    fontSize="8.5"
                    fontFamily="DM Sans, sans-serif"
                  >
                    1x
                  </text>
                  <text
                    x="172"
                    y="133"
                    textAnchor="middle"
                    fill={isDark ? '#D8BC62' : '#9C8446'}
                    fontSize="8.5"
                    fontFamily="DM Sans, sans-serif"
                  >
                    1x
                  </text>
                </g>
              )}

              {/* 6 Exact Construction Circles */}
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
                              ? '#E6B800'
                              : isDark
                                ? '#F8F5EE'
                                : '#1A1815'
                            : c.role === 'outer'
                              ? 'rgba(230, 184, 0, 0.45)'
                              : isDark
                                ? 'rgba(248, 245, 238, 0.28)'
                                : 'rgba(26, 24, 21, 0.24)'
                        }
                        strokeWidth={isFocused ? 1.15 : 0.7}
                        strokeDasharray={c.role === 'inner' ? '3.5 3' : undefined}
                      />
                      <circle
                        cx={c.cx}
                        cy={c.cy}
                        r={isFocused ? 2.2 : 1.5}
                        fill={c.role === 'outer' ? '#E6B800' : isDark ? '#F8F5EE' : '#1A1815'}
                      />
                      {isFocused && (
                        <text
                          x={c.cx + (c.role === 'outer' ? -18 : 8)}
                          y={c.cy + (c.role === 'outer' ? -6 : 11)}
                          fill={
                            c.role === 'outer'
                              ? isDark
                                ? '#F2D05E'
                                : '#9A7800'
                              : isDark
                                ? '#F8F5EE'
                                : '#1A1815'
                          }
                          fontSize="7.5"
                          fontFamily="DM Sans, sans-serif"
                        >
                          {c.id} · R{c.r.toFixed(1)}
                        </text>
                      )}
                    </g>
                  );
                })}

              {/* The 3 Exact Golden Crescents */}
              {MAHIM_CRESCENT_PATHS.map((d, idx) => {
                const isDimmed = activeCrescent !== null && activeCrescent !== idx;
                return (
                  <path
                    key={idx}
                    d={d}
                    fill={wireframeOnly ? 'rgba(230, 184, 0, 0.14)' : '#E6B800'}
                    stroke={isDark ? '#F2CC3D' : '#B89100'}
                    strokeWidth={wireframeOnly ? 1.25 : 0.35}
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
        <p
          className={`font-sans-latin text-[11px] uppercase tracking-[0.28em] ${
            isDark ? 'text-[#E6B800]' : 'text-[#A68938]'
          }`}
        >
          {lang === 'fa' ? 'ساختار هندسی و گرید دایره‌ای' : 'GEOMETRIC BLUEPRINT'}
        </p>
        <h3
          className={`font-editorial text-3xl sm:text-4xl font-light leading-tight ${
            isDark ? 'text-[#F8F5EE]' : 'text-[#1A1815]'
          }`}
        >
          {lang === 'fa'
            ? 'سه هلال، شش دایره، یک سکوت شاعرانه'
            : 'Three Crescents, Six Circles, Pure Poetic Balance'}
        </h3>
        <p
          className={`text-sm leading-relaxed font-light ${
            isDark ? 'text-[#B8B0A0]' : 'text-[#5C5447]'
          }`}
        >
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
                className={`w-full text-start rounded-2xl p-5 border transition-all duration-300 cursor-pointer ${
                  active
                    ? isDark
                      ? 'bg-[#191610] border-[#E6B800]/65 shadow-[0_14px_40px_-18px_rgba(230,184,0,0.38)]'
                      : 'bg-white border-[#E6B800]/60 shadow-[0_14px_40px_-18px_rgba(230,184,0,0.35)]'
                    : isDark
                      ? 'bg-[#11100C]/75 border-white/10 hover:bg-[#17150F]'
                      : 'bg-white/50 border-[#1A1815]/8 hover:bg-white/80'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-1.5">
                  <span
                    className={`text-sm font-medium ${
                      isDark ? 'text-[#F8F5EE]' : 'text-[#1A1815]'
                    }`}
                  >
                    {lang === 'fa' ? item.fa : item.en}
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E6B800]/85 shrink-0" />
                </div>
                <p
                  className={`text-xs leading-relaxed font-light ${
                    isDark ? 'text-[#A69E8E]' : 'text-[#6E6557]'
                  }`}
                >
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
