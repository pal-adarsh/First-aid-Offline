/**
 * Emergency Selection Page (Enhanced)
 *
 * Displays all emergency categories for quick selection.
 * Designed for panic situations with large touch targets and animations.
 */

"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Phone, AlertTriangle, Activity, Zap, Search, ShieldAlert } from "lucide-react";
import { EmergencyCategoryGrid, Button } from "@/components/ui";
import { useLanguage, useOffline } from "@/hooks";
import { emergencyData } from "@/data/emergencies";
import { EmergencyCategory, EmergencyData } from "@/types";

export default function EmergencyPage() {
  const { t } = useLanguage();
  const { isOnline } = useOffline();
  const isOffline = !isOnline;
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  // Filter emergencies based on search
  const filteredEmergencies = useMemo(() => {
    const data = Object.values(emergencyData);
    if (!searchQuery) return data;
    return data.filter(e => 
      e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (e.description && e.description.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [searchQuery]);

  // Handle emergency selection - use client-side navigation for offline support
  const handleEmergencySelect = (id: string) => {
    // Use Next.js router for client-side navigation to preserve offline functionality
    router.push(`/emergency/${id}`);
  };

  return (
    <div className="min-h-screen bg-slate-900 relative pb-20">
      {/* Animated Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute -top-24 -left-24 w-125 h-125 bg-red-600/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute -bottom-24 -right-24 w-125 h-125 bg-orange-600/20 rounded-full blur-[120px]"
        />
      </div>

      {/* Main content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Header Section */}
        <header className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col lg:flex-row items-center justify-between gap-8 bg-white/5 backdrop-blur-xl p-8 rounded-4xl border border-white/10 shadow-2xl"
          >
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/20 text-red-500 rounded-full text-xs font-black uppercase tracking-widest mb-6 border border-red-500/30 font-orbitron">
                <ShieldAlert className="w-4 h-4" />
                {t.emergency.emergencyResponse}
              </div>
              <h1 className="text-4xl md:text-6xl font-black text-white mb-4 uppercase tracking-tighter font-orbitron leading-tight">
                {t.emergency.quickAction} <span className="text-linear-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">{t.emergency.quickActionNeeded}</span>
              </h1>
              <p className="text-lg text-slate-300 max-w-2xl font-rajdhani leading-relaxed">
                {t.emergency.quickActionSubtitle}
              </p>
            </div>

            <div className="w-full lg:w-96 space-y-4">
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-red-500 transition-colors" />
                <input
                  type="text"
                  placeholder={t.emergency.searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-5 bg-slate-800/80 border-2 border-slate-700/50 rounded-2xl text-white font-rajdhani text-xl focus:outline-none focus:border-red-500/50 transition-all placeholder:text-slate-500"
                />
              </div>
              <p className="text-center text-xs font-black text-slate-500 uppercase tracking-widest font-orbitron">
                {t.emergency.offlineModeActive}: <span className="text-green-500">{t.emergency.offlineModeActiveLabel}</span>
              </p>
            </div>
          </motion.div>
        </header>

        {/* Categories Grid */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8 px-2">
            <h3 className="font-orbitron font-black text-white text-lg uppercase tracking-[0.2em] flex items-center gap-3">
              <Activity className="w-5 h-5 text-red-500" />
              {t.emergency.selectScenario}
            </h3>
            <div className="h-px flex-1 bg-linear-to-r from-slate-800 to-transparent ml-6" />
          </div>

          <EmergencyCategoryGrid
            emergencies={filteredEmergencies as EmergencyData[]}
            onSelect={handleEmergencySelect}
          />

          {filteredEmergencies.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-20 text-center bg-slate-800/50 rounded-4xl border border-dashed border-slate-700"
            >
              <Zap className="w-16 h-16 text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400 font-rajdhani text-xl">
                {t.emergency.noEmergencyFound} &ldquo;{searchQuery}&rdquo;
              </p>
              <button 
                onClick={() => setSearchQuery("")}
                className="mt-4 text-red-500 font-black uppercase tracking-widest font-orbitron hover:underline"
              >
                {t.emergency.showAll}
              </button>
            </motion.div>
          )}
        </div>

        {/* Quick Protocol Section */}
        <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-slate-800/80 p-8 rounded-4xl border border-white/10 backdrop-blur-sm">
            <h4 className="text-white font-black font-orbitron uppercase tracking-widest mb-6 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              {t.emergency.panicProtocol}
            </h4>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center shrink-0 border border-red-500/30">
                  <span className="text-xs font-black text-red-500">01</span>
                </div>
                <p className="text-slate-300 font-rajdhani text-sm font-bold">{t.emergency.panicStep1}</p>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center shrink-0 border border-red-500/30">
                  <span className="text-xs font-black text-red-500">02</span>
                </div>
                <p className="text-slate-300 font-rajdhani text-sm font-bold">{t.emergency.panicStep2}</p>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center shrink-0 border border-red-500/30">
                  <span className="text-xs font-black text-red-500">03</span>
                </div>
                <p className="text-slate-300 font-rajdhani text-sm font-bold">{t.emergency.panicStep3}</p>
              </div>
            </div>
          </div>

          <Link href="/contacts" className="group">
            <div className="h-full bg-linear-to-br from-green-500/10 to-emerald-600/10 p-8 rounded-4xl border border-green-500/30 transition-all hover:bg-green-500/20">
              <div className="w-12 h-12 bg-green-500 rounded-2xl flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 transition-transform">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-white font-black font-orbitron uppercase tracking-widest mb-2">{t.emergency.sosContacts}</h4>
              <p className="text-slate-400 font-rajdhani text-sm leading-relaxed">{t.emergency.sosContactsDesc}</p>
            </div>
          </Link>

          <div className="bg-slate-800/50 p-8 rounded-4xl border border-white/5 flex flex-col items-center justify-center text-center">
            <p className="text-slate-500 font-rajdhani text-xs uppercase tracking-[0.3em] font-black mb-4">{t.emergency.supportHub}</p>
            <Link
              href="/learn"
              className="w-full py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-2xl border border-white/10 transition-all font-orbitron uppercase tracking-widest text-sm"
            >
              {t.emergency.educationalGuides}
            </Link>
          </div>
        </section>

        {/* Footer Disclaimer */}
        <footer className="mt-16 text-center">
          <p className="text-[10px] text-slate-600 font-orbitron uppercase tracking-[0.5em] mb-4">
            {t.emergency.medicalDisclaimer}
          </p>
          <p className="text-slate-500 text-[10px] font-rajdhani max-w-xl mx-auto uppercase leading-loose tracking-widest">
            {t.emergency.emergencyDisclaimer}
          </p>
        </footer>
      </main>
    </div>
  );
}
