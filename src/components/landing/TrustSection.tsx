'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Shield, Heart, AlertCircle } from 'lucide-react';
import { Translations } from '@/types';

interface TrustSectionProps {
  t: Translations;
}

export function TrustSection({ t }: TrustSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const items = [
    {
      icon: Shield,
      title: t.landing.trustPrivacy,
      description: t.landing.trustPrivacyDesc,
    },
    {
      icon: Heart,
      title: t.landing.trustGuidelines,
      description: t.landing.trustGuidelinesDesc,
    },
    {
      icon: AlertCircle,
      title: t.landing.trustNotReplacement,
      description: t.landing.trustNotReplacementDesc,
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-slate-50 dark:bg-slate-900">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-12"
        >
          <h2
            className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3 text-balance"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
            {t.landing.trustSection}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {items.map((item, index) => (
            <motion.div
              key={item.title}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: prefersReducedMotion ? 0 : index * 0.08, duration: 0.4 }}
              className="bg-white dark:bg-slate-800/80 rounded-2xl p-6 border border-slate-200 dark:border-slate-700/70 text-center"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 mb-4">
                <item.icon className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="bg-white dark:bg-slate-800/90 rounded-2xl p-6 sm:p-8 border border-amber-500/30 shadow-sm">
          <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-5">
            <div className="shrink-0 w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <AlertCircle className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-1.5">
                {t.landing.medicalDisclaimerTitle}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-[70ch]">
                {t.landing.disclaimer}
              </p>
              <div className="mt-4 flex flex-wrap gap-3 text-sm">
                <a href="tel:112" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 text-red-600 dark:text-red-400 font-semibold">
                  Emergency: 112
                </a>
                <a href="tel:102" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-500/10 text-teal-700 dark:text-teal-300 font-semibold">
                  Ambulance: 102
                </a>
                <a href="tel:100" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-500/10 text-slate-700 dark:text-slate-300 font-semibold">
                  Police: 100
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
