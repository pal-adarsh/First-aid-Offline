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
  
  return (
    <section className="py-24 bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 relative">
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-slate-300 dark:via-slate-700 to-transparent" />
      
      <div className="relative w-full max-w-7xl mx-auto px-6">
        {/* Section header with badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-600 dark:text-blue-400 text-sm font-semibold"
          >
            <WifiOff className="w-4 h-4" />
            {t.landing.offlineArchBadge}
          </motion.div>
          <h2
            className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
            {t.landing.whyOffline}
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
            {t.landing.whyOfflineDesc}
          </p>
        </motion.div>
        
        {/* Reasons grid with max-width */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-16">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ 
                delay: index * 0.1, 
                duration: 0.6,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
              whileHover={{ y: -12, scale: 1.03 }}
              className="group bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-slate-200/50 dark:border-slate-700/50 hover:border-blue-500/50 relative overflow-hidden"
            >
              {/* Gradient overlay on hover */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileHover={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full blur-2xl"
              />
              
              {/* Icon with enhanced animation */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  delay: index * 0.1 + 0.3, 
                  type: 'spring', 
                  stiffness: 200,
                  damping: 12,
                }}
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-6 shadow-lg group-hover:shadow-2xl transition-all duration-300 relative">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-400 to-blue-700 blur-lg opacity-0 group-hover:opacity-70 transition-opacity duration-500" />
                  <reason.icon className="w-8 h-8 text-white relative z-10 drop-shadow-md" />
                </div>
              </motion.div>
              
              {/* Content with enhanced styling */}
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                {reason.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed group-hover:text-slate-700 dark:group-hover:text-slate-300 transition-colors duration-300">
                {reason.description}
              </p>
              
              {/* Decorative corner */}
              <div className="absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-tl from-blue-500/5 to-transparent rounded-tl-3xl" />
            </motion.div>
          ))}
        </div>
        
        {/* Enhanced visual emphasis badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.7, type: 'spring' }}
          className="text-center"
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -4 }}
            className="inline-flex items-center gap-3 px-8 py-5 bg-gradient-to-r from-blue-500 via-blue-600 to-blue-500 rounded-2xl text-white shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 group relative overflow-hidden"
          >
            {/* Shimmer effect */}
            <motion.div
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
            />
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            >
              <WifiOff className="w-7 h-7 drop-shadow-md" />
            </motion.div>
            <span className="font-bold text-xl relative z-10">
              {t.landing.offlineAlwaysBadge}
            </span>
            <motion.div
              className="w-3 h-3 rounded-full bg-green-400"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
