'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { WifiOff, Zap, Clock, ShieldCheck } from 'lucide-react';
import { Translations } from '@/types';

interface WhyOfflineSectionProps {
  t: Translations;
}

const getReasons = (t: Translations) => [
  {
    icon: WifiOff,
    title: t.landing.reasonNoInternet,
    description: t.landing.reasonNoInternetDesc,
  },
  {
    icon: Zap,
    title: t.landing.reasonInstant,
    description: t.landing.reasonInstantDesc,
  },
  {
    icon: Clock,
    title: t.landing.reasonEverySecond,
    description: t.landing.reasonEverySecondDesc,
  },
  {
    icon: ShieldCheck,
    title: t.landing.reasonReliable,
    description: t.landing.reasonReliableDesc,
  },
];

export function WhyOfflineSection({ t }: WhyOfflineSectionProps) {
  const reasons = getReasons(t);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-16 sm:py-24 bg-slate-50 dark:bg-slate-900 relative">
      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-4 bg-teal-500/10 border border-teal-500/20 rounded-full text-teal-700 dark:text-teal-300 text-sm font-semibold">
            <WifiOff className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.landing.offlineArchBadge}</span>
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4 text-balance"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
            {t.landing.whyOffline}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-[65ch] mx-auto leading-relaxed">
            {t.landing.whyOfflineDesc}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: prefersReducedMotion ? 0 : index * 0.06, duration: 0.4 }}
              className="group bg-white dark:bg-slate-800/80 rounded-2xl p-6 sm:p-7 border border-slate-200 dark:border-slate-700/70 shadow-sm hover:shadow-md hover:border-teal-500/40 hover:-translate-y-1 transition-all duration-200"
            >
              <div className="w-12 h-12 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-5 group-hover:bg-teal-600 group-hover:text-white transition-colors duration-200">
                <reason.icon className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                {reason.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
