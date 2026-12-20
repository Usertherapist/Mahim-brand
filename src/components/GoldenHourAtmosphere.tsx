import React, { useEffect, useRef } from 'react';

interface Mote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseVx: number;
  baseVy: number;
  radius: number;
  alpha: number;
  phase: number;
  twinkleSpeed: number;
  depth: number;
  hueShift: number;
}

interface GoldenHourAtmosphereProps {
  theme: 'light' | 'dark';
}

export const GoldenHourAtmosphere: React.FC<GoldenHourAtmosphereProps> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const moteCount = width < 768 ? 44 : 78;
    const motes: Mote[] = Array.from({ length: moteCount }, () => {
      const isBokeh = Math.random() < 0.18;
      const depth = isBokeh ? 0.35 + Math.random() * 0.25 : 0.6 + Math.random() * 0.4;
      const radius = isBokeh ? 5.5 + Math.random() * 7.5 : 1.1 + Math.random() * 2.6;
      const baseVx = (Math.random() - 0.35) * 0.22 * depth;
      const baseVy = (-0.08 - Math.random() * 0.18) * depth;

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: baseVx,
        vy: baseVy,
        baseVx,
        baseVy,
        radius,
        alpha: isBokeh ? 0.12 + Math.random() * 0.14 : 0.25 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.006 + Math.random() * 0.014,
        depth,
        hueShift: Math.random(),
      };
    });

    const pointer = {
      x: -9999,
      y: -9999,
      prevX: -9999,
      prevY: -9999,
      vx: 0,
      vy: 0,
      active: false,
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!pointer.active) {
        pointer.prevX = e.clientX;
        pointer.prevY = e.clientY;
        pointer.active = true;
      } else {
        pointer.prevX = pointer.x;
        pointer.prevY = pointer.y;
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.vx = Math.max(-28, Math.min(28, (pointer.x - pointer.prevX) * 0.45));
      pointer.vy = Math.max(-28, Math.min(28, (pointer.y - pointer.prevY) * 0.45));
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.vx = 0;
      pointer.vy = 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    let time = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      time += 1;

      pointer.vx *= 0.88;
      pointer.vy *= 0.88;

      const isDark = themeRef.current === 'dark';
      const influenceRadius = 165;

      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];

        if (!prefersReducedMotion) {
          const driftX = Math.sin(time * 0.0045 + m.phase) * 0.012;
          const driftY = Math.cos(time * 0.0038 + m.phase * 1.3) * 0.01;

          if (pointer.active) {
            const dx = m.x - pointer.x;
            const dy = m.y - pointer.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < influenceRadius * influenceRadius && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const falloff = (1 - dist / influenceRadius) * (1 - dist / influenceRadius);
              const pushStrength = 0.42 * falloff * m.depth;
              m.vx += (dx / dist) * pushStrength;
              m.vy += (dy / dist) * pushStrength;
              m.vx += pointer.vx * 0.055 * falloff * m.depth;
              m.vy += pointer.vy * 0.055 * falloff * m.depth;
            }
          }

          m.vx += (m.baseVx + driftX - m.vx) * 0.032;
          m.vy += (m.baseVy + driftY - m.vy) * 0.032;

          m.x += m.vx;
          m.y += m.vy;

          const pad = m.radius * 3 + 20;
          if (m.x < -pad) m.x = width + pad;
          if (m.x > width + pad) m.x = -pad;
          if (m.y < -pad) m.y = height + pad;
          if (m.y > height + pad) m.y = -pad;
        }

        const shimmer = 0.62 + 0.38 * Math.sin(time * m.twinkleSpeed + m.phase);
        const currentAlpha = m.alpha * shimmer * (isDark ? 1.15 : 1.0);

        const glowRadius = m.radius * (isDark ? 3.6 : 3.2);
        const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, glowRadius);

        const coreColor = isDark
          ? m.hueShift > 0.45
            ? `rgba(248, 214, 96, ${Math.min(1, currentAlpha).toFixed(3)})`
            : `rgba(230, 184, 0, ${Math.min(1, currentAlpha).toFixed(3)})`
          : m.hueShift > 0.45
            ? `rgba(230, 184, 0, ${currentAlpha.toFixed(3)})`
            : `rgba(246, 212, 102, ${currentAlpha.toFixed(3)})`;

        const midColor = isDark
          ? `rgba(230, 184, 0, ${(currentAlpha * 0.34).toFixed(3)})`
          : `rgba(240, 198, 65, ${(currentAlpha * 0.38).toFixed(3)})`;

        grad.addColorStop(0, coreColor);
        grad.addColorStop(0.42, midColor);
        grad.addColorStop(1, 'rgba(230, 184, 0, 0)');

        ctx.beginPath();
        ctx.fillStyle = grad;
        ctx.arc(m.x, m.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = window.requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  const isDark = theme === 'dark';

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-opacity duration-700"
      aria-hidden="true"
    >
      {/* Progressive-blur Golden Hour / Nocturnal Gold Light Washes */}
      <div
        className="animate-golden-drift absolute -top-[18%] -right-[10%] w-[62vw] h-[62vw] max-w-[920px] max-h-[920px] rounded-full blur-[130px] transition-all duration-700"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(230, 184, 0, 0.22) 0%, rgba(180, 138, 0, 0.08) 44%, rgba(8, 7, 5, 0) 75%)'
            : 'radial-gradient(circle, rgba(246, 212, 102, 0.32) 0%, rgba(230, 184, 0, 0.14) 42%, rgba(250, 247, 242, 0) 75%)',
        }}
      />

      <div
        className="animate-golden-ray absolute -top-[20%] right-[12%] w-[36vw] h-[95vh] blur-[110px] transition-all duration-700"
        style={{
          background: isDark
            ? 'linear-gradient(165deg, rgba(230, 184, 0, 0.16) 0%, rgba(190, 145, 0, 0.06) 48%, rgba(8, 7, 5, 0) 85%)'
            : 'linear-gradient(165deg, rgba(255, 232, 158, 0.32) 0%, rgba(230, 184, 0, 0.11) 48%, rgba(250, 247, 242, 0) 85%)',
        }}
      />

      <div
        className="animate-golden-drift absolute top-[45%] -left-[14%] w-[48vw] h-[48vw] max-w-[740px] max-h-[740px] rounded-full blur-[150px] transition-all duration-700"
        style={{
          animationDelay: '-7s',
          background: isDark
            ? 'radial-gradient(circle, rgba(230, 184, 0, 0.14) 0%, rgba(160, 120, 0, 0.04) 52%, rgba(8, 7, 5, 0) 78%)'
            : 'radial-gradient(circle, rgba(245, 215, 118, 0.22) 0%, rgba(230, 184, 0, 0.07) 52%, rgba(250, 247, 242, 0) 78%)',
        }}
      />

      <div
        className="animate-golden-drift absolute -bottom-[16%] right-[18%] w-[52vw] h-[40vw] max-w-[820px] rounded-full blur-[140px] transition-all duration-700"
        style={{
          animationDelay: '-12s',
          background: isDark
            ? 'radial-gradient(circle, rgba(230, 184, 0, 0.16) 0%, rgba(140, 105, 0, 0.05) 48%, rgba(8, 7, 5, 0) 76%)'
            : 'radial-gradient(circle, rgba(252, 228, 152, 0.24) 0%, rgba(230, 184, 0, 0.08) 48%, rgba(250, 247, 242, 0) 76%)',
        }}
      />

      {/* Floating Interactive Golden Hour Pollen / Dust Motes */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
};
