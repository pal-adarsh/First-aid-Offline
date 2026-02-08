/**
 * Features Section Component
 * 
 * Displays core features with animated cards.
 * Shows key functionalities of the app.
 */

'use client';

import { motion } from 'framer-motion';
import {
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

const features = [
  {
    icon: Smartphone,
    title: 'Works Offline',
    description: 'Install once, use anywhere. No internet needed after initial setup.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: Volume2,
    title: 'Audio Instructions',
    description: 'Listen to step-by-step guidance when you can\'t read.',
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: Languages,
    title: 'Multi-Language',
    description: 'Available in English, Hindi, and Marathi.',
    color: 'from-green-500 to-green-600',
  },
  {
    icon: ListChecks,
    title: 'Step-by-Step Guide',
    description: 'Clear, simple instructions for each emergency type.',
    color: 'from-amber-500 to-amber-600',
  },
  {
    icon: Timer,
    title: 'Timed Reminders',
    description: 'Automatic alerts for breathing checks and hydration.',
    color: 'from-red-500 to-red-600',
  },
  {
    icon: Users,
    title: 'Emergency Contacts',
    description: 'Quick access to your saved emergency contacts.',
    color: 'from-cyan-500 to-cyan-600',
  },
  {
    icon: MapPin,
    title: 'Location Sharing',
    description: 'Share your live location via WhatsApp in emergencies.',
    color: 'from-pink-500 to-pink-600',
  },
  {
    icon: BookOpen,
    title: 'Do\'s & Don\'ts',
    description: 'Know what to do and what to avoid in each situation.',
    color: 'from-indigo-500 to-indigo-600',
  },
];

export function FeaturesSection({ t }: FeaturesSectionProps) {
  return (
    <section id="features" className="py-20 bg-white dark:bg-slate-800">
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
            {t.landing.features}
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Everything you need to handle emergencies effectively
          </p>
        </motion.div>
        
        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                delay: index * 0.1,
                duration: 0.5,
                ease: 'easeOut',
              }}
              whileHover={{ y: -8 }}
              className="group bg-slate-50 dark:bg-slate-900 rounded-2xl p-6 hover:shadow-xl transition-all duration-300"
            >
              {/* Icon with gradient background */}
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg group-hover:shadow-xl`}
              >
                <feature.icon className="w-7 h-7 text-white" />
              </motion.div>
              
              {/* Content */}
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
