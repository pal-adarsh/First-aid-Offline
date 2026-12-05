'use client';

import { useState, useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Phone, AlertTriangle, Activity, Zap, Search, ShieldAlert, X } from 'lucide-react';
import { EmergencyCategoryGrid } from '@/components/ui';
import { useLanguage, useOffline } from '@/hooks';
import { getEmergencyData } from '@/data/emergencies';
import { EmergencyData } from '@/types';

export default function EmergencyPage() {
  const { language, t } = useLanguage();
  const emergencyData = getEmergencyData(language);
  const { isOnline } = useOffline();
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEmergencies = useMemo(() => {
    const data = Object.values(emergencyData);
    const q = searchQuery.trim().toLowerCase();
    if (!q) return data;
    return data.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        (e.description && e.description.toLowerCase().includes(q))
    );
  }, [searchQuery, emergencyData]);

  const handleEmergencySelect = (id: string) => {
    router.push(`/emergency/${id}`);
  };

  return (
    <div className="min-h-[100dvh] bg-[#060D17] text-slate-100 relative pb-20">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,_rgba(220,38,38,0.20),_transparent_70%)] pointer-events-none"
      />

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {/* Header & Search */}
        <header className="mb-10">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-6 bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-red-500/25 shadow-lg"
          >
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-red-500/15 text-red-400 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-red-500/30 font-orbitron">
                <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.emergency.emergencyResponse}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold text-white mb-3 tracking-tight font-orbitron leading-tight text-balance">
                {t.emergency.quickAction}{' '}
                <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                  {t.emergency.quickActionNeeded}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-[60ch] mx-auto lg:mx-0 font-rajdhani leading-relaxed">
                {t.emergency.quickActionSubtitle}
              </p>

              {/* Immediate 1-tap dial pills */}
              <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                <a
                  href="tel:112"
                  className="inline-flex items-center gap-1.5 min-h-10 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-bold transition-colors touch-manipulation"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>SOS 112</span>
                </a>
                <a
                  href="tel:102"
                  className="inline-flex items-center gap-1.5 min-h-10 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-sm font-semibold transition-colors touch-manipulation"
                >
                  <span>Ambulance 102</span>
                </a>
                <a
                  href="tel:100"
                  className="inline-flex items-center gap-1.5 min-h-10 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-sm font-semibold transition-colors touch-manipulation"
                >
                  <span>Police 100</span>
                </a>
              </div>
            </div>

            <div className="w-full lg:w-96 space-y-3">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" aria-hidden="true" />
                <input
                  type="search"
                  aria-label={t.emergency.searchPlaceholder}
                  placeholder={t.emergency.searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-11 py-3.5 min-h-12 bg-slate-950 border border-slate-700 rounded-xl text-white font-rajdhani text-base focus:outline-none focus:border-red-500 transition-colors placeholder:text-slate-500"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
              <p className="text-center text-xs font-semibold text-slate-400 uppercase tracking-wider font-orbitron">
                {t.emergency.offlineModeActive}:{' '}
                <span className={isOnline ? 'text-teal-400' : 'text-amber-400'}>
                  {t.emergency.offlineModeActiveLabel}
                </span>
              </p>
            </div>
          </motion.div>
        </header>

        {/* Categories Grid */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6 px-1">
            <h2 className="font-orbitron font-bold text-white text-base sm:text-lg uppercase tracking-wider flex items-center gap-2.5">
              <Activity className="w-5 h-5 text-red-500 shrink-0" aria-hidden="true" />
              <span>{t.emergency.selectScenario}</span>
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-slate-800 to-transparent ml-6" />
          </div>

          <EmergencyCategoryGrid
            emergencies={filteredEmergencies as EmergencyData[]}
            onSelect={handleEmergencySelect}
          />

          {filteredEmergencies.length === 0 && (
            <div className="py-14 px-6 text-center bg-slate-900/70 rounded-2xl border border-dashed border-slate-700">
              <Zap className="w-12 h-12 text-slate-500 mx-auto mb-3" aria-hidden="true" />
              <p className="text-slate-300 font-rajdhani text-lg mb-4">
                {t.emergency.noEmergencyFound} &ldquo;{searchQuery}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="min-h-11 px-5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-bold uppercase tracking-wider font-orbitron cursor-pointer touch-manipulation"
              >
                {t.emergency.showAll}
              </button>
            </div>
          )}
        </div>

        {/* Quick Protocol Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <div className="bg-slate-900/90 p-6 sm:p-7 rounded-2xl border border-slate-800">
            <h3 className="text-white font-bold font-orbitron uppercase tracking-wider mb-5 flex items-center gap-2 text-base">
              <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
              <span>{t.emergency.panicProtocol}</span>
            </h3>
            <div className="space-y-3.5">
              {[t.emergency.panicStep1, t.emergency.panicStep2, t.emergency.panicStep3].map((step, i) => (
                <div key={i} className="flex gap-3.5 items-start">
                  <span className="w-7 h-7 rounded-full bg-red-500/15 flex items-center justify-center shrink-0 border border-red-500/30 text-xs font-bold text-red-400">
                    0{i + 1}
                  </span>
                  <p className="text-slate-300 font-rajdhani text-sm font-semibold leading-snug">{step}</p>
                </div>
              ))}
            </div>
          </div>

          <Link href="/contacts" className="group">
            <div className="h-full bg-slate-900/90 hover:bg-slate-800/90 p-6 sm:p-7 rounded-2xl border border-teal-500/30 hover:border-teal-400/60 transition-colors">
              <div className="w-11 h-11 bg-teal-600 rounded-xl flex items-center justify-center mb-4">
                <Phone className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <h3 className="text-white font-bold font-orbitron uppercase tracking-wider mb-2 text-base">
                {t.emergency.sosContacts}
              </h3>
              <p className="text-slate-400 font-rajdhani text-sm leading-relaxed">
                {t.emergency.sosContactsDesc}
              </p>
            </div>
          </Link>

          <div className="bg-slate-900/90 p-6 sm:p-7 rounded-2xl border border-slate-800 flex flex-col justify-between gap-4">
            <div>
              <p className="text-slate-400 font-rajdhani text-xs uppercase tracking-widest font-bold mb-2">
                {t.emergency.supportHub}
              </p>
              <p className="text-slate-300 text-sm">
                Review illustrated first-aid procedures offline anytime.
              </p>
            </div>
            <Link
              href="/learn"
              className="w-full min-h-11 flex items-center justify-center bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl border border-slate-700 transition-colors font-orbitron uppercase tracking-wider text-sm touch-manipulation"
            >
              {t.emergency.educationalGuides}
            </Link>
          </div>
        </section>

        {/* Footer Disclaimer */}
        <footer className="mt-12 text-center">
          <p className="text-xs text-slate-500 font-orbitron uppercase tracking-widest mb-2">
            {t.emergency.medicalDisclaimer}
          </p>
          <p className="text-slate-400 text-xs font-rajdhani max-w-[65ch] mx-auto leading-relaxed">
            {t.emergency.emergencyDisclaimer}
          </p>
        </footer>
      </main>
    </div>
  );
}
