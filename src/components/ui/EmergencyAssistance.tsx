/**
 * Emergency Assistance Component
 * 
 * Provides a floating emergency button that opens a panel with critical 
 * emergency numbers and instructions.
 * 
 * Design Philosophy:
 * - High visibility for panic situations (pulsing red button)
 * - Calm, structured information in the panel
 * - Offline-first (tel: links work without data)
 * - Accessible touch targets
 */

'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion, Variants } from 'framer-motion';
import { 
  Ambulance, 
  Phone, 
  ShieldAlert, 
  Flame, 
  AlertCircle,
  X,
  HeartPulse,
  Info,
  LifeBuoy,
  Zap,
  MapPin,
  Copy,
  Check
} from 'lucide-react';
import { Modal } from './Modal';
import { clsx } from 'clsx';
import { useLocation } from '@/hooks';

interface ServiceProps {
  name: string;
  number: string;
  icon: React.ElementType;
  className?: string;
  type?: 'medical' | 'police' | 'fire' | 'mental-health' | 'danger';
}

const typeStyles: Record<string, string> = {
  medical: 'border-red-100 dark:border-red-900/40 bg-red-50/50 dark:bg-red-950/20 text-red-600 dark:text-red-400',
  police: 'border-blue-100 dark:border-blue-900/40 bg-blue-50/50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400',
  fire: 'border-orange-100 dark:border-orange-900/40 bg-orange-50/50 dark:bg-orange-950/20 text-orange-600 dark:text-orange-400',
  'mental-health': 'border-purple-100 dark:border-purple-900/40 bg-purple-50/50 dark:bg-purple-950/20 text-purple-600 dark:text-purple-400',
  danger: 'border-amber-100 dark:border-amber-900/40 bg-amber-50/50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400',
};

const EmergencyService = ({ name, number, icon: Icon, className, type = 'medical' }: ServiceProps) => (
  <motion.div 
    variants={{
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0 }
    }}
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    className={clsx(
      "flex flex-col sm:flex-row items-center justify-between p-4 rounded-2xl border transition-all duration-300 shadow-sm",
      typeStyles[type] || typeStyles.medical,
      className
    )}
  >
    <div className="flex items-center gap-4 mb-4 sm:mb-0 w-full sm:w-auto">
      <div className="p-3 bg-white dark:bg-slate-800 rounded-xl shadow-sm shrink-0">
        <Icon className="w-6 h-6" />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-rajdhani font-bold text-lg leading-tight uppercase tracking-wider truncate">
          {name}
        </h4>
        <p className="font-orbitron text-xl font-black tracking-tight">
          {number}
        </p>
      </div>
    </div>
    <a
      href={`tel:${number.replace(/\D/g, '')}`}
      className={clsx(
        "flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-bold uppercase tracking-widest transition-all w-full sm:w-auto",
        "bg-(--color-emergency) hover:bg-(--color-emergency-dark) text-white shadow-md active:scale-95",
        "font-rajdhani"
      )}
    >
      <Phone className="w-4 h-4 fill-current" />
      Call Now
    </a>
  </motion.div>
);

