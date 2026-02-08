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
    <section className="py-24 bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 relative">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-slate-300 dark:via-slate-700 to-transparent" />
      
      <div className="relative w-full max-w-7xl mx-auto px-6">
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
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ 
                delay: index * 0.15 + 0.3,
                duration: 0.5,
                type: 'spring',
              }}
              whileHover={{ y: -8, scale: 1.05 }}
              className="text-center group"
            >
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-800 text-blue-600 dark:text-blue-400 mb-5 shadow-lg group-hover:shadow-2xl transition-shadow duration-300"
              >
                <item.icon className="w-8 h-8" />
              </motion.div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                {item.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed group-hover:text-slate-700 dark:group-hover:text-slate-300 transition-colors duration-300">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
        
        {/* Enhanced disclaimer box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.7, type: 'spring' }}
          className="bg-gradient-to-br from-white to-amber-50/30 dark:from-slate-800 dark:to-amber-900/10 rounded-3xl p-10 shadow-2xl border border-amber-200/50 dark:border-amber-800/50 backdrop-blur-sm relative overflow-hidden"
        >
          {/* Decorative corner gradient */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-amber-500/10 to-transparent rounded-full blur-3xl" />
          
          <div className="relative flex items-start gap-6">
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-100 to-amber-200 dark:from-amber-900 dark:to-amber-800 flex items-center justify-center shadow-lg"
            >
              <AlertCircle className="w-8 h-8 text-amber-600 dark:text-amber-400" />
            </motion.div>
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
