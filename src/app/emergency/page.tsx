/**
 * Emergency Selection Page
 *
 * Displays all emergency categories for quick selection.
 * Designed for panic situations with large touch targets.
 */

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Phone, AlertTriangle } from "lucide-react";
import { EmergencyCategoryGrid, OfflineIndicator, Button } from "@/components/ui";
import { useLanguage, useOffline } from "@/hooks";
import { emergencyData } from "@/data/emergencies";
import { EmergencyCategory, EmergencyData } from "@/types";

export default function EmergencyPage() {
  const { t } = useLanguage();
  const isOffline = useOffline();
  const [selectedCategory, setSelectedCategory] = useState<EmergencyCategory | null>(null);

  // Get emergency data array
  const emergencyArray: EmergencyData[] = Object.values(emergencyData);

  // Handle emergency selection
  const handleEmergencySelect = (id: string) => {
    setSelectedCategory(id as EmergencyCategory);
    // Navigate after brief feedback
    window.location.href = `/emergency/${id}`;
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
            className="fixed top-0 left-0 right-0 z-50"
          >
            <OfflineIndicator />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 text-white/80 hover:text-white"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline">{t.common.back}</span>
            </motion.button>
          </Link>

          <h1
            className="text-xl font-bold text-white"
            style={{ fontFamily: "var(--font-orbitron)" }}
          >
            {t.emergency.selectEmergency}
          </h1>

          {/* Emergency call button */}
          <a href="tel:112">
            <Button variant="emergency" size="sm">
              <Phone className="w-4 h-4" />
              <span className="hidden sm:inline">112</span>
            </Button>
          </a>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Warning banner */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 p-4 bg-amber-500/20 border border-amber-500/50 rounded-xl flex items-start gap-3"
        >
          <AlertTriangle className="w-6 h-6 text-amber-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-amber-200 font-semibold">{t.common.emergency}: 112</p>
            <p className="text-amber-200/80 text-sm">
              {t.emergency.callEmergency}
            </p>
          </div>
        </motion.div>

        {/* Instructions */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center text-slate-400 mb-8 text-lg"
        >
          {t.emergency.tapToSelect}
        </motion.p>

        {/* Emergency categories grid */}
        <EmergencyCategoryGrid
          emergencies={emergencyArray}
          onSelect={handleEmergencySelect}
          selectedId={selectedCategory}
        />

        {/* Quick actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 flex flex-wrap justify-center gap-4"
        >
          <Link href="/contacts">
            <Button variant="outline" className="text-white border-white/30">
              {t.contacts.title}
            </Button>
          </Link>
          <a href="tel:102">
            <Button variant="ghost" className="text-white">
              🚑 {t.common.ambulance}: 102
            </Button>
          </a>
          <a href="tel:100">
            <Button variant="ghost" className="text-white">
              🚔 {t.common.police}: 100
            </Button>
          </a>
        </motion.div>
      </main>
    </div>
  );
}
