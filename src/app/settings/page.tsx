/**
 * Settings Page
 *
 * App settings including language, theme, and preferences.
 * All settings stored locally.
 */

"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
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
} from "lucide-react";
import { Button, Card, LanguageSelector, OfflineIndicator, Modal } from "@/components/ui";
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
  const isOffline = useOffline();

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
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Offline indicator */}
      {isOffline && (
        <div className="fixed top-0 left-0 right-0 z-50">
          <OfflineIndicator />
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline">{t.common.back}</span>
            </motion.button>
          </Link>

          <h1
            className="text-xl font-bold text-slate-900 dark:text-white"
            style={{ fontFamily: "var(--font-orbitron)" }}
          >
            {t.common.settings}
          </h1>

          <div className="w-10" /> {/* Spacer for centering */}
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Saved indicator */}
        {saved && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 bg-green-500 text-white px-4 py-2 rounded-full flex items-center gap-2 shadow-lg z-50"
          >
            <Check className="w-4 h-4" />
            Settings saved
          </motion.div>
        )}

        {/* Language Settings */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
              <Globe className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900 dark:text-white">
                Language
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Select your preferred language
              </p>
            </div>
          </div>
          <LanguageSelector
            currentLanguage={language}
            options={languageOptions}
            onSelect={handleLanguageChange}
          />
        </Card>

        {/* Audio Settings */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-900 flex items-center justify-center">
              <Volume2 className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900 dark:text-white">
                Audio Settings
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Text-to-speech preferences
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {/* TTS Toggle */}
            <div className="flex items-center justify-between">
              <span className="text-slate-700 dark:text-slate-300">
                Enable Text-to-Speech
              </span>
              <button
                onClick={() => saveSettings({ ttsEnabled: !settings.ttsEnabled })}
                className={`w-12 h-6 rounded-full transition-colors ${
                  settings.ttsEnabled ? "bg-blue-500" : "bg-slate-300 dark:bg-slate-700"
                }`}
              >
                <motion.div
                  className="w-5 h-5 bg-white rounded-full shadow-sm"
                  animate={{ x: settings.ttsEnabled ? 26 : 2 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </button>
            </div>

            {/* TTS Speed */}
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

        {/* Display Settings */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900 flex items-center justify-center">
              <Sun className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900 dark:text-white">
                Display
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Visual preferences
              </p>
            </div>
          </div>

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

        {/* App Info */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-green-100 dark:bg-green-900 flex items-center justify-center">
              <Smartphone className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900 dark:text-white">
                App Info
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                First Aid Help v1.0.0
              </p>
            </div>
          </div>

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
              onClick={() => window.open("/manifest.json", "_blank")}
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
      </main>

      {/* About Modal */}
      <Modal isOpen={showAbout} onClose={() => setShowAbout(false)} title="About">
        <div className="text-center">
          <div
            className="text-3xl font-bold text-blue-600 mb-4"
            style={{ fontFamily: "var(--font-orbitron)" }}
          >
            First Aid Help
          </div>
          <p className="text-slate-600 dark:text-slate-400 mb-4">
            Version 1.0.0
          </p>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
            An offline-first first-aid assistance app designed to provide 
            critical emergency guidance when internet access is unavailable.
          </p>
          <p className="text-slate-400 text-xs">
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
          <p className="text-slate-600 dark:text-slate-400 mb-6">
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
