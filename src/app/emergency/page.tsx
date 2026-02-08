/**
 * Emergency Selection Page (Enhanced)
 *
 * Displays all emergency categories for quick selection.
 * Designed for panic situations with large touch targets and animations.
 */

"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Phone, AlertTriangle, Activity, Zap } from "lucide-react";
import { EmergencyCategoryGrid, OfflineIndicator, Button, Navbar, ScrollToTop } from "@/components/ui";
import { useLanguage, useOffline } from "@/hooks";
import { emergencyData } from "@/data/emergencies";
import { EmergencyCategory, EmergencyData } from "@/types";

export default function EmergencyPage() {
  const { t } = useLanguage();
  const { isOnline } = useOffline();
  const isOffline = !isOnline;
  const [selectedCategory, setSelectedCategory] = useState<EmergencyCategory | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Get emergency data array
  const emergencyArray: EmergencyData[] = Object.values(emergencyData);

  // Handle emergency selection
  const handleEmergencySelect = (id: string) => {
    setSelectedCategory(id as EmergencyCategory);
    // Navigate after brief feedback
    setTimeout(() => {
      window.location.href = `/emergency/${id}`;
    }, 200);
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-900 via-slate-900 to-slate-800 relative overflow-hidden">
      {/* Animated background orbs */}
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
          className="absolute -top-48 -left-48 w-96 h-96 bg-red-500 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.05, 0.08, 0.05],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-48 -right-48 w-96 h-96 bg-orange-500 rounded-full blur-3xl"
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

      {/* Main content */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 20,
              delay: 0.1,
            }}
            className="inline-block mb-6"
          >
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-20 h-20 bg-linear-to-br from-red-500 to-orange-600 rounded-3xl flex items-center justify-center shadow-2xl"
            >
              <AlertTriangle className="w-10 h-10 text-white" />
            </motion.div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-orbitron)" }}
          >
            Emergency Scenarios
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-white/70 mb-8 max-w-2xl mx-auto"
          >
            Select an emergency type for step-by-step guidance
          </motion.p>
        </motion.div>

        {/* Warning banner */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-12 max-w-4xl mx-auto"
        >
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="relative overflow-hidden p-6 bg-linear-to-br from-amber-500/20 via-orange-500/15 to-red-500/20 backdrop-blur-sm border-2 border-amber-500/50 rounded-2xl shadow-xl"
          >
            <div className="absolute top-0 left-0 right-0 h-2 bg-linear-to-r from-amber-500 via-orange-500 to-red-500" />
            
            <div className="flex items-start gap-4">
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, -10, 10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                <AlertTriangle className="w-8 h-8 text-amber-400 shrink-0" />
              </motion.div>
              
              <div className="flex-1">
                <p className="text-amber-200 font-bold text-lg mb-2">
                  Life-Threatening Emergency?
                </p>
                <p className="text-amber-200/90 text-base mb-4">
                  Always call emergency services first (112) in serious situations. This app provides guidance while help is on the way.
                </p>
                
                <a href="tel:112">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center gap-3 px-6 py-3 bg-red-600 hover:bg-red-700 rounded-xl border-2 border-red-400 text-white font-bold shadow-lg transition-colors"
                  >
                    <Phone className="w-5 h-5" />
                    <span>Call Emergency: 112</span>
                  </motion.div>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Emergency categories grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <EmergencyCategoryGrid
            emergencies={emergencyArray}
            onSelect={handleEmergencySelect}
            selectedId={selectedCategory}
          />
        </motion.div>

        {/* Quick actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-16 max-w-4xl mx-auto"
        >
          <h2 className="text-xl font-bold text-white mb-6 text-center" style={{ fontFamily: "var(--font-orbitron)" }}>
            Quick Access
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link href="/contacts">
              <motion.div
                whileHover={{ scale: 1.03, y: -5 }}
                whileTap={{ scale: 0.98 }}
                className="p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl text-center hover:bg-white/10 transition-all group"
              >
                <Phone className="w-8 h-8 text-green-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <p className="text-white font-semibold">Emergency Contacts</p>
                <p className="text-white/60 text-sm">Quick dial saved contacts</p>
              </motion.div>
            </Link>

            <a href="tel:102">
              <motion.div
                whileHover={{ scale: 1.03, y: -5 }}
                whileTap={{ scale: 0.98 }}
                className="p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl text-center hover:bg-white/10 transition-all group"
              >
                <Activity className="w-8 h-8 text-blue-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <p className="text-white font-semibold">Ambulance: 102</p>
                <p className="text-white/60 text-sm">Medical emergency</p>
              </motion.div>
            </a>

            <a href="tel:100">
              <motion.div
                whileHover={{ scale: 1.03, y: -5 }}
                whileTap={{ scale: 0.98 }}
                className="p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl text-center hover:bg-white/10 transition-all group"
              >
                <Zap className="w-8 h-8 text-amber-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <p className="text-white font-semibold">Police: 100</p>
                <p className="text-white/60 text-sm">Security emergency</p>
              </motion.div>
            </a>
          </div>
        </motion.div>
      </main>

      {/* Scroll to Top */}
      <ScrollToTop />
    </div>
  );
}
