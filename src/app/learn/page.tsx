/**
 * Learn Page
 *
 * Comprehensive first-aid education for all emergency scenarios.
 * Features:
 * - Detailed step-by-step guides for 8 emergency types
 * - Visual indicators and icons
 * - Mobile-first, responsive design
 * - Offline-accessible educational content
 * - Interactive tabs for easy navigation
 */

'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  AlertTriangle,
  Heart,
  Flame,
  Sun,
  Bone,
  Zap,
  Wind,
  Droplets,
  Shield,
  CheckCircle,
  XCircle,
  Info,
  Clock,
  Phone,
  Search,
  ArrowRight,
  ChevronRight,
  LifeBuoy,
  Brain,
  Activity,
} from 'lucide-react';
import { Button } from '@/components/ui';
import { useLanguage, useOffline } from '@/hooks';
import { clsx } from 'clsx';
import { getLearnScenarios, ScenarioTextContent } from '@/data/learn';

interface ScenarioVisualProperties {
  icon: React.ElementType;
  color: string;
  gradient: string;
  emoji: string;
}

interface ScenarioContent extends ScenarioTextContent, ScenarioVisualProperties {}

// Visual properties for each scenario (language-independent)
const scenarioVisuals: Record<string, ScenarioVisualProperties> = {
  'snake-bite': {
    icon: AlertTriangle,
    color: 'from-amber-500 to-orange-600',
    gradient: 'from-amber-500/20 to-orange-600/20',
    emoji: '🐍',
  },
  'burns': {
    icon: Flame,
    color: 'from-red-500 to-rose-600',
    gradient: 'from-red-500/20 to-rose-600/20',
    emoji: '🔥',
  },
  'heatstroke': {
    icon: Sun,
    color: 'from-orange-500 to-amber-600',
    gradient: 'from-orange-500/20 to-amber-600/20',
    emoji: '☀️',
  },
  'fractures': {
    icon: Bone,
    color: 'from-blue-500 to-cyan-600',
    gradient: 'from-blue-500/20 to-cyan-600/20',
    emoji: '🦴',
  },
  'heart-attack': {
    icon: Heart,
    color: 'from-red-500 to-pink-600',
    gradient: 'from-red-500/20 to-pink-600/20',
    emoji: '❤️',
  },
  'choking': {
    icon: Wind,
    color: 'from-purple-500 to-indigo-600',
    gradient: 'from-purple-500/20 to-indigo-600/20',
    emoji: '🫁',
  },
  'electric-shock': {
    icon: Zap,
    color: 'from-yellow-500 to-amber-600',
    gradient: 'from-yellow-500/20 to-amber-600/20',
    emoji: '⚡',
  },
  'drowning': {
    icon: Droplets,
    color: 'from-blue-500 to-teal-600',
    gradient: 'from-blue-500/20 to-teal-600/20',
    emoji: '🌊',
  },
  'bleeding': {
    icon: Droplets,
    color: 'from-red-600 to-red-800',
    gradient: 'from-red-600/20 to-red-800/20',
    emoji: '🩸',
  },
  'stroke': {
    icon: Brain,
    color: 'from-purple-600 to-fuchsia-700',
    gradient: 'from-purple-600/20 to-fuchsia-700/20',
    emoji: '🧠',
  },
  'seizures': {
    icon: Activity,
    color: 'from-indigo-500 to-blue-700',
    gradient: 'from-indigo-500/20 to-blue-700/20',
    emoji: '😵‍💫',
  },
  'fainting': {
    icon: AlertTriangle,
    color: 'from-sky-500 to-indigo-600',
    gradient: 'from-sky-500/20 to-indigo-600/20',
    emoji: '🥱',
  },
  'dehydration': {
    icon: Droplets,
    color: 'from-blue-400 to-cyan-600',
    gradient: 'from-blue-400/20 to-cyan-600/20',
    emoji: '💧',
  },
  'fatigue': {
    icon: Heart,
    color: 'from-green-500 to-emerald-600',
    gradient: 'from-green-500/20 to-emerald-600/20',
    emoji: '😰',
  },
};