export function EmergencyAssistance() {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { location, getLocation, isSharing } = useLocation();

  useEffect(() => {
    if (isOpen) {
      getLocation();
    }
  }, [isOpen, getLocation]);

  const copyCoords = () => {
    if (location) {
      const text = `${location.latitude.toFixed(6)}, ${location.longitude.toFixed(6)}`;
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Enhanced pulse animation for maximum visibility
  const pulseVariants: Variants = {
    pulse: {
      scale: [1, 1.15, 1],
      boxShadow: [
        "0 0 0 0 rgba(239, 68, 68, 0.7)",
        "0 0 0 20px rgba(239, 68, 68, 0)",
        "0 0 0 0 rgba(239, 68, 68, 0)"
      ],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut" as const
      }
    }
  };

  const listVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <>
      {/* Floating Emergency Button - Enhanced Visibility */}
      <motion.button
        onClick={() => setIsOpen(true)}
        initial={{ opacity: 0, y: 100, scale: 0.3 }}
        animate={!shouldReduceMotion ? "pulse" : { opacity: 1, y: 0, scale: 1 }}
        variants={pulseVariants}
        whileHover={{ scale: 1.2 }}
        whileTap={{ scale: 0.85 }}
        className={clsx(
          "fixed bottom-6 right-6 w-16 h-16 sm:w-20 sm:h-20 rounded-full",
          "bg-red-600 hover:bg-red-700 active:bg-red-800 text-white shadow-2xl flex items-center justify-center",
          "border-4 border-white dark:border-white/90",
          "focus:outline-none focus:ring-4 focus:ring-red-400/70",
          "transition-all duration-200 cursor-pointer",
          "backdrop-blur-sm"
        )}
        style={{
          zIndex: 9999,
          willChange: 'transform',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden'
        }}
        aria-label="Emergency Assistance"
        title="Emergency Assistance - Click for help"
      >
        <Ambulance className="w-8 h-8 sm:w-10 sm:h-10 drop-shadow-lg" />
      </motion.button>

      {/* Emergency Assistance Panel */}
      <Modal 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)}
        size="lg"
      >
        <div className="p-0 overflow-hidden bg-white dark:bg-slate-800">
          {/* Header */}
          <div className="bg-(--color-emergency) p-6 text-white flex justify-between items-center relative overflow-hidden">
            <motion.div 
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="flex items-center gap-4 relative z-10"
            >
              <Ambulance className="w-8 h-8" />
              <h2 className="font-orbitron text-2xl font-black uppercase tracking-tighter">
                Emergency Assistance
              </h2>
            </motion.div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-white/20 rounded-full transition-colors relative z-10"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 pointer-events-none" />
          </div>

          <div className="p-6 max-h-[75vh] overflow-y-auto custom-scrollbar">
            {/* Location Section */}
            {location && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-6 p-4 bg-slate-100 dark:bg-slate-700/50 rounded-2xl border border-slate-200 dark:border-slate-600 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-lg">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-rajdhani font-bold text-sm uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      Your Coordinates
                    </h5>
                    <p className="font-orbitron text-sm font-bold text-slate-700 dark:text-slate-200">
                      {location.latitude.toFixed(6)}, {location.longitude.toFixed(6)}
                    </p>
                  </div>
                </div>
                <button
                  onClick={copyCoords}
                  className="p-2.5 bg-white dark:bg-slate-600 rounded-xl shadow-sm hover:shadow-md transition-all active:scale-90"
                  title="Copy location"
                >
                  {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5 text-slate-500 dark:text-slate-300" />}
                </button>
              </motion.div>
            )}

            {/* Local Services Section */}
            <motion.div 
              variants={listVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 gap-3 mb-8"
            >
              <EmergencyService 
                name="Local Emergency" 
                number="108" 
                icon={ShieldAlert} 
                type="medical"
                className="ring-2 ring-red-500/20"
              />
              <EmergencyService name="Poison Control" number="1800116117" icon={Zap} type="medical" />
              <EmergencyService name="Suicide Prevention" number="9152987821" icon={HeartPulse} type="mental-health" />
              <EmergencyService name="Fire Department" number="101" icon={Flame} type="fire" />
              <EmergencyService name="Police" number="100" icon={ShieldAlert} type="police" />
              <EmergencyService name="Mental Health Crisis" number="080-4611-0007" icon={LifeBuoy} type="mental-health" />
            </motion.div>

            {/* Emergency Instructions Section */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="bg-slate-50 dark:bg-slate-700/30 p-6 rounded-3xl border border-slate-200 dark:border-slate-700"
            >
              <div className="flex items-center gap-2 mb-4">
                <Info className="w-5 h-5 text-blue-500" />
                <h3 className="font-orbitron text-lg font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wide">
                  Emergency Steps
                </h3>
              </div>
              <ul className="space-y-4 font-rajdhani text-lg text-slate-700 dark:text-slate-300">
                {[
                  "Stay calm and assess the situation",
                  "Call emergency services if needed",
                  "Provide clear location info",
                  "Describe the emergency clearly",
                  "Follow dispatcher instructions",
                  "Provide first aid if it's safe",
                  "Stay on line until help arrives"
                ].map((step, i) => (
                  <li key={i} className="flex gap-4 items-start">
                    <span className="shrink-0 w-7 h-7 bg-white dark:bg-slate-600 border border-slate-200 dark:border-slate-500 rounded-full flex items-center justify-center text-xs font-bold shadow-sm">
                      {i + 1}
                    </span>
                    <span className="leading-tight pt-0.5">{step}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Highlighted Warning Note */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-8 p-6 bg-red-50 dark:bg-red-900/20 border-l-4 border-(--color-emergency) rounded-r-2xl"
            >
              <div className="flex gap-4 items-center">
                <AlertCircle className="w-8 h-8 text-(--color-emergency) shrink-0" />
                <p className="font-rajdhani text-lg font-bold text-red-900 dark:text-red-200 leading-tight">
                  For immediate life-threatening emergencies, call your local emergency number.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </Modal>
    </>
  );
}
