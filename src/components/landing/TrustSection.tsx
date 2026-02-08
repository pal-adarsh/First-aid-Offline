/**
 * Trust Section Component
 * 
 * Medical disclaimer and trust-building section.
 * Clean, reassuring design.
 */

'use client';

import { motion } from 'framer-motion';
import { Shield, Heart, AlertCircle } from 'lucide-react';
import { Translations } from '@/types';

interface TrustSectionProps {
  t: Translations;
}

export function TrustSection({ t }: TrustSectionProps) {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-4xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2
            className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
            {t.landing.trustSection}
          </h2>
        </motion.div>
        
        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="grid md:grid-cols-3 gap-6 mb-12"
        >
          {[
            {
              icon: Shield,
              title: 'Privacy First',
              description: 'All data stored locally. No servers, no tracking.',
            },
            {
              icon: Heart,
              title: 'Trusted Guidelines',
              description: 'Based on established first-aid protocols.',
            },
            {
              icon: AlertCircle,
              title: 'Not a Replacement',
              description: 'Always call emergency services for serious situations.',
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + 0.3 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900 text-blue-600 mb-4">
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-2">
                {item.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
        
        {/* Disclaimer box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200 dark:border-slate-700"
        >
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-900 flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">
                Medical Disclaimer
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {t.landing.disclaimer}
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-sm">
                <span className="inline-flex items-center gap-1 text-red-600 font-semibold">
                  <span>🆘</span>
                  Emergency: 112
                </span>
                <span className="inline-flex items-center gap-1 text-blue-600 font-semibold">
                  <span>🚑</span>
                  Ambulance: 102
                </span>
                <span className="inline-flex items-center gap-1 text-green-600 font-semibold">
                  <span>🚔</span>
                  Police: 100
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
