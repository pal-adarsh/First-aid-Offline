/**
 * Emergency Guidance Page
 *
 * Displays step-by-step first-aid instructions for a specific emergency.
 */

"use client";

import { useState, use, useEffect } from "react";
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
} from "lucide-react";
import { Button, Card, ProgressIndicator } from "@/components/ui";
import { useLanguage, useTTS, useEmergencyMode, useOffline, useLocation } from "@/hooks";
import { emergencyData, getEmergencyIcon } from "@/data/emergencies";
import { analytics } from "@/lib/analytics";
import { EmergencyCategory } from "@/types";

interface EmergencyGuidancePageProps {
  params: Promise<{
    type: string;
  }>;
}

export default function EmergencyGuidancePage({ params }: EmergencyGuidancePageProps) {
  const { type } = use(params);
  const { language, t } = useLanguage();
  const isOffline = useOffline();
  const { shareLocation, isSharing } = useLocation();

  // Get emergency data
  const emergencyType = type as EmergencyCategory;
  const emergency = emergencyData[emergencyType];

  // Emergency mode state
  const {
    currentStep,
    setCurrentStep,
    completedSteps,
    markStepCompleted,
    resetProgress,
  } = useEmergencyMode(emergencyType);

  // TTS state
  const { isSupported: ttsSupported, isSpeaking, speak, stop } = useTTS(language);

  // Active tab for do/don't and kit
  const [activeTab, setActiveTab] = useState<"dos" | "donts" | "kit">("dos");

  // Track page view on mount
  useEffect(() => {
    if (emergency) {
      analytics.trackEmergencyView(emergencyType);
    }
  }, [emergency, emergencyType]);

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

  // Get current step data
  const steps = emergency.steps;
  const currentStepData = steps[currentStep];
  const IconComponent = getEmergencyIcon(emergencyType);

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
    const text = currentStepData.audioText || currentStepData.description || currentStepData.title || "";
    if (text) {
      speak(text);
      analytics.trackTTSUsage(language);
    }
  };

  // Handle location sharing
  const handleShareLocation = async () => {
    await shareLocation();
    analytics.trackLocationShare('whatsapp');
  };

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Offline indicator */}
      <AnimatePresence>
        {isOffline && (
          <motion.div
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            exit={{ y: -100 }}
            className="fixed top-0 left-0 right-0 z-50 bg-amber-500 text-white p-2 text-center flex items-center justify-center gap-2"
          >
            <WifiOff className="w-4 h-4" />
            You are offline - All data is available locally
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header
        className={`sticky top-0 z-40 backdrop-blur-sm border-b ${
          emergency.severity === "critical"
            ? "bg-red-900/95 border-red-800"
            : emergency.severity === "high"
            ? "bg-amber-900/95 border-amber-800"
            : "bg-slate-900/95 border-slate-800"
        }`}
      >
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <Link href="/emergency">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 text-white/80 hover:text-white"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="hidden sm:inline">{t.common.back}</span>
              </motion.button>
            </Link>

            <div className="flex items-center gap-2">
              <IconComponent className="w-6 h-6 text-white" />
              <h1
                className="text-lg font-bold text-white"
                style={{ fontFamily: "var(--font-orbitron)" }}
              >
                {emergency.title}
              </h1>
            </div>

            <a href="tel:112">
              <Button variant="emergency" size="sm">
                <Phone className="w-4 h-4" />
                112
              </Button>
            </a>
          </div>

          {/* Progress indicator */}
          <ProgressIndicator
            currentStep={currentStep}
            totalSteps={steps.length}
            variant="bar"
          />
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        {/* Step content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Step card */}
            <Card variant="glass" className="mb-6">
              <div className="flex items-start justify-between mb-4">
                <span className="text-sm font-semibold text-blue-400">
                  {t.emergency.step} {currentStep + 1} / {steps.length}
                </span>
                {completedSteps.includes(currentStep) && (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                )}
              </div>

              <h2 className="text-2xl font-bold text-white mb-4 leading-relaxed">
                {currentStepData.title || currentStepData.description}
              </h2>

              {/* Warning if present */}
              {currentStepData.warning && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-4 bg-red-500/20 border border-red-500/50 rounded-xl mb-4"
                >
                  <p className="text-red-200 font-semibold">
                    ⚠️ {currentStepData.warning}
                  </p>
                </motion.div>
              )}

              {/* Audio button */}
              {ttsSupported && (
                <div className="flex justify-center mt-6">
                  <Button
                    variant={isSpeaking ? "secondary" : "primary"}
                    onClick={isSpeaking ? stop : handleSpeak}
                  >
                    {isSpeaking ? t.audio.stop : t.audio.play}
                  </Button>
                </div>
              )}
            </Card>

            {/* Navigation buttons */}
            <div className="flex items-center justify-between gap-4 mb-8">
              <Button
                variant="outline"
                onClick={goToPrevStep}
                disabled={currentStep === 0}
                className="flex-1 text-white border-white/30 disabled:opacity-30"
              >
                <ArrowLeft className="w-5 h-5" />
                {t.emergency.previous}
              </Button>

              {currentStep === steps.length - 1 ? (
                <Button
                  variant="success"
                  onClick={() => markStepCompleted(currentStep)}
                  className="flex-1"
                >
                  <CheckCircle className="w-5 h-5" />
                  {t.emergency.complete}
                </Button>
              ) : (
                <Button variant="primary" onClick={goToNextStep} className="flex-1">
                  {t.emergency.next}
                  <ArrowRight className="w-5 h-5" />
                </Button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Tabs for Do's, Don'ts, Kit */}
        <div className="mb-6">
          <div className="flex gap-2 bg-slate-800 rounded-xl p-1">
            {[
              { id: "dos", label: t.emergency.dos, icon: CheckCircle, color: "text-green-500" },
              { id: "donts", label: t.emergency.donts, icon: XCircle, color: "text-red-500" },
              { id: "kit", label: t.emergency.kit, icon: Package, color: "text-blue-500" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-semibold transition-all ${
                  activeTab === tab.id
                    ? "bg-slate-700 text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? tab.color : ""}`} />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          {activeTab === "dos" && (
            <motion.div
              key="dos"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid gap-3"
            >
              {(emergency.dosDonts || [])
                .filter((item) => item.type === "do")
                .map((item, index) => (
                  <Card key={index} variant="do" className="p-4 flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                    <span className="text-white">{item.text}</span>
                  </Card>
                ))}
            </motion.div>
          )}

          {activeTab === "donts" && (
            <motion.div
              key="donts"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid gap-3"
            >
              {(emergency.dosDonts || [])
                .filter((item) => item.type === "dont")
                .map((item, index) => (
                  <Card key={index} variant="dont" className="p-4 flex items-center gap-3">
                    <XCircle className="w-5 h-5 text-red-500 shrink-0" />
                    <span className="text-white">{item.text}</span>
                  </Card>
                ))}
            </motion.div>
          )}

          {activeTab === "kit" && (
            <motion.div
              key="kit"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid gap-3"
            >
              {emergency.kitItems.map((item, index) => (
                <Card key={index} variant="glass" className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold text-white">{item.name}</h4>
                      {item.alternatives && item.alternatives.length > 0 && (
                        <p className="text-sm text-slate-400 mt-1">
                          Alternative: {item.alternatives.join(", ")}
                        </p>
                      )}
                    </div>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        item.essential || item.required
                          ? "bg-red-500/20 text-red-400"
                          : "bg-slate-700 text-slate-400"
                      }`}
                    >
                      {item.essential || item.required ? "Essential" : "Optional"}
                    </span>
                  </div>
                </Card>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quick actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 flex flex-wrap gap-4 justify-center"
        >
          <Button
            variant="outline"
            onClick={handleShareLocation}
            disabled={isSharing}
            className="text-white border-white/30"
          >
            <MapPin className="w-5 h-5" />
            {isSharing ? "Sharing..." : t.emergency.shareLocation}
          </Button>

          <Button
            variant="ghost"
            onClick={resetProgress}
            className="text-white/70"
          >
            <RotateCcw className="w-5 h-5" />
            {t.emergency.restart}
          </Button>
        </motion.div>
      </main>
    </div>
  );
}
