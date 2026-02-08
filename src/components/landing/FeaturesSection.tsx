/**
 * Features Section Component
 * 
 * Displays core features with animated cards.
 * Shows key functionalities of the app.
 */

'use client';

import { motion } from 'framer-motion';
import {
  WifiOff,
  Smartphone,
  Volume2,
  Languages,
  ListChecks,
  Timer,
  Users,
  MapPin,
  BookOpen,
} from 'lucide-react';
import { Translations } from '@/types';

interface FeaturesSectionProps {
  t: Translations;
}

const getFeatures = (t: Translations) => [
  {
    icon: WifiOff,
    title: t.landing.featureOffline,
    description: t.landing.featureOfflineDesc,
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: Volume2,
    title: t.landing.featureAudio,
    description: t.landing.featureAudioDesc,
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: Languages,
    title: t.landing.featureMultiLang,
    description: t.landing.featureMultiLangDesc,
    color: 'from-green-500 to-green-600',
  },
  {
    icon: ListChecks,
    title: t.landing.featureSteps,
    description: t.landing.featureStepsDesc,
    color: 'from-amber-500 to-amber-600',
  },
  {
    icon: Timer,
    title: t.landing.featureTimers,
    description: t.landing.featureTimersDesc,
    color: 'from-red-500 to-red-600',
  },
  {
    icon: Users,
    title: t.landing.featureContacts,
    description: t.landing.featureContactsDesc,
    color: 'from-cyan-500 to-cyan-600',
  },
  {
    icon: MapPin,
    title: t.landing.featureLocation,
    description: t.landing.featureLocationDesc,
    color: 'from-pink-500 to-pink-600',
  },
  {
    icon: BookOpen,
    title: t.landing.featureDoDont,
    description: t.landing.featureDoDontDesc,
    color: 'from-indigo-500 to-indigo-600',
  },
];

export function FeaturesSection({ t }: FeaturesSectionProps) {
  const features = getFeatures(t);
  
  return (
    <section id="features" className="py-24 bg-gradient-to-b from-white via-slate-50 to-white dark:from-slate-800 dark:via-slate-900 dark:to-slate-800 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
          backgroundSize: '48px 48px',
        }} />
      </div>
      
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
        {/* Section header with enhanced animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, type: 'spring' }}
            className="inline-block px-4 py-2 mb-4 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-600 dark:text-blue-400 text-sm font-semibold"
          >
            ✨ Powerful Features
          </motion.div>
          <h2
            className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
            {t.landing.features}
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Everything you need to handle emergencies effectively, designed for speed and clarity
          </p>
        </motion.div>
        
        {/* Features grid with max-width */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                delay: index * 0.08,
                duration: 0.5,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
              whileHover={{ y: -12, scale: 1.02 }}
              className="group bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm rounded-2xl p-6 hover:shadow-2xl transition-all duration-500 border border-slate-200/50 dark:border-slate-700/50 hover:border-blue-500/50 dark:hover:border-blue-400/50 relative overflow-hidden"
            >
              {/* Hover gradient overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
              />
              
              {/* Icon with enhanced gradient and glow */}
              <motion.div
                whileHover={{ scale: 1.15, rotate: 8 }}
                transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                className="relative"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 shadow-lg group-hover:shadow-2xl transition-shadow duration-300 relative`}>
                  {/* Glow effect */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.color} blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500`} />
                  <feature.icon className="w-8 h-8 text-white relative z-10 drop-shadow-md" />
                </div>
              </motion.div>
              
              {/* Content with enhanced typography and better contrast */}
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 transition-colors duration-300 relative z-10">
                {feature.title}
              </h3>
              <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed transition-colors duration-300 relative z-10">
                {feature.description}
              </p>
              
              {/* Animated corner accent */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="absolute top-3 right-3 w-2 h-2 rounded-full bg-blue-500"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