export default function LearnPage() {
  const { t, language } = useLanguage();
  const { isOnline } = useOffline();
  const isOffline = !isOnline;
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Get language-specific scenarios and merge with visual properties
  const scenarios = useMemo(() => {
    const textScenarios = getLearnScenarios(language);
    return textScenarios.map(scenario => ({
      ...scenario,
      ...scenarioVisuals[scenario.id],
    }));
  }, [language]);

  const [activeScenario, setActiveScenario] = useState<string>(scenarios[0]?.id || 'snake-bite');

  useEffect(() => {
    setMounted(true);
  }, []);

  // Reset active scenario when language changes if current scenario doesn't exist
  useEffect(() => {
    if (scenarios.length > 0 && !scenarios.find(s => s.id === activeScenario)) {
      setActiveScenario(scenarios[0].id);
    }
  }, [scenarios, activeScenario]);

  const filteredScenarios = scenarios.filter((s) =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentScenario = scenarios.find((s) => s.id === activeScenario) || scenarios[0];

  return (
    <div className="min-h-screen bg-slate-900 relative pb-20">
      {/* Animated Background Orbs */}
      {mounted && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1],
              x: [0, 50, 0],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-0 -left-20 w-125 h-125 bg-blue-600/20 rounded-full blur-[120px]"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.1, 0.15, 0.1],
              x: [0, -50, 0],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-0 -right-20 w-125 h-125 bg-red-600/20 rounded-full blur-[120px]"
          />
        </div>
      )}

      {/* Main Content */}
      <main className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Header Section */}
        <header className="mb-8 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col md:flex-row items-center justify-between gap-8 bg-white/5 backdrop-blur-xl p-8 rounded-4xl border border-white/10 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-linear-to-br from-blue-500/10 to-purple-600/10 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none" />

            <div className="flex-1 text-center md:text-left z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 text-blue-400 rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-blue-500/30">
                <BookOpen className="w-4 h-4" />
                {t.learn.title}
              </div>
              <h1 className="text-4xl lg:text-6xl font-black text-white mb-4 uppercase tracking-tight font-orbitron">
                {t.learn.subtitle}
              </h1>
              <p className="text-lg text-slate-300 max-w-2xl font-rajdhani leading-relaxed">
                {t.landing.featureStepsDesc}
              </p>
            </div>

            <div className="w-full md:w-80 space-y-4 z-10">
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-400 transition-colors" />
                <input
                  type="text"
                  placeholder={t.learn.searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-slate-800/50 border-2 border-slate-700/50 rounded-2xl text-white font-rajdhani focus:outline-none focus:border-blue-500/50 transition-all backdrop-blur-md"
                />
              </div>
              <div className="flex items-center justify-between px-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                  {filteredScenarios.length} {t.learn.selectScenario}
                </span>
                <span className="text-xs font-bold text-green-500 uppercase tracking-widest flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                  Offline Ready
                </span>
              </div>
            </div>
          </motion.div>
        </header>

        {/* Dynamic Scenario Navigation */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6 px-2">
            <h3 className="font-orbitron font-bold text-slate-400 text-sm uppercase tracking-[0.2em]">{t.learn.selectScenario}</h3>
            <div className="h-px flex-1 bg-slate-800 ml-6" />
          </div>

          {/* Responsive Grid: 3 cols mobile, 4 cols tablet, 6 cols desktop, 8 cols xl */}
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-2 sm:gap-3">
            {filteredScenarios.map((scenario, index) => (
              <motion.button
                key={scenario.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.02 }}
                onClick={() => setActiveScenario(scenario.id)}
                className={clsx(
                  'group relative flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl sm:rounded-2xl border-2 transition-all duration-300 min-h-24 sm:min-h-28 overflow-hidden',
                  activeScenario === scenario.id
                    ? 'bg-slate-800 border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.3)]'
                    : 'bg-slate-800/40 border-slate-700/50 hover:border-slate-600 hover:bg-slate-800/60'
                )}
              >
                {/* Background Glow */}
                {activeScenario === scenario.id && (
                  <div className={clsx('absolute inset-0 opacity-10 bg-linear-to-br', scenario.gradient)} />
                )}

                <div className={clsx(
                  'mb-1.5 sm:mb-2 p-1.5 sm:p-2 rounded-lg sm:rounded-xl transition-all duration-300',
                  activeScenario === scenario.id ? 'bg-blue-500 text-white scale-110 shadow-lg' : 'bg-slate-700 text-slate-400 group-hover:bg-slate-600'
                )}>
                  <scenario.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>

                <span className={clsx(
                  'font-rajdhani font-bold text-[10px] sm:text-xs uppercase tracking-wider text-center transition-colors leading-tight line-clamp-2',
                  activeScenario === scenario.id ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
                )}>
                  {scenario.title}
                </span>
              </motion.button>
            ))}
            {filteredScenarios.length === 0 && (
              <div className="col-span-full py-10 text-center">
                <p className="text-slate-500 font-rajdhani">{t.learn.noResults}</p>
              </div>
            )}
          </div>
        </section>

        {/* Content Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScenario.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Left Column: Core Info */}
            <div className="lg:col-span-8 space-y-8">
              {/* Scenario Main Hero */}
              <div className="relative group overflow-hidden bg-slate-800 border border-white/10 rounded-5xl shadow-2xl">
                <div className={clsx('absolute inset-0 opacity-10 bg-linear-to-br', currentScenario.color)} />
                <div className="relative p-8 sm:p-12">
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8">
                    <div className={clsx(
                      'w-24 h-24 sm:w-32 sm:h-32 rounded-4xl flex items-center justify-center text-5xl sm:text-6xl shadow-2xl shrink-0 bg-linear-to-br',
                      currentScenario.color
                    )}>
                      {currentScenario.emoji}
                    </div>
                    <div className="text-center sm:text-left">
                      <h2 className="text-3xl sm:text-5xl font-black text-white mb-4 uppercase tracking-tighter font-orbitron">
                        {currentScenario.title}
                      </h2>
                      <p className="text-lg sm:text-xl text-slate-300 font-rajdhani leading-relaxed max-w-xl">
                        {currentScenario.description}
                      </p>
                    </div>
                  </div>

                  {/* Quick Tip Bar */}
                  {currentScenario.quickTip && (
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      className="mt-10 p-6 bg-blue-500/10 border-l-4 border-blue-500 rounded-xl flex items-center gap-4"
                    >
                      <div className="p-2 bg-blue-500 rounded-lg shrink-0">
                        <Zap className="w-5 h-5 text-white" />
                      </div>
                      <p className="font-rajdhani font-bold text-blue-100 italic">
                        " {currentScenario.quickTip} "
                      </p>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Action Cards Grid */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* DO Section */}
                <motion.div
                  whileHover={{ y: -5 }}
                  className="bg-slate-800/80 border border-green-500/20 rounded-4xl p-8 backdrop-blur-sm"
                >
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-green-500/20 rounded-2xl flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-green-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white font-orbitron uppercase tracking-wide">
                      {t.learn.doSteps}
                    </h3>
                  </div>
                  <div className="space-y-4">
                    {currentScenario.doSteps.map((step, index) => (
                      <div key={index} className="flex gap-4 group">
                        <div className="w-6 h-6 rounded-full border border-green-500/30 flex items-center justify-center shrink-0 mt-1 group-hover:bg-green-500/10 transition-colors">
                          <span className="text-[10px] font-bold text-green-400">{index + 1}</span>
                        </div>
                        <p className="text-slate-300 font-rajdhani leading-snug">{step}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* DON'T Section */}
                <motion.div
                  whileHover={{ y: -5 }}
                  className="bg-slate-800/80 border border-red-500/20 rounded-4xl p-8 backdrop-blur-sm"
                >
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-red-500/20 rounded-2xl flex items-center justify-center">
                      <XCircle className="w-6 h-6 text-red-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white font-orbitron uppercase tracking-wide">
                      {t.learn.dontSteps}
                    </h3>
                  </div>
                  <div className="space-y-4">
                    {currentScenario.dontSteps.map((step, index) => (
                      <div key={index} className="flex gap-4 group">
                        <XCircle className="w-5 h-5 text-red-500/40 shrink-0 mt-0.5 group-hover:text-red-500 transition-colors" />
                        <p className="text-slate-300 font-rajdhani leading-snug">{step}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Right Column: Symptoms & Sidebar */}
            <div className="lg:col-span-4 space-y-8">
              {/* When to Call Emergency - High Priority */}
              <div className="bg-linear-to-br from-amber-500/20 to-red-600/20 border-2 border-amber-500/30 rounded-4xl p-8 relative overflow-hidden group shadow-xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full -mr-16 -mt-16 blur-xl" />

                <div className="flex items-center gap-4 mb-6 relative z-10">
                  <div className="w-12 h-12 bg-amber-500 rounded-2xl flex items-center justify-center animate-pulse shadow-lg shadow-amber-500/40">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white font-orbitron uppercase tracking-wide">
                    {t.learn.whenToCall}
                  </h3>
                </div>
                <p className="text-amber-200/80 font-rajdhani text-sm mb-6 uppercase tracking-widest font-bold">
                  {t.emergency.callEmergency}:
                </p>
                <div className="space-y-4 relative z-10">
                  {currentScenario.whenToCallEmergency.map((reason, index) => (
                    <div key={index} className="flex gap-3 items-start">
                      <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-2 shrink-0 shadow-[0_0_8px_rgba(245,158,11,0.6)]" />
                      <p className="text-white font-rajdhani font-bold leading-tight decoration-amber-500/30 underline-offset-4 decoration-2">{reason}</p>
                    </div>
                  ))}
                </div>

                <a href="tel:108" className="mt-8 w-full py-4 bg-linear-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white rounded-2xl font-black uppercase tracking-[0.2em] font-orbitron flex items-center justify-center gap-3 transition-all shadow-xl shadow-amber-500/20 hover:scale-[1.02] active:scale-95">
                  <Phone className="w-5 h-5 shadow-lg" />
                  {t.common.call} 108
                </a>
              </div>

              {/* Symptoms Card */}
              <div className="bg-slate-800 border border-white/10 rounded-4xl p-8">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-purple-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white font-orbitron uppercase tracking-wide">
                    {t.learn.symptoms}
                  </h3>
                </div>
                <div className="space-y-3">
  {currentScenario.symptoms.map((symptom, index) => (
    <div key={index} className="flex items-start gap-3">
      <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2 shrink-0" />
      <p className="text-slate-300 font-rajdhani leading-relaxed">
        {symptom}
      </p>
    </div>
  ))}
</div>

              </div>

              {/* Pro Tips */}
              <div className="bg-linear-to-br from-blue-600/10 to-indigo-600/10 border border-blue-500/20 rounded-4xl p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-2 bg-blue-500 rounded-lg">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white font-orbitron uppercase">{t.learn.additionalTips}</h3>
                </div>
                <div className="space-y-4">
                  {currentScenario.additionalTips.map((tip, index) => (
                    <div key={index} className="flex gap-3">
                      <CheckCircle className="w-4 h-4 text-blue-400 shrink-0 mt-1" />
                      <p className="text-slate-400 font-rajdhani text-sm leading-relaxed">{tip}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Navigation Between Scenarios - Multi-Device Optimized */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 py-8 border-y border-slate-800/50 max-w-5xl mx-auto">
            <button
              onClick={() => {
                const index = scenarios.findIndex(s => s.id === activeScenario);
                const prevIndex = (index - 1 + scenarios.length) % scenarios.length;
                setActiveScenario(scenarios[prevIndex].id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto min-w-[200px] px-8 py-5 bg-slate-800 hover:bg-slate-700 text-white rounded-2xl border border-slate-700 transition-all flex items-center justify-start gap-4 group shadow-xl"
            >
              <ArrowRight className="w-5 h-5 rotate-180 group-hover:-translate-x-1 transition-transform text-blue-400" />
              <div>
                <span className="text-[10px] text-slate-500 uppercase tracking-widest block text-left">{t.learn.backToList}</span>
                <span className="font-bold font-rajdhani text-sm sm:text-base">
                  {scenarios[(scenarios.findIndex(s => s.id === activeScenario) - 1 + scenarios.length) % scenarios.length].title}
                </span>
              </div>
            </button>

            <div className="hidden lg:flex gap-1.5 px-6">
              {scenarios.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => setActiveScenario(s.id)}
                  className={clsx(
                    "w-2.5 h-2.5 rounded-full transition-all duration-300",
                    activeScenario === s.id ? "w-10 bg-blue-500" : "bg-slate-700 hover:bg-slate-600"
                  )}
                />
              ))}
            </div>

            <button
              onClick={() => {
                const index = scenarios.findIndex(s => s.id === activeScenario);
                const nextIndex = (index + 1) % scenarios.length;
                setActiveScenario(scenarios[nextIndex].id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto min-w-[200px] px-8 py-5 bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-2xl border border-blue-400/20 transition-all flex items-center justify-end gap-4 group shadow-xl shadow-blue-500/10"
            >
              <div className="text-right">
                <span className="text-[10px] text-blue-200/60 uppercase tracking-widest block">{t.common.next}</span>
                <span className="font-bold font-rajdhani text-sm sm:text-base">
                  {scenarios[(scenarios.findIndex(s => s.id === activeScenario) + 1) % scenarios.length].title}
                </span>
              </div>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform text-white" />
            </button>
          </div>
        </AnimatePresence>

        {/* Knowledge Footer */}
        <section className="mt-20 border-t border-slate-800 pt-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center justify-center w-24 h-24 bg-linear-to-br from-blue-500 to-purple-600 rounded-4xl mb-8 shadow-2xl rotate-12 group hover:rotate-0 transition-transform duration-500">
              <LifeBuoy className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-4xl font-black text-white mb-6 font-orbitron uppercase tracking-tight">
              Test Your <span className="text-blue-400">Survival</span> IQ
            </h2>
            <p className="text-lg text-slate-400 font-rajdhani mb-10 leading-relaxed">
              Don't just read—verify your skills. Complete our scenario-based quizzes to ensure
              you're ready to act when every second counts.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.a
                href="/quiz"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-3xl shadow-2xl shadow-blue-600/20 transition-all font-orbitron uppercase tracking-[0.2em] flex items-center justify-center gap-4"
              >
                Go to Quiz Portal
                <ChevronRight className="w-6 h-6" />
              </motion.a>

              <motion.a
                href="/emergency"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto px-10 py-5 bg-white/5 hover:bg-white/10 text-white font-bold rounded-3xl border border-white/10 transition-all font-orbitron uppercase tracking-widest flex items-center justify-center gap-4 backdrop-blur-md"
              >
                Emergency Mode
                <AlertTriangle className="w-5 h-5 text-red-500" />
              </motion.a>
            </div>
          </motion.div>
        </section>

        {/* Medical Legal Disclaimer */}
        <footer className="mt-20 p-8 rounded-4xl bg-slate-800/50 border border-slate-700/50 text-center">
          <p className="text-xs text-slate-500 font-rajdhani uppercase tracking-[0.25em] mb-4">
            Medical Legal Disclaimer
          </p>
          <p className="text-slate-400 text-md font-rajdhani max-w-8xl mx-auto leading-relaxed">
            Content provided in this application is for educational purposes only. It is not intended to be a
            substitute for professional medical advice, diagnosis, or treatment. Always seek the advice
            of your physician or other qualified health provider with any questions you may have
            regarding a medical condition. Never disregard professional medical advice or
            delay in seeking it because of something you have read on this app.
          </p>
        </footer>
      </main>
    </div>
  );
}
