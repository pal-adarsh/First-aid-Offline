'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import { Translations } from '@/types';

interface EmergencyCTASectionProps {
  t: Translations;
}

export function EmergencyCTASection({ t }: EmergencyCTASectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-20 sm:py-24 bg-[#0B1220] relative overflow-hidden border-y border-red-500/20">
      {/* Focused crimson radial highlight */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(220,38,38,0.26),_transparent_68%)] pointer-events-none"
      />

      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <div className="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-2xl bg-red-600/20 border border-red-500/40 text-red-400">
            <AlertTriangle className="w-8 h-8" aria-hidden="true" />
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 text-balance"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
            {t.landing.ctaTitle}
          </h2>

          <p className="text-base sm:text-lg text-slate-300 mb-8 max-w-[60ch] mx-auto leading-relaxed">
            {t.landing.ctaSubtitle}
          </p>

          <Link href="/emergency" className="inline-block w-full sm:w-auto">
            <button
              type="button"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 min-h-13 py-3.5 bg-red-600 hover:bg-red-700 text-white font-bold text-lg rounded-xl shadow-[0_0_30px_rgba(220,38,38,0.45)] transition-all duration-200 cursor-pointer touch-manipulation"
            >
              <span>{t.landing.ctaButton}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </button>
          </Link>

          <p className="mt-6 text-slate-400 text-sm">
            {t.landing.ctaNote}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
