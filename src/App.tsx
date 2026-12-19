import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDown,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Sparkles,
  X,
} from 'lucide-react';
import { GoldenHourAtmosphere } from './components/GoldenHourAtmosphere';
import {
  MahimMark,
  MahimWordmark,
  MorphosisStepIcon,
} from './components/MahimMarks';
import { LogoConstructionGrid } from './components/LogoConstructionGrid';
import {
  BRAND_COLORS,
  LOOKBOOK_ITEMS,
  MACRO_SLIDES,
  MORPHOSIS_STEPS,
  type CollectionKey,
  type Lang,
  type LookbookItem,
} from './data/brandData';

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function App() {
  const [lang, setLang] = useState<Lang>('fa');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [activeCollection, setActiveCollection] = useState<CollectionKey>('all');
  const [macroIndex, setMacroIndex] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<LookbookItem | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCopyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1800);
  };

  const filteredLookbook =
    activeCollection === 'all'
      ? LOOKBOOK_ITEMS
      : LOOKBOOK_ITEMS.filter((item) => item.collection === activeCollection);

  const currentMacro = MACRO_SLIDES[macroIndex];

  const navItems = [
    { id: 'philosophy', fa: 'فلسفه و تکامل', en: 'Philosophy' },
    { id: 'geometry', fa: 'گرید و نشان', en: 'Geometry' },
    { id: 'palette', fa: 'رنگ و تایپوگرافی', en: 'Palette & Type' },
    { id: 'lookbook', fa: 'لوک‌بوک', en: 'Lookbook' },
    { id: 'craft', fa: 'جزئیات بافت', en: 'Craft' },
    { id: 'digital', fa: 'کاربرد دیجیتال', en: 'Digital' },
  ];

  return (
    <div className="relative min-h-screen bg-[#FAF7F2] text-[#1A1815] selection:bg-[#E6B800]/25">
      {/* Interactive Golden Hour Light Rays & Floating Dust Motes */}
      <GoldenHourAtmosphere />

      {/* Minimal Floating Editorial Navigation */}
      <header className="fixed top-0 inset-x-0 z-40 transition-all">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-10 pt-5">
          <div className="flex items-center justify-between rounded-full border border-[#E6B800]/18 bg-[#FAF7F2]/75 backdrop-blur-xl px-5 sm:px-7 py-3 shadow-[0_10px_40px_-24px_rgba(160,126,18,0.28)]">
            <a href="#top" className="flex items-center gap-3 group">
              <MahimMark className="w-6 h-8 transition-transform duration-500 group-hover:scale-105" />
              <MahimWordmark className="h-3.5 sm:h-4" color="#1A1815" variant="mahim" />
            </a>

            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="text-xs font-light tracking-wide text-[#5A5245] hover:text-[#B89100] transition-colors"
                >
                  {lang === 'fa' ? item.fa : item.en}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <span className="hidden sm:inline-block font-sans-latin text-[10px] uppercase tracking-[0.26em] text-[#9A875C]">
                BRAND BOOK · 2026
              </span>
              <button
                type="button"
                onClick={() => setLang((prev) => (prev === 'fa' ? 'en' : 'fa'))}
                className="rounded-full border border-[#E6B800]/35 bg-white/80 hover:bg-[#E6B800]/15 px-3.5 py-1.5 text-[11px] font-sans-latin tracking-[0.14em] text-[#6E5922] transition-all cursor-pointer"
                aria-label="Toggle language"
              >
                {lang === 'fa' ? 'EN' : 'فارسی'}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main id="top" className="relative z-10">
        {/* ============================================================
            01 · EDITORIAL COVER / HERO
            ============================================================ */}
        <section className="relative min-h-screen flex items-center pt-28 pb-20 sm:pt-36 sm:pb-28 px-5 sm:px-10">
          <div className="mx-auto max-w-[1320px] w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Editorial Typography & Narrative */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="lg:col-span-6 space-y-8"
              >
                <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E6B800]/30 bg-white/65 backdrop-blur-md px-4 py-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4A600]" />
                  <span className="font-sans-latin text-[11px] uppercase tracking-[0.26em] text-[#8A7336]">
                    {lang === 'fa'
                      ? 'هویت بصری و کتابچه برند · ماهِم'
                      : 'DIGITAL FASHION & IDENTITY BRAND BOOK'}
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-5">
                    <MahimMark className="w-14 h-18 sm:w-16 sm:h-20 drop-shadow-[0_10px_28px_rgba(230,184,0,0.32)]" />
                    <div>
                      <MahimWordmark
                        className="h-7 sm:h-9"
                        color="#1A1815"
                        variant="mahim"
                      />
                      <p className="mt-2 font-editorial italic text-xl sm:text-2xl text-[#9C7E26] tracking-wide">
                        Grace in Every Crescent.
                      </p>
                    </div>
                  </div>

                  <h1 className="pt-4 font-editorial text-4xl sm:text-6xl lg:text-[64px] font-light leading-[1.15] text-[#1A1815]">
                    {lang === 'fa' ? (
                      <>
                        وقار در هر هلال؛
                        <span className="block text-[#8C7434] mt-2">
                          تلاقی نور، ابریشم و سکوت
                        </span>
                      </>
                    ) : (
                      <>
                        Luminous Elegance,
                        <span className="block italic text-[#8C7434] mt-1">
                          Woven in Golden Light
                        </span>
                      </>
                    )}
                  </h1>
                </div>

                <p className="max-w-xl text-sm sm:text-base leading-[2] text-[#5B5245] font-light">
                  {lang === 'fa'
                    ? 'هویت بصری ماهِم (MAHIM / MAHIMSHOP) بر پایه تلاقی شاعرانه سه المان شکل گرفته است: هلال ماه، آرامش چهره زنانه و سیالیت چین‌خوردگی شال. این برندبوک، روایت‌گر دوگانگی درخشان ساعت طلایی و وقار شب است.'
                    : 'MAHIM (MAHIMSHOP) is a poetic convergence of three timeless forms: the waxing crescent moon, serene feminine grace, and the fluid drape of silk. This digital lookbook & identity system celebrates the luminous duality of Golden Hour and midnight stillness.'}
                </p>

                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <a
                    href="#lookbook"
                    className="group inline-flex items-center gap-3 rounded-full bg-[#1A1815] text-[#FAF7F2] px-7 py-3.5 text-xs tracking-wider hover:bg-[#2F2A22] transition-all shadow-[0_16px_40px_-16px_rgba(26,24,21,0.45)]"
                  >
                    <span>{lang === 'fa' ? 'مشاهده لوک‌بوک کالکشن‌ها' : 'Explore The Lookbook'}</span>
                    <ArrowDown className="w-3.5 h-3.5 text-[#E6B800] transition-transform group-hover:translate-y-0.5" />
                  </a>
                  <a
                    href="#geometry"
                    className="inline-flex items-center gap-2 rounded-full border border-[#1A1815]/15 bg-white/60 backdrop-blur-sm px-6 py-3.5 text-xs text-[#4A4237] hover:border-[#E6B800]/60 hover:text-[#1A1815] transition-all"
                  >
                    {lang === 'fa' ? 'گرید هندسی لوگو' : 'Logo Construction Grid'}
                  </a>
                </div>

                {/* Subtle interactive hint for the golden dust motes */}
                <p className="text-[11px] text-[#9A8B70] font-light pt-2">
                  {lang === 'fa'
                    ? '✦ ماوس را در فضا حرکت دهید تا ذرات معلق نور گلدن‌تایم همراه با حرکت شما جابه‌جا شوند.'
                    : '✦ Glide your cursor gently across the canvas to part the floating golden-hour motes.'}
                </p>
              </motion.div>

              {/* Editorial Portrait Frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-6 relative"
              >
                {/* Soft golden backlit halo */}
                <div
                  className="pointer-events-none absolute -inset-8 rounded-[3rem] blur-3xl opacity-50"
                  style={{
                    background:
                      'radial-gradient(circle at 60% 35%, rgba(230,184,0,0.28), rgba(250,247,242,0) 70%)',
                  }}
                />
                <div className="relative rounded-[2.2rem] overflow-hidden border border-white/80 shadow-[0_32px_90px_-34px_rgba(120,96,24,0.32)] bg-[#F3EDE0]">
                  <img
                    src="/images/hero-coastal-satin.jpg"
                    alt="MAHIM Silk & Satin Signature Editorial"
                    className="w-full h-[460px] sm:h-[580px] object-cover object-center transition-transform duration-1000 hover:scale-[1.03]"
                  />
                  {/* Delicate editorial glass caption */}
                  <div className="absolute bottom-5 inset-x-5 rounded-2xl bg-[#FAF7F2]/82 backdrop-blur-md border border-white/70 px-5 py-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-sans-latin text-[10px] uppercase tracking-[0.24em] text-[#9A7E2B]">
                        SILK & SATIN SIGNATURE
                      </p>
                      <p className="text-xs sm:text-sm text-[#1A1815] font-light mt-0.5">
                        {lang === 'fa'
                          ? 'کالکشن امضای ساتن ابریشمی — پترن انتزاعی ماهیم'
                          : 'Pearl Cream Silk Satin · Oversized Crescent Print'}
                      </p>
                    </div>
                    <MahimMark className="w-7 h-9 shrink-0" />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ============================================================
            02 · PHILOSOPHY & 5-STEP LOGO MORPHOSIS (NOCTURNAL CONTRAST)
            ============================================================ */}
        <section
          id="philosophy"
          className="relative py-28 sm:py-36 px-5 sm:px-10 bg-[#000000] text-[#F8F5EE] overflow-hidden"
        >
          {/* Subtle golden nebula glow on dark canvas */}
          <div
            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full blur-[140px] opacity-25"
            style={{
              background: 'radial-gradient(circle, #E6B800 0%, transparent 72%)',
            }}
          />

          <div className="relative z-10 mx-auto max-w-[1320px]">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={fadeUp}
              className="max-w-2xl space-y-4 mb-20"
            >
              <span className="font-sans-latin text-[11px] uppercase tracking-[0.3em] text-[#E6B800]">
                01 · BRAND ESSENCE & MORPHOSIS
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl font-light text-white leading-tight">
                {lang === 'fa'
                  ? 'روایت پنج‌مرحله‌ای تکامل نشان'
                  : 'The Five-Step Logo Morphosis'}
              </h2>
              <p className="text-sm sm:text-base text-[#B7B0A2] font-light leading-relaxed">
                {lang === 'fa'
                  ? 'در دنیای تاریک شب، سه هلال طلایی با تکیه بر فضای منفی، فرم سر و چین‌خوردگی شال را بدون هیچ خط اضافه‌ای تداعی می‌کنند.'
                  : 'Against absolute midnight black, three golden crescents distill facial serenity and flowing scarf folds into pure negative space.'}
              </p>
            </motion.div>

            {/* 5 Steps Horizontal Editorial Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {MORPHOSIS_STEPS.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, delay: idx * 0.08 }}
                  className={`group relative rounded-3xl p-7 border transition-all duration-500 flex flex-col justify-between ${
                    item.step === 5
                      ? 'bg-[#12100B] border-[#E6B800]/55 shadow-[0_24px_60px_-24px_rgba(230,184,0,0.35)]'
                      : 'bg-[#0C0C0C] border-white/10 hover:border-[#E6B800]/35'
                  }`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-sans-latin text-[11px] tracking-[0.22em] text-[#E6B800]/80">
                      0{item.step}
                    </span>
                    {item.step === 5 && (
                      <span className="rounded-full bg-[#E6B800]/15 border border-[#E6B800]/40 px-2.5 py-0.5 text-[10px] font-sans-latin uppercase tracking-widest text-[#E6B800]">
                        Final
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-center py-6">
                    <MorphosisStepIcon
                      step={item.step}
                      className="w-24 h-32 transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="pt-5 border-t border-white/8 space-y-2">
                    <h3 className="font-sans-latin text-xs uppercase tracking-[0.18em] text-[#F8F5EE]">
                      {lang === 'fa' ? item.titleFa : item.titleEn}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#9C9588] font-light">
                      {lang === 'fa' ? item.descFa : item.descEn}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            03 · LOGO CONSTRUCTION GRID & PRODUCT PLACEMENT RULES
            ============================================================ */}
        <section id="geometry" className="py-28 sm:py-40 px-5 sm:px-10">
          <div className="mx-auto max-w-[1320px] space-y-28">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={fadeUp}
            >
              <LogoConstructionGrid lang={lang} />
            </motion.div>

            {/* Product Branding Rules — Subtle Luxury */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={fadeUp}
              className="space-y-12"
            >
              <div className="max-w-2xl space-y-3">
                <span className="font-sans-latin text-[11px] uppercase tracking-[0.28em] text-[#A68938]">
                  02 · SUBTLE LUXURY · PRODUCT PLACEMENT
                </span>
                <h2 className="font-editorial text-4xl sm:text-5xl font-light text-[#1A1815]">
                  {lang === 'fa'
                    ? 'اصل ظرافت در اجرای نشان روی محصول'
                    : 'The Principle of Subtle Luxury'}
                </h2>
                <p className="text-sm sm:text-base text-[#5E5548] font-light leading-relaxed">
                  {lang === 'fa'
                    ? 'نشان ماهیم روی محصولات باید کوچک، باوقار و دقیق باشد تا هرگز حس تبلیغاتی یا شلوغ ایجاد نکند.'
                    : 'On every garment, the MAHIM signature remains understated, delicate, and harmonious with the natural drape of the textile.'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                {/* Rule 1: Silk & Satin */}
                <div className="group rounded-[2rem] overflow-hidden border border-[#E6B800]/18 bg-white/75 backdrop-blur-md shadow-[0_24px_70px_-36px_rgba(120,96,24,0.2)]">
                  <div className="overflow-hidden aspect-[16/10]">
                    <img
                      src="/images/satin-drape-corner.jpg"
                      alt="Silk Satin Corner Embroidery Rule"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-8 space-y-3">
                    <span className="font-sans-latin text-[10px] uppercase tracking-[0.26em] text-[#A68938]">
                      SILK & SATIN SCARVES
                    </span>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-light text-[#1A1815]">
                      {lang === 'fa'
                        ? 'گلدوزی طلایی در گوشه مثلثی'
                        : 'Triangular Corner Metallic Embroidery'}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#62594C] font-light">
                      {lang === 'fa'
                        ? 'روی روسری‌های ساتن و ابریشم، گلدوزی متالیک طلایی (نشان تنها یا همراه با لوگوتایپ کوچک MAHIM) در گوشه مثلثی کار با حفظ دفرمگی طبیعی پارچه اجرا می‌شود.'
                        : 'Executed in fine metallic gold thread at the triangular corner hem — preserving the natural fluid drape. On dark satin portraits, the solo emblem is preferred.'}
                    </p>
                  </div>
                </div>

                {/* Rule 2: Artisanal Knitwear */}
                <div className="group rounded-[2rem] overflow-hidden border border-[#E6B800]/18 bg-white/75 backdrop-blur-md shadow-[0_24px_70px_-36px_rgba(120,96,24,0.2)]">
                  <div className="overflow-hidden aspect-[16/10]">
                    <img
                      src="/images/knitwear-beret-travertine.jpg"
                      alt="Knitwear Woven Patch Rule"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-8 space-y-3">
                    <span className="font-sans-latin text-[10px] uppercase tracking-[0.26em] text-[#A68938]">
                      ARTISANAL KNITWEAR
                    </span>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-light text-[#1A1815]">
                      {lang === 'fa'
                        ? 'لیبل پارچه‌ای دوخته‌شده (۳۰٪ ظریف‌تر)'
                        : 'Petite Cream Woven Patch Label'}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#62594C] font-light">
                      {lang === 'fa'
                        ? 'روی شال‌گردن، کلاه فرانسوی (Beret) و کلاه بافتنی، لیبل پارچه‌ای سفید/کرمی با نشان و تایپ طلایی در لبه کار دوخته می‌شود؛ حدود ۳۰٪ کوچک‌تر از ابعاد استاندارد برای حفظ لطافت بافت.'
                        : 'Sewn cleanly along the ribbed edge of scarves and French berets in warm cream cotton with gold woven emblem — scaled 30% smaller than standard labels.'}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ============================================================
            04 · COLOR SYSTEM & FINAL TYPOGRAPHY LAB
            ============================================================ */}
        <section
          id="palette"
          className="py-28 sm:py-36 px-5 sm:px-10 border-t border-[#E6B800]/15"
        >
          <div className="mx-auto max-w-[1320px] space-y-24">
            {/* Color System */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={fadeUp}
              className="space-y-12"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="max-w-xl space-y-3">
                  <span className="font-sans-latin text-[11px] uppercase tracking-[0.28em] text-[#A68938]">
                    03 · COLOR SYSTEM · NIGHT & GOLDEN HOUR
                  </span>
                  <h2 className="font-editorial text-4xl sm:text-5xl font-light text-[#1A1815]">
                    {lang === 'fa'
                      ? 'دوگانگی رنگی: شب و ساعت طلایی'
                      : 'Duality of Night & Golden Hour'}
                  </h2>
                </div>
                <p className="text-xs text-[#8C7F6A] font-light">
                  {lang === 'fa'
                    ? 'برای کپی کد رنگ، روی هر کارت کلیک کنید.'
                    : 'Click any swatch to copy its exact HEX value.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
                {BRAND_COLORS.map((swatch) => {
                  const isCopied = copiedHex === swatch.hex;
                  return (
                    <button
                      key={swatch.hex}
                      type="button"
                      onClick={() => handleCopyHex(swatch.hex)}
                      className="group text-start rounded-[1.75rem] overflow-hidden border border-[#1A1815]/8 bg-white/80 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_50px_-24px_rgba(150,120,25,0.28)] cursor-pointer flex flex-col"
                    >
                      <div
                        className={`h-44 w-full relative p-5 flex items-end justify-between ${
                          swatch.border ? 'border-b border-[#1A1815]/8' : ''
                        }`}
                        style={{ backgroundColor: swatch.hex }}
                      >
                        <span
                          className={`font-sans-latin text-xs tracking-[0.18em] ${
                            swatch.isDark ? 'text-white/90' : 'text-[#1A1815]/85'
                          }`}
                        >
                          {swatch.hex}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-sans-latin transition-all ${
                            swatch.isDark
                              ? 'bg-white/15 text-white'
                              : 'bg-[#1A1815]/8 text-[#1A1815]'
                          }`}
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3 h-3" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3 opacity-70" />
                              HEX
                            </>
                          )}
                        </span>
                      </div>
                      <div className="p-5 space-y-1.5 flex-1">
                        <h3 className="text-sm font-medium text-[#1A1815]">
                          {lang === 'fa' ? swatch.nameFa : swatch.nameEn}
                        </h3>
                        <p className="text-[11px] leading-relaxed text-[#6E6557] font-light">
                          {lang === 'fa' ? swatch.roleFa : swatch.roleEn}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Final Wordmark & Editorial Typography Specimen */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={fadeUp}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
            >
              {/* Final Wordmark Card inside #222222 Charcoal Surface */}
              <div className="lg:col-span-6 rounded-[2.2rem] bg-[#222222] text-[#F8F5EE] p-8 sm:p-12 flex flex-col justify-between space-y-10 shadow-[0_28px_80px_-30px_rgba(0,0,0,0.45)]">
                <div className="space-y-3">
                  <span className="inline-block rounded-full bg-[#E6B800] text-[#1A1815] px-4 py-1 text-[11px] font-sans-latin font-medium tracking-[0.12em]">
                    Final Wordmark
                  </span>
                  <h3 className="font-editorial text-3xl sm:text-4xl font-light text-white pt-2">
                    {lang === 'fa'
                      ? 'لوگوتایپ نهایی قوسی و لطیف'
                      : 'Final Curved-Arch Wordmark'}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#B7B0A2] font-light leading-relaxed">
                    {lang === 'fa'
                      ? 'نسخه نهایی لوگوتایپ ماهیم با انحناهای نرم و قوسی هم‌راستا با هلال‌های نشان طراحی شده و تنها نسخه رسمی مورد استفاده زیر لوگوها و روی محصولات است.'
                      : 'Harmonized with the crescent arcs of the emblem, this soft rounded-arch monoline wordmark is the sole approved lockup across products and digital frames.'}
                  </p>
                </div>

                <div className="space-y-8 py-6 border-y border-white/10">
                  <div className="space-y-2.5">
                    <span className="font-sans-latin text-[10px] uppercase tracking-[0.26em] text-[#E6B800]/75">
                      PRIMARY WORDMARK
                    </span>
                    <div className="pt-1">
                      <MahimWordmark className="h-9 sm:h-11" color="#E6B800" variant="mahim" />
                    </div>
                  </div>
                  <div className="space-y-2.5">
                    <span className="font-sans-latin text-[10px] uppercase tracking-[0.26em] text-[#E6B800]/75">
                      RETAIL / DIGITAL EXTENSION
                    </span>
                    <div className="pt-1">
                      <MahimWordmark
                        className="h-6 sm:h-8 max-w-full"
                        color="#E6B800"
                        variant="mahimshop"
                      />
                    </div>
                  </div>
                </div>

                <p className="text-[11px] text-[#9A9284] font-light">
                  {lang === 'fa'
                    ? 'تمام اتودهای زاویه‌دار اولیه صرفاً مرحله تمرین بوده‌اند و از سیستم نهایی کنار گذاشته شده‌اند.'
                    : 'All earlier angular draft studies are deprecated; only the rounded-arch wordmark is official.'}
                </p>
              </div>

              {/* Editorial Web Typography Pairing */}
              <div className="lg:col-span-6 rounded-[2.2rem] bg-white/75 backdrop-blur-md border border-[#E6B800]/20 p-8 sm:p-12 flex flex-col justify-between space-y-10">
                <div className="space-y-3">
                  <span className="font-sans-latin text-[11px] uppercase tracking-[0.26em] text-[#A68938]">
                    EDITORIAL TYPOGRAPHY PAIRING
                  </span>
                  <h3 className="font-editorial text-3xl sm:text-4xl font-light text-[#1A1815]">
                    {lang === 'fa' ? 'تایپوگرافی مجله‌ای و مینیمال' : 'High-Fashion Serif & Minimal Sans'}
                  </h3>
                </div>

                <div className="space-y-8">
                  <div className="pb-7 border-b border-[#1A1815]/8 space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-sans-latin text-[#8C7B52] uppercase tracking-[0.2em]">
                      <span>Display / Editorial Headlines</span>
                      <span>Cormorant Garamond</span>
                    </div>
                    <p className="font-editorial text-4xl sm:text-5xl font-light text-[#1A1815] tracking-wide">
                      Grace in Every Crescent
                    </p>
                    <p className="font-editorial italic text-xl text-[#8C7434]">
                      Aa Bb Cc Dd Ee · 01 02 03 04
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-sans-latin text-[#8C7B52] uppercase tracking-[0.2em]">
                      <span>Body & Interface</span>
                      <span>DM Sans · Vazirmatn</span>
                    </div>
                    <p className="text-base sm:text-lg font-light text-[#1A1815] leading-relaxed">
                      {lang === 'fa'
                        ? 'وقار در هر هلال — سادگی، تنفس بصری و خوانایی نرم برای متون فارسی و انگلیسی.'
                        : 'Clean geometric clarity for body copy, captions, and refined luxury UI controls.'}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ============================================================
            05 · THE LOOKBOOK — 4 COLLECTIONS EDITORIAL GALLERY
            ============================================================ */}
        <section id="lookbook" className="py-28 sm:py-40 px-5 sm:px-10">
          <div className="mx-auto max-w-[1320px] space-y-14">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={fadeUp}
              className="flex flex-col lg:flex-row lg:items-end justify-between gap-8"
            >
              <div className="max-w-2xl space-y-3">
                <span className="font-sans-latin text-[11px] uppercase tracking-[0.28em] text-[#A68938]">
                  04 · THE LOOKBOOK · COLLECTIONS
                </span>
                <h2 className="font-editorial text-4xl sm:text-6xl font-light text-[#1A1815]">
                  {lang === 'fa'
                    ? 'گالری کالکشن‌ها و استایلینگ'
                    : 'Editorial Lookbook & Collections'}
                </h2>
              </div>

              {/* Collection Filter Pills */}
              <div className="flex flex-wrap items-center gap-2.5">
                {(
                  [
                    { key: 'all', fa: 'همه کالکشن‌ها', en: 'All' },
                    { key: 'satin', fa: 'امضای ساتن', en: 'Silk & Satin' },
                    { key: 'velvet', fa: 'مخمل زربفت', en: 'Winter Velvet' },
                    { key: 'knitwear', fa: 'بافت کاموایی', en: 'Artisanal Knitwear' },
                  ] as const
                ).map((tab) => {
                  const active = activeCollection === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setActiveCollection(tab.key)}
                      className={`px-5 py-2 rounded-full text-xs transition-all cursor-pointer border ${
                        active
                          ? 'bg-[#1A1815] text-[#FAF7F2] border-[#1A1815]'
                          : 'bg-white/65 text-[#5A5144] border-[#1A1815]/10 hover:border-[#E6B800]/60'
                      }`}
                    >
                      {lang === 'fa' ? tab.fa : tab.en}
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Asymmetric Editorial Magazine Grid */}
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10"
            >
              <AnimatePresence mode="popLayout">
                {filteredLookbook.map((item, idx) => {
                  // Create an airy editorial magazine rhythm (7/5 alternating with 5/7)
                  const spanClass =
                    idx % 4 === 0
                      ? 'md:col-span-7'
                      : idx % 4 === 1
                        ? 'md:col-span-5'
                        : idx % 4 === 2
                          ? 'md:col-span-5'
                          : 'md:col-span-7';

                  return (
                    <motion.article
                      layout
                      key={item.id}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.6 }}
                      onClick={() => setLightboxItem(item)}
                      className={`${spanClass} group cursor-pointer space-y-4`}
                    >
                      <div className="relative overflow-hidden rounded-[2rem] bg-[#EFE9DC] border border-white/80 shadow-[0_24px_70px_-36px_rgba(110,88,20,0.28)]">
                        <img
                          src={item.image}
                          alt={lang === 'fa' ? item.titleFa : item.titleEn}
                          loading="lazy"
                          className="w-full h-[340px] sm:h-[420px] object-cover transition-transform duration-1000 group-hover:scale-[1.04]"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      </div>
                      <div className="px-2 flex items-start justify-between gap-4">
                        <div className="space-y-1">
                          <span className="font-sans-latin text-[10px] uppercase tracking-[0.24em] text-[#A68938]">
                            {lang === 'fa' ? item.tagFa : item.tagEn}
                          </span>
                          <h3 className="font-editorial text-2xl sm:text-[26px] font-light text-[#1A1815]">
                            {lang === 'fa' ? item.titleFa : item.titleEn}
                          </h3>
                          <p className="text-xs leading-relaxed text-[#696053] font-light max-w-lg">
                            {lang === 'fa' ? item.captionFa : item.captionEn}
                          </p>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* ============================================================
            06 · CRAFTSMANSHIP MACRO DETAILS SLIDER
            ============================================================ */}
        <section
          id="craft"
          className="py-28 sm:py-36 px-5 sm:px-10 bg-[#F3EEE4]/75 border-y border-[#E6B800]/15"
        >
          <div className="mx-auto max-w-[1320px]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-5 space-y-6">
                <span className="font-sans-latin text-[11px] uppercase tracking-[0.28em] text-[#A68938]">
                  05 · REAL CRAFTSMANSHIP · MACRO
                </span>
                <h2 className="font-editorial text-4xl sm:text-5xl font-light text-[#1A1815] leading-tight">
                  {lang === 'fa'
                    ? 'نمای ماکرو و ظرافت دوخت'
                    : 'Craftsmanship in Every Stitch'}
                </h2>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentMacro.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-3 pt-2"
                  >
                    <p className="font-sans-latin text-xs uppercase tracking-[0.22em] text-[#9A7D28]">
                      {lang === 'fa' ? currentMacro.labelFa : currentMacro.labelEn}
                    </p>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-light text-[#1A1815]">
                      {lang === 'fa' ? currentMacro.titleFa : currentMacro.titleEn}
                    </h3>
                    <p className="text-sm leading-[1.9] text-[#5E5548] font-light">
                      {lang === 'fa' ? currentMacro.detailFa : currentMacro.detailEn}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Slider Navigation */}
                <div className="flex items-center gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      setMacroIndex((i) => (i - 1 + MACRO_SLIDES.length) % MACRO_SLIDES.length)
                    }
                    className="w-11 h-11 rounded-full border border-[#1A1815]/15 bg-white/80 flex items-center justify-center hover:border-[#E6B800] transition-colors cursor-pointer"
                    aria-label="Previous macro slide"
                  >
                    {lang === 'fa' ? (
                      <ChevronRight className="w-4 h-4 text-[#1A1815]" />
                    ) : (
                      <ChevronLeft className="w-4 h-4 text-[#1A1815]" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMacroIndex((i) => (i + 1) % MACRO_SLIDES.length)}
                    className="w-11 h-11 rounded-full border border-[#1A1815]/15 bg-white/80 flex items-center justify-center hover:border-[#E6B800] transition-colors cursor-pointer"
                    aria-label="Next macro slide"
                  >
                    {lang === 'fa' ? (
                      <ChevronLeft className="w-4 h-4 text-[#1A1815]" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-[#1A1815]" />
                    )}
                  </button>

                  <div className="flex items-center gap-2 ms-4">
                    {MACRO_SLIDES.map((slide, idx) => (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => setMacroIndex(idx)}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          idx === macroIndex
                            ? 'w-8 bg-[#E6B800]'
                            : 'w-2 bg-[#1A1815]/20 hover:bg-[#1A1815]/40'
                        }`}
                        aria-label={`Macro slide ${idx + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="relative rounded-[2.2rem] overflow-hidden border border-white/85 shadow-[0_32px_90px_-34px_rgba(120,96,24,0.3)] bg-[#EAE2D3] aspect-[16/11]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentMacro.id}
                      src={currentMacro.image}
                      alt={lang === 'fa' ? currentMacro.titleFa : currentMacro.titleEn}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.55 }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            07 · DIGITAL APPLICATIONS (SQUIRCLE & CIRCLE · MAHIMSHOP)
            ============================================================ */}
        <section id="digital" className="py-28 sm:py-40 px-5 sm:px-10">
          <div className="mx-auto max-w-[1320px] space-y-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={fadeUp}
              className="text-center max-w-2xl mx-auto space-y-4"
            >
              <span className="font-sans-latin text-[11px] uppercase tracking-[0.3em] text-[#A68938]">
                06 · DIGITAL APPLICATIONS · MAHIMSHOP
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl font-light text-[#1A1815]">
                {lang === 'fa'
                  ? 'فریم‌های رسمی دیجیتال و اپلیکیشن'
                  : 'Official Digital Containers'}
              </h2>
              <p className="text-sm text-[#62594C] font-light leading-relaxed">
                {lang === 'fa'
                  ? 'نشان نهایی ماهیم در دو قالب استاندارد Squircle و Circle با پس‌زمینه سفید خالص و لوگوتایپ رسمی MAHIMSHOP در زیر فریم.'
                  : 'The final MAHIM mark housed in pure white Squircle and Circle containers, paired with the official rounded MAHIMSHOP wordmark beneath.'}
              </p>
            </motion.div>

            {/* Dark Showcase matching the Brand Book PDF */}
            <div className="rounded-[2.6rem] bg-[#000000] p-10 sm:p-16 lg:p-20 border border-[#E6B800]/20 shadow-[0_36px_100px_-36px_rgba(0,0,0,0.65)]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center justify-items-center">
                {/* Squircle Container */}
                <div className="flex flex-col items-center gap-7">
                  <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-[2.8rem] bg-[#FFFFFF] flex items-center justify-center shadow-[0_24px_60px_-20px_rgba(230,184,0,0.3)] transition-transform duration-500 hover:scale-[1.03]">
                    <MahimMark className="w-24 h-32 sm:w-28 sm:h-36" color="#E6B800" />
                  </div>
                  <div className="flex flex-col items-center gap-2.5">
                    <MahimWordmark className="h-4 sm:h-5" color="#E6B800" variant="mahimshop" />
                    <span className="font-sans-latin text-[10px] uppercase tracking-[0.26em] text-white/45">
                      SQUIRCLE · APP ICON
                    </span>
                  </div>
                </div>

                {/* Circle Container */}
                <div className="flex flex-col items-center gap-7">
                  <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-[#FFFFFF] flex items-center justify-center shadow-[0_24px_60px_-20px_rgba(230,184,0,0.3)] transition-transform duration-500 hover:scale-[1.03]">
                    <MahimMark className="w-24 h-32 sm:w-28 sm:h-36" color="#E6B800" />
                  </div>
                  <div className="flex flex-col items-center gap-2.5">
                    <MahimWordmark className="h-4 sm:h-5" color="#E6B800" variant="mahimshop" />
                    <span className="font-sans-latin text-[10px] uppercase tracking-[0.26em] text-white/45">
                      CIRCLE · SOCIAL AVATAR
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Minimalist Fashion House Footer */}
      <footer className="relative z-10 border-t border-[#E6B800]/18 py-16 px-5 sm:px-10 bg-[#FAF7F2]/80 backdrop-blur-md">
        <div className="mx-auto max-w-[1320px] flex flex-col sm:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <MahimMark className="w-8 h-10" />
            <div className="space-y-1">
              <MahimWordmark className="h-4" color="#1A1815" variant="mahimshop" />
              <p className="font-editorial italic text-sm text-[#8C7434]">
                Grace in Every Crescent.
              </p>
            </div>
          </div>
          <p className="font-sans-latin text-[11px] uppercase tracking-[0.24em] text-[#8E816B]">
            © {new Date().getFullYear()} MAHIM · DIGITAL IDENTITY BRAND BOOK
          </p>
        </div>
      </footer>

      {/* Editorial Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-10"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full rounded-[2rem] overflow-hidden bg-[#FAF7F2] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="absolute top-4 end-4 z-10 w-10 h-10 rounded-full bg-black/55 text-white flex items-center justify-center hover:bg-black/80 transition-colors cursor-pointer"
                aria-label="Close preview"
              >
                <X className="w-4 h-4" />
              </button>
              <img
                src={lightboxItem.image}
                alt={lang === 'fa' ? lightboxItem.titleFa : lightboxItem.titleEn}
                className="w-full max-h-[72vh] object-cover"
              />
              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="font-sans-latin text-[10px] uppercase tracking-[0.24em] text-[#A68938]">
                    {lang === 'fa' ? lightboxItem.tagFa : lightboxItem.tagEn}
                  </span>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-light text-[#1A1815]">
                    {lang === 'fa' ? lightboxItem.titleFa : lightboxItem.titleEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#62594C] font-light">
                    {lang === 'fa' ? lightboxItem.captionFa : lightboxItem.captionEn}
                  </p>
                </div>
                <MahimMark className="w-8 h-10 shrink-0" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
