/**
 * Settings Page
 *
 * App settings including language, theme, and preferences.
 * All settings stored locally.
 */

"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  ArrowLeft,
  Globe,
  Volume2,
  Moon,
  Sun,
  Smartphone,
  Info,
  Shield,
  RefreshCw,
  Check,
  Settings as SettingsIcon,
  Sparkles,
} from "lucide-react";
import { Button, Card, LanguageSelector, OfflineIndicator, Modal, Navbar } from "@/components/ui";
import { useLanguage, useOffline } from "@/hooks";
import { storageService } from "@/lib/storage";
import { ttsService } from "@/lib/tts";
import { SupportedLanguage, LanguageOption, AppSettings } from "@/types";

// Language options
const languageOptions: LanguageOption[] = [
  { code: "en", name: "English", nativeName: "English", flag: "🇺🇸" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", flag: "🇮🇳" },
  { code: "mr", name: "Marathi", nativeName: "मराठी", flag: "🇮🇳" },
];

export default function SettingsPage() {
  const { language, setLanguage, t } = useLanguage();
  const { isOnline } = useOffline();
  const isOffline = !isOnline;
  const [mounted, setMounted] = useState(false);

  const [settings, setSettings] = useState<AppSettings>({
    language: "en",
    ttsEnabled: true,
    ttsSpeed: 1,
    highContrast: false,
    fontSize: "normal",
  });
  const [showAbout, setShowAbout] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const [saved, setSaved] = useState(false);

  // Load settings
  useEffect(() => {
    const loadedSettings = storageService.getSettings();
    setSettings(loadedSettings);
    setMounted(true);
  }, []);

  // Save settings
  const saveSettings = (newSettings: Partial<AppSettings>) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    storageService.saveSettings(updated);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  // Handle language change
  const handleLanguageChange = (lang: SupportedLanguage) => {
    setLanguage(lang);
    saveSettings({ language: lang });
  };

  // Test TTS
  const testTTS = () => {
    const testPhrases = {
      en: "Text to speech is working correctly.",
      hi: "टेक्स्ट टू स्पीच सही काम कर रहा है।",
      mr: "टेक्स्ट टू स्पीच योग्यरित्या कार्य करत आहे.",
    };
    ttsService.speak(testPhrases[language], language);
  };

  // Reset all data
  const handleReset = () => {
    if (typeof window !== "undefined") {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-900 via-slate-900 to-slate-800 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-48 -right-48 w-96 h-96 bg-purple-500 rounded-full blur-3xl"
        />
      </div>

      {/* Offline indicator */}
      <AnimatePresence>
        {isOffline && mounted && (
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ type: "spring", damping: 20 }}
            className="fixed top-16 left-0 right-0 z-40"
          >
            <OfflineIndicator />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navbar */}
      <Navbar />

      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto px-4 py-8 text-center"
      >
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="inline-block mb-4"
        >
          <div className="w-16 h-16 bg-linear-to-br from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-2xl">
            <SettingsIcon className="w-8 h-8 text-white" />
          </div>
        </motion.div>
        <h1
          className="text-3xl md:text-4xl font-bold text-white mb-2"
          style={{ fontFamily: "var(--font-orbitron)" }}
        >
          Settings
        </h1>
        <p className="text-white/70">Customize your first aid experience</p>
      </motion.div>

      {/* Main content */}
      <main className="relative max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Saved indicator */}
        <AnimatePresence>
          {saved && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="fixed top-20 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-full flex items-center gap-2 shadow-lg z-50"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.2, 1] }}
                transition={{ duration: 0.3 }}
              >
                <Check className="w-5 h-5" />
              </motion.div>
              <span className="font-semibold">Settings saved</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Language Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-6 bg-white/5 backdrop-blur-sm border-white/10">
            <motion.div
              className="flex items-center gap-3 mb-4"
              whileHover={{ x: 5 }}
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="w-12 h-12 rounded-2xl bg-linear-to-br from-blue-500 to-cyan-600 flex items-center justify-center shadow-lg"
              >
                <Globe className="w-6 h-6 text-white" />
              </motion.div>
              <div>
                <h2 className="font-semibold text-white text-lg">
                  Language
                </h2>
                <p className="text-sm text-white/60">
                  Select your preferred language
                </p>
              </div>
            </motion.div>
            <LanguageSelector
              currentLanguage={language}
              options={languageOptions}
              onSelect={handleLanguageChange}
            />
          </Card>
        </motion.div>

        {/* Audio Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-6 bg-white/5 backdrop-blur-sm border-white/10">
            <motion.div
              className="flex items-center gap-3 mb-4"
              whileHover={{ x: 5 }}
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="w-12 h-12 rounded-2xl bg-linear-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg"
              >
                <Volume2 className="w-6 h-6 text-white" />
              </motion.div>
              <div>
                <h2 className="font-semibold text-white text-lg">
                  Audio Settings
                </h2>
                <p className="text-sm text-white/60">
                  Text-to-speech preferences
                </p>
              </div>
            </motion.div>

          <div className="space-y-4">
            {/* TTS Toggle */}
              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-center justify-between p-4 bg-white/5 rounded-xl"
              >
                <span className="text-white font-medium">
                  Enable Text-to-Speech
                </span>
                <button
                  onClick={() => saveSettings({ ttsEnabled: !settings.ttsEnabled })}
                  className={`relative w-14 h-7 rounded-full transition-colors ${
                    settings.ttsEnabled ? "bg-blue-500" : "bg-white/20"
                  }`}
                >
                  <motion.div
                    className="absolute top-1 w-5 h-5 bg-white rounded-full shadow-md"
                    animate={{ x: settings.ttsEnabled ? 32 : 4 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                </button>
              </motion.div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-slate-700 dark:text-slate-300">
                  Speech Speed
                </span>
                <span className="text-sm text-slate-500">
                  {settings.ttsSpeed}x
                </span>
              </div>
              <input
                type="range"
                min="0.5"
                max="2"
                step="0.25"
                value={settings.ttsSpeed}
                onChange={(e) => saveSettings({ ttsSpeed: parseFloat(e.target.value) })}
                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full appearance-none cursor-pointer"
              />
            </div>

            {/* Test TTS */}
            <Button
              variant="outline"
              size="sm"
              onClick={testTTS}
              disabled={!settings.ttsEnabled}
              className="w-full"
            >
              <Volume2 className="w-4 h-4" />
              Test Voice
            </Button>
          </div>
          </Card>
        </motion.div>

        {/* Display Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-6 bg-white/5 backdrop-blur-sm border-white/10">
            <motion.div
              className="flex items-center gap-3 mb-4"
              whileHover={{ x: 5 }}
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="w-12 h-12 rounded-2xl bg-linear-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg"
              >
                <Sun className="w-6 h-6 text-white" />
              </motion.div>
              <div>
                <h2 className="font-semibold text-white text-lg">
                  Display
                </h2>
                <p className="text-sm text-white/60">
                  Visual preferences
                </p>
              </div>
            </motion.div>

          <div className="space-y-4">
            {/* High Contrast */}
            <div className="flex items-center justify-between">
              <span className="text-slate-700 dark:text-slate-300">
                High Contrast Mode
              </span>
              <button
                onClick={() => saveSettings({ highContrast: !settings.highContrast })}
                className={`w-12 h-6 rounded-full transition-colors ${
                  settings.highContrast ? "bg-blue-500" : "bg-slate-300 dark:bg-slate-700"
                }`}
              >
                <motion.div
                  className="w-5 h-5 bg-white rounded-full shadow-sm"
                  animate={{ x: settings.highContrast ? 26 : 2 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </button>
            </div>

            {/* Font Size */}
            <div>
              <span className="text-slate-700 dark:text-slate-300 block mb-2">
                Text Size
              </span>
              <div className="flex gap-2">
                {(["small", "normal", "large"] as const).map((size) => (
                  <button
                    key={size}
                    onClick={() => saveSettings({ fontSize: size })}
                    className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                      settings.fontSize === size
                        ? "bg-blue-500 text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {size.charAt(0).toUpperCase() + size.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
          </Card>
        </motion.div>

        {/* App Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="p-6 bg-white/5 backdrop-blur-sm border-white/10">
            <motion.div
              className="flex items-center gap-3 mb-4"
              whileHover={{ x: 5 }}
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="w-12 h-12 rounded-2xl bg-linear-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg"
              >
                <Smartphone className="w-6 h-6 text-white" />
              </motion.div>
              <div>
                <h2 className="font-semibold text-white text-lg">
                  App Info
                </h2>
                <p className="text-sm text-white/60">
                  First Aid Help v1.0.0
                </p>
              </div>
            </motion.div>

          <div className="space-y-3">
            <Button
              variant="ghost"
              className="w-full justify-start"
              onClick={() => setShowAbout(true)}
            >
              <Info className="w-5 h-5" />
              About This App
            </Button>

            <Button
              variant="ghost"
              className="w-full justify-start"
              onClick={() => {
                const win = window.open("/manifest.json", "_blank", "noopener,noreferrer");
                if (!win) alert('Popup blocked. Please allow popups.');
              }}
            >
              <Shield className="w-5 h-5" />
              Privacy Policy
            </Button>

            <Button
              variant="ghost"
              className="w-full justify-start text-red-600"
              onClick={() => setShowReset(true)}
            >
              <RefreshCw className="w-5 h-5" />
              Reset All Data
            </Button>
          </div>
          </Card>
        </motion.div>
      </main>
      {/* About Modal */}
      <Modal isOpen={showAbout} onClose={() => setShowAbout(false)} title="About">
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-4xl mb-4"
          >
            🏥
          </motion.div>
          <div
            className="text-3xl font-bold text-blue-500 mb-4"
            style={{ fontFamily: "var(--font-orbitron)" }}
          >
            First Aid Help
          </div>
          <p className="text-white/60 mb-4">
            Version 1.0.0
          </p>
          <p className="text-white/50 text-sm mb-6">
            An offline-first first-aid assistance app designed to provide 
            critical emergency guidance when internet access is unavailable.
          </p>
          <p className="text-white/40 text-xs">
            © 2024 First Aid Help. All rights reserved.
          </p>
        </div>
      </Modal>

      {/* Reset Confirmation Modal */}
      <Modal
        isOpen={showReset}
        onClose={() => setShowReset(false)}
        title="Reset All Data"
      >
        <div className="text-center">
          <p className="text-white/60 mb-6">
            This will delete all your saved contacts, settings, and preferences.
            This action cannot be undone.
          </p>
          <div className="flex gap-4 justify-center">
            <Button variant="ghost" onClick={() => setShowReset(false)}>
              Cancel
            </Button>
            <Button variant="emergency" onClick={handleReset}>
              Reset Everything
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
  