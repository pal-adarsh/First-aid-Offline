"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Phone,
  CheckCircle,
  XCircle,
  Package,
  MapPin,
  RotateCcw,
  WifiOff,
  Volume2,
  VolumeX,
  ShieldAlert,
  Clock,
  Navigation,
} from "lucide-react";
import { Button, Card, ProgressIndicator } from "@/components/ui";
import { useLanguage, useTTS, useEmergencyMode, useOffline, useLocation } from "@/hooks";
import { getEmergencyData, getEmergencyIcon } from "@/data/emergencies";
import { analytics } from "@/lib/analytics";
import { EmergencyCategory } from "@/types";
import { clsx } from "clsx";

interface EmergencyGuidanceClientProps {
  type: string;
}

export default function EmergencyGuidanceClient({ type }: EmergencyGuidanceClientProps) {
  const { language, t } = useLanguage();
  const emergencyData = getEmergencyData(language);
  const { isOnline } = useOffline();
  const isOffline = !isOnline;
  const { shareLocation, isSharing } = useLocation();

  // Get emergency data
  const emergencyType = type as EmergencyCategory;
  const emergency = emergencyData[emergencyType];

  // Get current step data
  const steps = emergency?.steps || [];
  const {
    currentStep,
    setCurrentStep,
    completedSteps,
    markStepCompleted,
    resetProgress,
  } = useEmergencyMode(emergencyType);

  const currentStepData = steps[currentStep];
  const IconComponent = emergencyType ? getEmergencyIcon(emergencyType) : null;

  // TTS state
  const { isSupported: ttsSupported, isSpeaking, speak, stop } = useTTS(language);
  const [autoPlay, setAutoPlay] = useState(false);

  // Active tab for do/don't and kit
  const [activeTab, setActiveTab] = useState<"dos" | "donts" | "kit">("dos");

  // Track page view on mount
  useEffect(() => {
    if (emergency) {
      analytics.trackEmergencyView(emergencyType);
    }
  }, [emergency, emergencyType]);

  // Trigger audio on step change if autoPlay is on
  useEffect(() => {
    if (autoPlay && currentStepData) {
      // Small delay to ensure step content is rendered and animations are playing
      const timer = setTimeout(() => {
        const text = currentStepData.description || currentStepData.title || "";
        if (text) {
          speak(text);
        }
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [currentStep, autoPlay, currentStepData, speak]);

  // Handle 404
  if (!emergency) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">
            Emergency type not found
          </h1>
          <Link href="/emergency">
            <Button variant="primary">Go Back</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Handle step navigation
  const goToNextStep = () => {
    if (currentStep < steps.length - 1) {
      markStepCompleted(currentStep);
      setCurrentStep(currentStep + 1);
      stop();
    }
  };

  const goToPrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      stop();
    }
  };

  // Handle audio playback
  const handleSpeak = () => {
    const text = currentStepData.description || currentStepData.title || "";
    if (text) {
      speak(text);
      setAutoPlay(true);
      analytics.trackTTSUsage(language);
    }
  };

  const handleStop = () => {
    stop();
    setAutoPlay(false);
  };

  // Handle location sharing
  const handleShareLocation = async () => {
    await shareLocation();
    analytics.trackLocationShare('whatsapp');
  };

  return (
    <div className="min-h-screen bg-slate-950 relative flex flex-col">
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.03, 0.05, 0.03],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className={clsx(
            "absolute -top-24 -left-24 w-96 h-96 rounded-full blur-3xl",
            emergency.severity === "critical" ? "bg-red-500" : "bg-blue-500"
          )}
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.03, 0.05, 0.03],
          }}
          transition={{ duration: 15, repeat: Infinity }}
          className={clsx(
            "absolute -bottom-24 -right-24 w-96 h-96 rounded-full blur-3xl",
            emergency.severity === "critical" ? "bg-orange-500" : "bg-purple-500"
          )}
        />
      </div>



      {/* Offline indicator */}
      <AnimatePresence>
        {isOffline && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-amber-500/10 border-b border-amber-500/20 py-2 px-4 flex items-center justify-center gap-2 relative z-50"
          >
            <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
            <span className="text-[10px] uppercase tracking-widest font-black text-amber-500 font-rajdhani">
              Operational: Offline-First Mode Active
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Priority Header */}
      <header
        className={clsx(
          "sticky top-0 z-40 backdrop-blur-xl border-b transition-colors duration-500",
          emergency.severity === "critical"
            ? "bg-red-950/80 border-red-900/50"
            : emergency.severity === "high"
              ? "bg-amber-950/80 border-amber-900/50"
              : "bg-slate-900/80 border-slate-800"
        )}
      >
        <div className="max-w-4xl mx-auto px-4 py-4 md:py-6">
          <div className="flex items-center justify-between gap-4">
            <Link href="/emergency">
              <motion.button
                whileHover={{ scale: 1.05, x: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="hidden sm:inline font-rajdhani font-bold uppercase tracking-wider text-sm">Abort</span>
              </motion.button>
            </Link>

            <div className="flex items-center gap-3 overflow-hidden">
              <div className={clsx(
                "p-2 rounded-xl border shrink-0",
                emergency.severity === "critical" ? "bg-red-500/20 border-red-500/30" : "bg-slate-800 border-slate-700"
              )}>
                <IconComponent className={clsx(
                  "w-5 h-5",
                  emergency.severity === "critical" ? "text-red-400" : "text-blue-400"
                )} />
              </div>
              <h1
                className="text-lg md:text-xl font-bold text-white font-orbitron truncate uppercase tracking-tight"
              >
                {emergency.title}
              </h1>
            </div>

            <a href="tel:112" className="shrink-0">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-xl font-bold font-orbitron text-sm flex items-center gap-2 shadow-[0_0_20px_rgba(220,38,38,0.4)] animate-pulse"
              >
                <Phone className="w-4 h-4" />
                112
              </motion.button>
            </a>
          </div>

          {/* Premium Progress UI */}
          <div className="mt-6 flex items-center gap-4">
            <div className="flex-1">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest font-rajdhani">
                  Procedure Progress
                </span>
                <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest font-rajdhani">
                  {Math.round(((currentStep + 1) / steps.length) * 100)}% Complete
                </span>
              </div>
              <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden border border-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                  className={clsx(
                    "h-full rounded-full transition-all duration-500",
                    emergency.severity === "critical" ? "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]" : "bg-blue-500"
                  )}
                />
              </div>
            </div>
            <div className="shrink-0 w-10 h-10 rounded-xl bg-slate-800 border border-white/5 flex items-center justify-center font-orbitron text-xs font-bold text-white">
              {currentStep + 1}/{steps.length}
            </div>
          </div>
        </div>
      </header>

      {/* Primary Interaction Area */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-6 md:py-10 flex flex-col">
        {/* Step content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.05, y: -30 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="flex-1 flex flex-col"
          >
            {/* Step card */}
            <div className="relative group flex-1">
              <div className="absolute inset-0 bg-linear-to-br from-blue-600/5 to-purple-600/5 rounded-4xl blur-xl group-hover:opacity-100 transition-opacity opacity-0" />

              <div className="relative h-full bg-slate-900/50 backdrop-blur-2xl border-2 border-white/10 rounded-4xl p-6 md:p-12 flex flex-col items-center text-center shadow-2xl">
                <div className="flex items-center gap-3 mb-6 md:mb-8 px-4 py-2 bg-white/5 rounded-2xl border border-white/10">
                  <span className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em] font-rajdhani">
                    Stage {currentStep + 1}
                  </span>
                  <div className="w-1 h-1 bg-slate-700 rounded-full" />
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] font-rajdhani">
                    {currentStepData.duration ? `${Math.floor(currentStepData.duration / 60)}m Required` : "Immediate Action"}
                  </span>
                </div>

                <div className="w-14 h-14 md:w-16 md:h-16 bg-white/5 rounded-4xl flex items-center justify-center text-5xl md:text-6xl mb-6 md:mb-8 shadow-inner border border-white/5 group-hover:scale-110 transition-transform duration-500">
                  {currentStepData.icon || "🛡️"}
                </div>

                <h2 className="text-2xl md:text-4xl font-bold text-white mb-4 md:mb-6 leading-tight font-rajdhani tracking-tight">
                  {currentStepData.title || currentStepData.description}
                </h2>

                <p className="text-base md:text-lg text-slate-400 font-rajdhani leading-relaxed max-w-6xl mb-8 md:mb-10">
                  {currentStepData.description}
                </p>

                {/* Warning if present */}
                {currentStepData.warning && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 md:p-6 bg-red-500/10 border-2 border-red-500/30 rounded-3xl mb-8 md:mb-10 max-w-lg w-full"
                  >
                    <div className="flex items-center gap-3 mb-2 justify-center">
                      <ShieldAlert className="w-5 h-5 text-red-500" />
                      <span className="font-black text-red-500 uppercase tracking-widest text-xs font-rajdhani">Critical Warning</span>
                    </div>
                    <p className="text-red-200 font-bold font-rajdhani text-center text-sm md:text-base">
                      {currentStepData.warning}
                    </p>
                  </motion.div>
                )}

                {/* Audio button - Panic Proof */}
                {ttsSupported && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={isSpeaking ? handleStop : handleSpeak}
                    className={clsx(
                      "mt-auto flex items-center gap-3 md:gap-4 px-6 md:px-8 py-4 md:py-5 rounded-3xl font-orbitron font-black uppercase tracking-widest text-xs md:text-sm transition-all duration-300",
                      isSpeaking
                        ? "bg-slate-700 text-white border-2 border-white/20"
                        : "bg-blue-600 text-white shadow-lg shadow-blue-600/30 hover:bg-blue-500"
                    )}
                  >
                    {isSpeaking ? (
                      <>
                        <VolumeX className="w-5 h-5 md:w-6 md:h-6 animate-pulse" />
                        <span className="hidden sm:inline">Silence Audio</span>
                        <span className="sm:hidden">Stop</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-5 h-5 md:w-6 md:h-6" />
                        <span className="hidden sm:inline">Play Voice Guard</span>
                        <span className="sm:hidden">Play</span>
                      </>
                    )}
                  </motion.button>
                )}
              </div>
            </div>

            {/* Navigation buttons - Massive Touch Targets */}
            <div className="grid grid-cols-2 gap-3 md:gap-4 mt-6 md:mt-8">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={goToPrevStep}
                disabled={currentStep === 0}
                className="group flex items-center justify-center gap-2 md:gap-3 py-5 md:py-6 rounded-3xl bg-slate-800/50 border-2 border-white/5 text-slate-400 hover:text-white hover:bg-slate-800 transition-all disabled:opacity-20 disabled:pointer-events-none"
              >
                <ArrowLeft className="w-5 h-5 md:w-6 md:h-6 group-hover:-translate-x-1 transition-transform" />
                <span className="font-orbitron font-black uppercase tracking-widest text-xs md:text-sm">Previous</span>
              </motion.button>

              {currentStep === steps.length - 1 ? (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => markStepCompleted(currentStep)}
                  className="flex items-center justify-center gap-2 md:gap-3 py-5 md:py-6 rounded-3xl bg-green-600 text-white font-orbitron font-black uppercase tracking-widest text-xs md:text-sm shadow-lg shadow-green-600/30"
                >
                  <CheckCircle className="w-5 h-5 md:w-6 md:h-6" />
                  <span>Success</span>
                </motion.button>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={goToNextStep}
                  className="group flex items-center justify-center gap-2 md:gap-3 py-5 md:py-6 rounded-3xl bg-linear-to-r from-blue-600 to-indigo-600 text-white font-orbitron font-black uppercase tracking-widest text-xs md:text-sm shadow-lg shadow-blue-600/30"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Tabs for Do's, Don'ts, Kit */}
        <section className="mt-12 md:mt-16 mb-8 md:mb-12">
          <div className="flex items-center gap-4 mb-6 md:mb-8">
            <h3 className="font-orbitron font-bold text-slate-500 text-xs uppercase tracking-[0.3em]">Operational Resources</h3>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <div className="bg-slate-900/60 backdrop-blur-xl rounded-4xl border border-white/10 p-2 shadow-2xl overflow-hidden">
            <div className="flex gap-1 overflow-x-auto no-scrollbar">
              {[
                { id: "dos", label: "DO", icon: CheckCircle, color: "text-green-500", bg: "hover:bg-green-500/5" },
                { id: "donts", label: "DON'T", icon: XCircle, color: "text-red-500", bg: "hover:bg-red-500/5" },
                { id: "kit", label: "Kit", icon: Package, color: "text-blue-500", bg: "hover:bg-blue-500/5" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={clsx(
                    "flex-1 flex items-center justify-center gap-2 md:gap-3 py-4 md:py-5 px-4 md:px-6 rounded-2xl font-bold font-rajdhani uppercase tracking-widest text-[10px] md:text-xs transition-all duration-300 min-w-max",
                    activeTab === tab.id
                      ? "bg-white/10 text-white shadow-inner"
                      : `text-slate-500 ${tab.bg}`
                  )}
                >
                  <tab.icon className={clsx("w-4 h-4", activeTab === tab.id ? tab.color : "opacity-50")} />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Tab content area */}
            <div className="p-4 md:p-6 min-h-[200px]">
              <AnimatePresence mode="wait">
                {activeTab === "dos" && (
                  <motion.div
                    key="dos"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="grid gap-3"
                  >
                    {(emergency.dosDonts || [])
                      .filter((item) => item.type === "do")
                      .map((item, index) => (
                        <div key={index} className="flex items-center gap-3 md:gap-4 p-4 md:p-5 bg-green-500/5 border border-green-500/20 rounded-2xl group hover:border-green-500/40 transition-colors">
                          <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                            <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-green-500" />
                          </div>
                          <span className="text-slate-200 font-rajdhani font-bold leading-tight text-sm md:text-base">{item.text}</span>
                        </div>
                      ))}
                  </motion.div>
                )}

                {activeTab === "donts" && (
                  <motion.div
                    key="donts"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="grid gap-3"
                  >
                    {(emergency.dosDonts || [])
                      .filter((item) => item.type === "dont")
                      .map((item, index) => (
                        <div key={index} className="flex items-center gap-3 md:gap-4 p-4 md:p-5 bg-red-500/5 border border-red-500/20 rounded-2xl group hover:border-red-500/40 transition-colors">
                          <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center shrink-0">
                            <XCircle className="w-4 h-4 md:w-5 md:h-5 text-red-500" />
                          </div>
                          <span className="text-slate-200 font-rajdhani font-bold leading-tight text-sm md:text-base">{item.text}</span>
                        </div>
                      ))}
                  </motion.div>
                )}

                {activeTab === "kit" && (
                  <motion.div
                    key="kit"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4"
                  >
                    {emergency.kitItems.map((item, index) => (
                      <div key={index} className="relative group overflow-hidden bg-slate-800/40 border border-white/5 rounded-2xl p-4 md:p-5 hover:border-blue-500/30 transition-all">
                        <div className="flex items-start justify-between">
                          <div className="flex gap-3 md:gap-4">
                            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white/5 flex items-center justify-center text-xl md:text-2xl shadow-inner border border-white/5">
                              {item.icon}
                            </div>
                            <div>
                              <h4 className="font-bold text-white font-rajdhani text-base md:text-lg">{item.name}</h4>
                              <div className="flex items-center gap-2 mt-2">
                                <Clock className="w-3 h-3 text-slate-500" />
                                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-black">Ready for use</span>
                              </div>
                            </div>
                          </div>
                          <div className={clsx(
                            "px-2 py-1 rounded-md text-[8px] font-black uppercase tracking-tighter border",
                            item.essential || item.required
                              ? "bg-red-500/10 text-red-400 border-red-500/20"
                              : "bg-slate-700/50 text-slate-400 border-slate-600/30"
                          )}>
                            {item.essential || item.required ? "Essential" : "Optional"}
                          </div>
                        </div>
                        {item.alternatives && item.alternatives.length > 0 && (
                          <div className="mt-4 pt-4 border-t border-white/5">
                            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black mb-2">Alternatives</p>
                            <div className="flex flex-wrap gap-2">
                              {item.alternatives.map((alt, i) => (
                                <span key={i} className="text-xs px-2 py-1 bg-slate-700/30 text-blue-300/70 rounded-md font-rajdhani italic">{alt}</span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Support Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 pb-8 md:pb-12">
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleShareLocation}
            disabled={isSharing}
            className="flex items-center justify-between p-5 md:p-6 bg-linear-to-r from-blue-600/20 to-indigo-600/20 border-2 border-blue-500/30 rounded-3xl group shadow-blue-900/10 shadow-2xl transition-all"
          >
            <div className="flex items-center gap-3 md:gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-blue-500 flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
                <Navigation className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </div>
              <div className="text-left">
                <span className="text-white font-bold font-orbitron uppercase tracking-widest text-xs">Request Support</span>
                <p className="text-blue-400/70 font-rajdhani text-xs hidden sm:block">Transmit Coordinates</p>
              </div>
            </div>
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
              <ArrowRight className="w-4 h-4 text-white" />
            </div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={resetProgress}
            className="flex items-center justify-between p-5 md:p-6 bg-slate-900 border-2 border-white/5 rounded-3xl group hover:border-white/20 transition-all"
          >
            <div className="flex items-center gap-3 md:gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-slate-800 flex items-center justify-center group-hover:rotate-180 transition-transform duration-700">
                <RotateCcw className="w-5 h-5 md:w-6 md:h-6 text-slate-400" />
              </div>
              <div className="text-left">
                <span className="text-white font-bold font-orbitron uppercase tracking-widest text-xs">Recalibrate</span>
                <p className="text-slate-500 font-rajdhani text-xs hidden sm:block">Restart Protocol</p>
              </div>
            </div>
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
              <ArrowRight className="w-4 h-4 text-white/50" />
            </div>
          </motion.button>
        </div>
      </main>
    </div>
  );
}
