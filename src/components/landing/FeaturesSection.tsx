'use client';

import { motion, useReducedMotion } from 'framer-motion';
import {
  WifiOff,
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
    accent: 'bg-teal-500/10 text-teal-600 dark:text-teal-400',
  },
  {
    icon: Volume2,
    title: t.landing.featureAudio,
    description: t.landing.featureAudioDesc,
    accent: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
  },
  {
    icon: Languages,
    title: t.landing.featureMultiLang,
    description: t.landing.featureMultiLangDesc,
    accent: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  },
  {
    icon: ListChecks,
    title: t.landing.featureSteps,
    description: t.landing.featureStepsDesc,
    accent: 'bg-teal-500/10 text-teal-600 dark:text-teal-400',
  },
  {
    icon: Timer,
    title: t.landing.featureTimers,
    description: t.landing.featureTimersDesc,
    accent: 'bg-red-500/10 text-red-600 dark:text-red-400',
  },
  {
    icon: Users,
    title: t.landing.featureContacts,
    description: t.landing.featureContactsDesc,
    accent: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
  },
  {
    icon: MapPin,
    title: t.landing.featureLocation,
    description: t.landing.featureLocationDesc,
    accent: 'bg-red-500/10 text-red-600 dark:text-red-400',
  },
  {
    icon: BookOpen,
    title: t.landing.featureDoDont,
    description: t.landing.featureDoDontDesc,
    accent: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  },
];

export function FeaturesSection({ t }: FeaturesSectionProps) {
  const features = getFeatures(t);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="features"
      className="py-16 sm:py-24 bg-white dark:bg-slate-950 border-t border-slate-200/70 dark:border-slate-800/80"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="inline-block px-3.5 py-1.5 mb-4 bg-teal-500/10 border border-teal-500/20 rounded-full text-teal-700 dark:text-teal-300 text-sm font-semibold">
            {t.landing.powerfulFeaturesBadge}
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4 text-balance"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
            {t.landing.features}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-[65ch] mx-auto leading-relaxed">
            {t.landing.featuresSubtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: prefersReducedMotion ? 0 : index * 0.05, duration: 0.4 }}
              className="group bg-slate-50 dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 hover:border-teal-500/40 hover:-translate-y-1 hover:shadow-md transition-all duration-200"
            >
              <div className={`w-12 h-12 rounded-xl ${feature.accent} flex items-center justify-center mb-4`}>
                <feature.icon className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
