/**
 * Why Offline Section Component
 * 
 * Explains the importance of offline-first first-aid access.
 * Features animated icons and entrance animations.
 */

'use client';

import { motion } from 'framer-motion';
import { WifiOff, Zap, Clock, ShieldCheck } from 'lucide-react';
import { Translations } from '@/types';

interface WhyOfflineSectionProps {
  t: Translations;
}

const reasons = [
  {
    icon: WifiOff,
    title: 'No Internet Required',
    description: 'Works in remote areas, during disasters, or when networks fail.',
  },
  {
    icon: Zap,
    title: 'Instant Access',
    description: 'No loading time. Critical information available immediately.',
  },
  {
    icon: Clock,
    title: 'Every Second Counts',
    description: 'Emergencies don\'t wait for internet connections.',
  },
  {
    icon: ShieldCheck,
    title: 'Always Reliable',
    description: 'Your safety shouldn\'t depend on network availability.',
  },
];

export function WhyOfflineSection({ t }: WhyOfflineSectionProps) {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
            {t.landing.whyOffline}
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            {t.landing.whyOfflineDesc}
          </p>
        </motion.div>
        
        {/* Reasons grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              {/* Icon */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + 0.2, type: 'spring', stiffness: 200 }}
                className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-4"
              >
                <reason.icon className="w-7 h-7 text-white" />
              </motion.div>
              
              {/* Content */}
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                {reason.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
        
        {/* Visual emphasis */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl text-white">
            <WifiOff className="w-6 h-6" />
            <span className="font-semibold text-lg">
              100% Offline After Installation
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
