'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import {
  AlertTriangle,
  Zap,
  BookOpen,
  Brain,
  Users,
  Phone,
  ShieldCheck,
  Wifi,
  WifiOff,
  Heart,
  Clock,
  MapPin,
  ArrowRight,
  Activity,
  Download,
  Star,
  ShoppingBag,
} from 'lucide-react';
import { Button } from '@/components/ui';
import { useLanguage, useOffline } from '@/hooks';

interface QuickAccessCard {
  href: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  accent: string;
  priority?: boolean;
  badge?: string;
}

const EMERGENCY_PREVIEWS = [
  { id: 'snake-bite', icon: '🐍', name: 'Snake Bite' },
  { id: 'burns', icon: '🔥', name: 'Burns' },
  { id: 'heatstroke', icon: '☀️', name: 'Heatstroke' },
  { id: 'fractures', icon: '🦴', name: 'Fractures' },
  { id: 'heart-attack', icon: '🫀', name: 'Heart Attack' },
  { id: 'choking', icon: '😮‍💨', name: 'Choking' },
  { id: 'electric-shock', icon: '⚡', name: 'Electric Shock' },
  { id: 'drowning', icon: '🌊', name: 'Drowning' },
];

export default function HomePage() {
  const { t } = useLanguage();
  const { isOnline } = useOffline();
  const prefersReducedMotion = useReducedMotion();

  const quickAccessCards: QuickAccessCard[] = [
    {
      href: '/emergency',
      title: t.home.emergency,
      description: t.home.emergencyDesc,
      icon: <AlertTriangle className="w-6 h-6" aria-hidden="true" />,
      accent: 'border-red-500/40 bg-red-950/35 hover:border-red-400',
      priority: true,
      badge: 'CRITICAL',
    },
    {
      href: '/learn',
      title: t.home.learn,
      description: t.home.learnDesc,
      icon: <BookOpen className="w-6 h-6" aria-hidden="true" />,
      accent: 'border-teal-500/30 bg-slate-900 hover:border-teal-400/60',
      badge: 'STUDY',
    },
    {
      href: '/quiz',
      title: t.home.quiz,
      description: t.home.quizDesc,
      icon: <Brain className="w-6 h-6" aria-hidden="true" />,
      accent: 'border-slate-800 bg-slate-900 hover:border-teal-400/60',
      badge: 'QUIZ',
    },
    {
      href: '/kit',
      title: t.home.kit,
      description: t.home.kitDesc,
      icon: <ShoppingBag className="w-6 h-6" aria-hidden="true" />,
      accent: 'border-slate-800 bg-slate-900 hover:border-teal-400/60',
      badge: 'KIT',
    },
    {
      href: '/contacts',
      title: t.home.contacts,
      description: t.home.contactsDesc,
      icon: <Users className="w-6 h-6" aria-hidden="true" />,
      accent: 'border-slate-800 bg-slate-900 hover:border-teal-400/60',
    },
    {
      href: '/share-location',
      title: t.home.shareLocation,
      description: t.home.shareLocationDesc,
      icon: <MapPin className="w-6 h-6" aria-hidden="true" />,
      accent: 'border-red-500/30 bg-slate-900 hover:border-red-400/60',
      badge: 'SOS',
    },
  ];

  const trustIndicators = [
    {
      icon: <ShieldCheck className="w-6 h-6" aria-hidden="true" />,
      title: t.home.trust.verifiedContent,
      description: t.home.trust.verifiedContentDesc,
    },
    {
      icon: <WifiOff className="w-6 h-6" aria-hidden="true" />,
      title: t.home.trust.fullyOffline,
      description: t.home.trust.fullyOfflineDesc,
    },
    {
      icon: <Clock className="w-6 h-6" aria-hidden="true" />,
      title: t.home.trust.quickAccess,
      description: t.home.trust.quickAccessDesc,
    },
    {
      icon: <Heart className="w-6 h-6" aria-hidden="true" />,
      title: t.home.trust.lifeSaving,
      description: t.home.trust.lifeSavingDesc,
    },
  ];

  const stats = [
    { label: t.home.stats.emergencyTypes, value: '14+', icon: <Activity className="w-4 h-4" aria-hidden="true" /> },
    { label: t.home.stats.minutesToLearn, value: '<5', icon: <Clock className="w-4 h-4" aria-hidden="true" /> },
    { label: t.home.stats.offlineAccess, value: '100%', icon: <Download className="w-4 h-4" aria-hidden="true" /> },
    { label: t.common.appName, value: '4.9★', icon: <Star className="w-4 h-4" aria-hidden="true" /> },
  ];

  return (
    <div className="min-h-[100dvh] bg-[#060D17] text-slate-100 relative">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_at_top,_rgba(13,148,136,0.18),_transparent_70%)] pointer-events-none"
      />

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Hero */}
        <motion.section
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-5 rounded-full bg-slate-900 border border-slate-700 text-xs sm:text-sm font-medium">
            {isOnline ? (
              <>
                <Wifi className="w-4 h-4 text-teal-400" aria-hidden="true" />
                <span className="text-teal-200">Online • Offline cache ready</span>
              </>
            ) : (
              <>
                <WifiOff className="w-4 h-4 text-amber-400" aria-hidden="true" />
                <span className="text-amber-200">{t.home.worksOffline}</span>
              </>
            )}
          </div>

          <h1
            className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 tracking-tight text-balance"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
            {t.home.heroTitle}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-[65ch] mx-auto mb-8 leading-relaxed">
            {t.home.heroSubtitle}
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto mb-8">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4"
              >
                <div className="flex items-center justify-center gap-2 mb-1.5 text-teal-400">
                  {stat.icon}
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-white" style={{ fontFamily: 'var(--font-orbitron)' }}>
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-slate-400 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Direct 112 Call */}
          <a
            href="tel:112"
            className="inline-flex items-center justify-center gap-3 px-7 min-h-13 py-3 bg-red-600/20 hover:bg-red-600/30 border border-red-500/60 rounded-2xl transition-colors touch-manipulation"
          >
            <Phone className="w-5 h-5 text-red-400 shrink-0" aria-hidden="true" />
            <span className="text-white font-bold text-base sm:text-lg">
              {t.home.callEmergency} <span className="text-red-400 text-xl">112</span>
            </span>
          </a>
        </motion.section>

        {/* Quick Access Grid */}
        <section className="mb-14">
          <h2
            className="text-2xl sm:text-3xl font-bold text-white text-center mb-8"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
            {t.home.quickAccess}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {quickAccessCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: prefersReducedMotion ? 0 : index * 0.04, duration: 0.35 }}
              >
                <Link
                  href={card.href}
                  className={`group flex flex-col justify-between h-full rounded-2xl p-6 border ${card.accent} hover:-translate-y-1 transition-all duration-200 touch-manipulation`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                          card.priority ? 'bg-red-600 text-white' : 'bg-teal-500/10 text-teal-400'
                        }`}
                      >
                        {card.icon}
                      </div>
                      {card.badge && (
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                            card.priority || card.badge === 'SOS'
                              ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                              : 'bg-teal-500/15 text-teal-300 border border-teal-500/25'
                          }`}
                        >
                          {card.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-orbitron)' }}>
                      {card.title}
                    </h3>
                    <p className="text-slate-300 text-sm leading-relaxed mb-4">
                      {card.description}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-300 group-hover:text-white transition-colors">
                    <span>{t.common.help}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Direct Emergency Scenarios (clickable links to /emergency/[id]) */}
        <section className="mb-14">
          <div className="p-6 sm:p-8 bg-slate-900/90 border border-slate-800 rounded-2xl">
            <h2
              className="text-2xl sm:text-3xl font-bold text-white mb-6 text-center"
              style={{ fontFamily: 'var(--font-orbitron)' }}
            >
              {t.emergency.selectEmergency}
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6">
              {EMERGENCY_PREVIEWS.map((item) => (
                <Link
                  key={item.id}
                  href={`/emergency/${item.id}`}
                  className="flex flex-col items-center justify-center gap-2.5 p-4 min-h-24 bg-slate-950/70 hover:bg-slate-800 border border-slate-800 hover:border-red-500/40 rounded-xl transition-colors touch-manipulation"
                >
                  <span className="text-3xl" aria-hidden="true">{item.icon}</span>
                  <span className="text-white text-sm font-semibold text-center">{item.name}</span>
                </Link>
              ))}
            </div>

            <Link href="/emergency" className="block">
              <Button variant="emergency" fullWidth size="lg" className="min-h-12">
                <Zap className="w-5 h-5" aria-hidden="true" />
                <span>{t.home.emergency}</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </section>

        {/* Trust Indicators */}
        <section className="mb-14">
          <h2
            className="text-2xl sm:text-3xl font-bold text-white text-center mb-8"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
            {t.landing.trustSection}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {trustIndicators.map((indicator) => (
              <div
                key={indicator.title}
                className="p-6 bg-slate-900/80 border border-slate-800 rounded-2xl text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-teal-500/10 text-teal-400 mb-4">
                  {indicator.icon}
                </div>
                <h3 className="text-white font-bold mb-2 text-base" style={{ fontFamily: 'var(--font-orbitron)' }}>
                  {indicator.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">{indicator.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Disclaimer */}
        <section className="mb-10">
          <div className="p-6 sm:p-8 bg-amber-950/20 border border-amber-500/30 rounded-2xl text-center">
            <div className="inline-flex items-center gap-2 text-amber-400 font-bold text-lg mb-2" style={{ fontFamily: 'var(--font-orbitron)' }}>
              <AlertTriangle className="w-5 h-5" aria-hidden="true" />
              <span>{t.home.trustedInfo}</span>
            </div>
            <p className="text-amber-100/85 text-sm sm:text-base max-w-[68ch] mx-auto leading-relaxed">
              {t.home.disclaimer}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
