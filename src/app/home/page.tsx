/**
 * Home Page
 *
 * Central navigation hub for the First Aid Help PWA.
 * Features:
 * - Brief platform introduction
 * - Quick-access cards for main sections
 * - Trust indicators
 * - Disclaimer summary
 */

'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  AlertTriangle,
  Zap,
  BookOpen,
  Users,
  Phone,
  ShieldCheck,
  Wifi,
  WifiOff,
  Heart,
  Clock,
  CheckCircle,
} from 'lucide-react';
import { Navbar, Button, OfflineIndicator } from '@/components/ui';
import { useLanguage, useOffline } from '@/hooks';

interface QuickAccessCard {
  href: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  gradient: string;
  priority?: boolean;
}

const quickAccessCards: QuickAccessCard[] = [
  {
    href: '/emergency',
    title: 'Emergency Scenarios',
    description: 'Step-by-step first aid guidance for 8 emergency types',
    icon: <AlertTriangle className="w-8 h-8" />,
    gradient: 'from-red-500 to-orange-500',
    priority: true,
  },
  {
    href: '/emergency',
    title: 'Emergency Mode',
    description: 'Quick access for panic situations',
    icon: <Zap className="w-8 h-8" />,
    gradient: 'from-amber-500 to-red-500',
  },
  {
    href: '/quiz',
    title: 'First Aid Quiz',
    description: 'Test and improve your emergency knowledge',
    icon: <BookOpen className="w-8 h-8" />,
    gradient: 'from-blue-500 to-purple-500',
  },
  {
    href: '/contacts',
    title: 'Emergency Contacts',
    description: 'Quick dial your saved emergency contacts',
    icon: <Users className="w-8 h-8" />,
    gradient: 'from-green-500 to-teal-500',
  },
];

const trustIndicators = [
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: 'Verified Content',
    description: 'Based on standard first-aid guidelines',
  },
  {
    icon: <WifiOff className="w-6 h-6" />,
    title: '100% Offline',
    description: 'Works without internet after installation',
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: 'Quick Access',
    description: 'Get guidance in seconds during emergencies',
  },
];

export default function HomePage() {
  const { t } = useLanguage();
  const isOffline = useOffline();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800">
      {/* Offline Indicator */}
      <AnimatePresence>
        {isOffline && (
          <motion.div
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            exit={{ y: -100 }}
            className="fixed top-16 left-0 right-0 z-40"
          >
            <OfflineIndicator />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="inline-block mb-6"
          >
            <span className="text-6xl">🏥</span>
          </motion.div>

          <h1
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
            First Aid Help
          </h1>

          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-8">
            Life-saving guidance that works offline. Get step-by-step first aid instructions
            for emergencies—even without internet connectivity.
          </p>

          {/* Emergency Call Banner */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="inline-block"
          >
            <a href="tel:112">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-3 px-6 py-3 bg-red-500/20 border-2 border-red-500 rounded-xl"
              >
                <Phone className="w-6 h-6 text-red-400 animate-pulse" />
                <span className="text-white font-bold text-lg">
                  Emergency? Call <span className="text-red-400">112</span> Now
                </span>
              </motion.div>
            </a>
          </motion.div>
        </motion.section>

        {/* Quick Access Cards */}
        <section className="mb-12">
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xl font-bold text-white mb-6 text-center"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
            Quick Access
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickAccessCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <Link href={card.href}>
                  <motion.div
                    whileHover={{ scale: 1.03, y: -4 }}
                    whileTap={{ scale: 0.98 }}
                    className={`relative h-full p-6 rounded-2xl bg-gradient-to-br ${card.gradient} overflow-hidden group`}
                  >
                    {/* Priority badge */}
                    {card.priority && (
                      <div className="absolute top-3 right-3">
                        <span className="px-2 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-bold text-white">
                          START HERE
                        </span>
                      </div>
                    )}

                    {/* Icon */}
                    <div className="mb-4 text-white/90 group-hover:scale-110 transition-transform">
                      {card.icon}
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-white mb-2">
                      {card.title}
                    </h3>
                    <p className="text-white/80 text-sm">
                      {card.description}
                    </p>

                    {/* Hover arrow */}
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      className="absolute bottom-4 right-4 text-white/80"
                    >
                      →
                    </motion.div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Trust Indicators */}
        <section className="mb-12">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xl font-bold text-white mb-6 text-center"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
            Why Trust This App?
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {trustIndicators.map((indicator, index) => (
              <motion.div
                key={indicator.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                className="p-6 bg-white/5 border border-white/10 rounded-xl text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 text-white mb-4">
                  {indicator.icon}
                </div>
                <h3 className="text-white font-bold mb-2">{indicator.title}</h3>
                <p className="text-white/60 text-sm">{indicator.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Emergency Types Preview */}
        <section className="mb-12">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="p-6 bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl"
          >
            <h2
              className="text-xl font-bold text-white mb-4"
              style={{ fontFamily: 'var(--font-orbitron)' }}
            >
              Emergency Scenarios Covered
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              {[
                { icon: '🐍', name: 'Snake Bite', severity: 'critical' },
                { icon: '🔥', name: 'Burns', severity: 'high' },
                { icon: '☀️', name: 'Heatstroke', severity: 'critical' },
                { icon: '🦴', name: 'Fractures', severity: 'high' },
                { icon: '🩸', name: 'Bleeding', severity: 'critical' },
                { icon: '😵', name: 'Fainting', severity: 'medium' },
                { icon: '😰', name: 'Fatigue', severity: 'low' },
                { icon: '💧', name: 'Dehydration', severity: 'medium' },
              ].map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 * index }}
                  className="flex items-center gap-2 p-3 bg-white/5 rounded-lg"
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-white/80 text-sm font-medium">{item.name}</span>
                </motion.div>
              ))}
            </div>

            <Link href="/emergency">
              <Button variant="primary" fullWidth>
                View All Emergencies
              </Button>
            </Link>
          </motion.div>
        </section>

        {/* Disclaimer */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center p-6 bg-amber-500/10 border border-amber-500/30 rounded-xl"
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            <span className="text-amber-400 font-bold">Important Disclaimer</span>
          </div>
          <p className="text-amber-200/80 text-sm max-w-2xl mx-auto">
            This app provides first-aid guidance only and does not replace professional medical care.
            Always call emergency services (112) in serious situations. The guidance provided is for
            educational purposes and should be used alongside, not instead of, professional help.
          </p>
        </motion.section>
      </main>

      {/* Footer */}
      <footer className="mt-12 py-6 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-white/40 text-sm">
            First Aid Help • Works 100% Offline • Made for Emergencies
          </p>
        </div>
      </footer>
    </div>
  );
}
