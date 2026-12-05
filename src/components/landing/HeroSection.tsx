'use client';

import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { AlertCircle, ChevronDown, ShieldCheck } from 'lucide-react';
import { Translations } from '@/types';
import { Button } from '@/components/ui';

interface HeroSectionProps {
  t: Translations;
}

export function HeroSection({ t }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const fxOff = new URLSearchParams(window.location.search).get('fx') === 'off';
    const reduced = Boolean(prefersReducedMotion) || fxOff;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let width = 0;
    let height = 0;
    let rafId: number | null = null;
    let isVisible = true;
    let elapsed = 0;
    let lastTime = performance.now();

    const resize = () => {
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.45;
      const maxR = Math.max(width, height) * 0.48;

      // Subtle static reference rings
      ctx.lineWidth = 1;
      for (let i = 1; i <= 3; i++) {
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
        ctx.beginPath();
        ctx.arc(cx, cy, (maxR / 3) * i, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (!reduced) {
        // Two calm expanding emergency pulse rings (delta-time driven)
        for (let p = 0; p < 2; p++) {
          const phase = ((timeSec * 0.16) + p * 0.5) % 1;
          const alpha = (1 - phase) * 0.18;
          ctx.strokeStyle = `rgba(239, 68, 68, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(cx, cy, phase * maxR, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      elapsed = (elapsed + dt) % 600;
      drawFrame(elapsed);

      if (isVisible && !document.hidden && !reduced) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const start = () => {
      if (reduced) {
        drawFrame(0);
        return;
      }
      if (rafId === null && isVisible && !document.hidden) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const stop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reduced) drawFrame(0);
    });
    resizeObserver.observe(section);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) start();
        else stop();
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(section);

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener('visibilitychange', onVisibility);

    // Cursor-following spotlight on fine-pointer desktop devices only
    let pointerRaf: number | null = null;
    const onPointerMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      const mx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
      const my = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
      if (pointerRaf === null) {
        pointerRaf = requestAnimationFrame(() => {
          section.style.setProperty('--mx', `${mx.toFixed(1)}%`);
          section.style.setProperty('--my', `${my.toFixed(1)}%`);
          pointerRaf = null;
        });
      }
    };

    if (finePointer && !reduced) {
      section.addEventListener('pointermove', onPointerMove);
    }

    resize();
    start();

    return () => {
      stop();
      if (pointerRaf !== null) cancelAnimationFrame(pointerRaf);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      section.removeEventListener('pointermove', onPointerMove);
    };
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden bg-[#060D17] px-4 sm:px-6 pt-[max(5.5rem,calc(env(safe-area-inset-top)+4rem))] pb-[max(2.5rem,env(safe-area-inset-bottom))]"
      style={{ '--mx': '50%', '--my': '45%' } as React.CSSProperties}
    >
      {/* Calm clinical-teal & slate radial base + Canvas 2D pulse + pointer spotlight */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(13,148,136,0.24),_rgba(6,13,23,0.98)_70%)] pointer-events-none"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(400px circle at var(--mx) var(--my), rgba(20, 184, 166, 0.14), transparent 70%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-6 rounded-full bg-teal-500/10 border border-teal-400/25 text-teal-200 text-sm font-medium">
          <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0" aria-hidden="true" />
          <span>Offline-first medical guidance</span>
        </div>

        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-5 leading-tight text-balance"
          style={{ fontFamily: 'var(--font-orbitron)' }}
        >
          {t.landing.heroTitle}
        </motion.h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.45 }}
          className="text-base sm:text-xl text-slate-300 mb-8 max-w-[65ch] mx-auto leading-relaxed"
          style={{ fontFamily: 'var(--font-rajdhani)' }}
        >
          {t.landing.heroSubtitle}
        </motion.p>

        {/* Touch-friendly CTAs (>=48px height, manipulation) */}
        <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
          <Link href="/home" className="w-full sm:w-auto">
            <Button
              variant="emergency"
              size="xl"
              className="w-full sm:min-w-56 min-h-12 shadow-[0_0_28px_rgba(220,38,38,0.45)] touch-manipulation"
            >
              <AlertCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{t.landing.startEmergency}</span>
            </Button>
          </Link>

          <a
            href="#features"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 min-h-12 rounded-xl text-white font-semibold text-base sm:text-lg border border-white/25 bg-white/5 hover:bg-white/10 transition-colors touch-manipulation"
          >
            <span>{t.landing.exploreFeatures}</span>
            <ChevronDown className="w-5 h-5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
