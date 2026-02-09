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
  Check,
  ChevronRight,
  Siren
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
  medical: 'from-red-50 to-white dark:from-red-950/30 dark:to-slate-800 border-red-100 dark:border-red-900/50 text-red-700 dark:text-red-400',
  police: 'from-blue-50 to-white dark:from-blue-950/30 dark:to-slate-800 border-blue-100 dark:border-blue-900/50 text-blue-700 dark:text-blue-400',
  fire: 'from-orange-50 to-white dark:from-orange-950/30 dark:to-slate-800 border-orange-100 dark:border-orange-900/50 text-orange-700 dark:text-orange-400',
  'mental-health': 'from-purple-50 to-white dark:from-purple-950/30 dark:to-slate-800 border-purple-100 dark:border-purple-900/50 text-purple-700 dark:text-purple-400',
  danger: 'from-amber-50 to-white dark:from-amber-950/30 dark:to-slate-800 border-amber-100 dark:border-amber-900/50 text-amber-700 dark:text-amber-400',
};

const iconStyles: Record<string, string> = {
  medical: 'bg-red-100 text-red-600 dark:bg-red-900/50 dark:text-red-300',
  police: 'bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-300',
  fire: 'bg-orange-100 text-orange-600 dark:bg-orange-900/50 dark:text-orange-300',
  'mental-health': 'bg-purple-100 text-purple-600 dark:bg-purple-900/50 dark:text-purple-300',
  danger: 'bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-300',
};

const EmergencyService = ({ name, number, icon: Icon, className, type = 'medical' }: ServiceProps) => (
  <motion.div 
    variants={{
      hidden: { opacity: 0, y: 10, scale: 0.98 },
      visible: { opacity: 1, y: 0, scale: 1 }
    }}
    whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
    whileTap={{ scale: 0.98 }}
    className={clsx(
      "group relative flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 shadow-sm hover:shadow-md bg-gradient-to-br",
      typeStyles[type] || typeStyles.medical,
      className
    )}
  >
    <div className="flex items-center gap-4">
      <div className={clsx("p-3 rounded-xl shadow-inner", iconStyles[type] || iconStyles.medical)}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <h4 className="font-rajdhani font-bold text-sm uppercase tracking-wider opacity-70 mb-0.5">
          {name}
        </h4>
        <p className="font-orbitron text-2xl font-black tracking-tight leading-none">
          {number}
        </p>
      </div>
    </div>
    
    <a
      href={`tel:${number.replace(/\D/g, '')}`}
      className={clsx(
        "flex items-center justify-center w-12 h-12 rounded-full transition-all",
        "bg-white dark:bg-slate-700 shadow-sm group-hover:bg-slate-900 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-slate-900",
      )}
      aria-label={`Call ${name}`}
    >
      <Phone className="w-5 h-5 fill-current" />
    </a>
  </motion.div>
);

export function EmergencyAssistance() {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { location, getLocation } = useLocation();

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

  const listVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.1 }
    }
  };

  return (
    <>
      {/* Floating Emergency Button - Radar Effect */}
      <div className="fixed bottom-6 right-6 z-[9999]">
        {/* Radar Rings */}
        {!shouldReduceMotion && (
          <>
            <motion.div 
              animate={{ scale: [1, 2], opacity: [0.5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
              className="absolute inset-0 bg-red-500 rounded-full"
            />
            <motion.div 
              animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
              className="absolute inset-0 bg-red-500 rounded-full"
            />
          </>
        )}
        
        <motion.button
          onClick={() => setIsOpen(true)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className={clsx(
            "relative w-16 h-16 sm:w-20 sm:h-20 rounded-full",
            "bg-gradient-to-br from-red-500 to-rose-700 text-white",
            "shadow-xl shadow-red-900/40 flex items-center justify-center",
            "border-4 border-white dark:border-slate-800 ring-2 ring-red-500/50",
            "transition-all duration-200 cursor-pointer"
          )}
          aria-label="Emergency Assistance"
        >
          <Ambulance className="w-8 h-8 sm:w-9 sm:h-9 drop-shadow-md" />
        </motion.button>
      </div>

      {/* Emergency Panel */}
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} size="xl">
        <div className="bg-white dark:bg-slate-900 overflow-hidden flex flex-col max-h-[85vh]">
          
          {/* Header - Medical Dashboard Style */}
          <div className="relative bg-slate-900 text-white p-6 shrink-0 overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
            <div className="absolute top-0 right-0 p-32 bg-red-600/20 blur-[60px] rounded-full pointer-events-none" />
            
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                 <div className="p-2 bg-red-600 rounded-lg">
                    <Siren className="w-6 h-6 animate-pulse" />
                 </div>
                 <div>
                    <h2 className="font-orbitron text-xl font-bold uppercase tracking-wider leading-none mb-1">
                      Emergency Mode
                    </h2>
                    <p className="text-slate-400 text-xs font-rajdhani uppercase tracking-widest">
                      System Active • {new Date().toLocaleTimeString()}
                    </p>
                 </div>
              </div>
              
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors backdrop-blur-sm"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-6 space-y-6">
            
            {/* Location Module */}
            {location && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 p-1"
              >
                <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-ping absolute inset-0 opacity-75" />
                      <div className="w-3 h-3 bg-green-500 rounded-full relative border-2 border-white dark:border-slate-800" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
                        Current Location
                      </h5>
                      <div className="font-mono text-sm sm:text-base font-bold text-slate-800 dark:text-slate-200 tabular-nums">
                        {location.latitude.toFixed(6)}° N, {location.longitude.toFixed(6)}° E
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={copyCoords}
                    className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-lg text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </motion.div>
            )}

            {/* Quick Dial Grid */}
            <div>
               <h3 className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">
                 <Zap className="w-4 h-4 text-amber-500" />
                 Quick Dial
               </h3>
               <motion.div 
                 variants={listVariants}
                 initial="hidden"
                 animate="visible"
                 className="grid grid-cols-1 md:grid-cols-2 gap-3"
               >
                 <EmergencyService name="Ambulance" number="108" icon={Ambulance} type="medical" className="md:col-span-2" />
                 <EmergencyService name="Police" number="100" icon={ShieldAlert} type="police" />
                 <EmergencyService name="Fire" number="101" icon={Flame} type="fire" />
                 <EmergencyService name="Poison Control" number="1800-11-6117" icon={ShieldAlert} type="danger" />
                 <EmergencyService name="Suicide Prevention" number="9152-987-821" icon={LifeBuoy} type="mental-health" />
               </motion.div>
            </div>

            {/* Emergency Protocol - Stepper UI */}
            <div className="pt-2">
               <h3 className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">
                 <Info className="w-4 h-4 text-blue-500" />
                 Action Protocol
               </h3>
               
               <div className="bg-slate-50 dark:bg-slate-800/30 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 relative overflow-hidden">
                 <div className="absolute top-0 left-9 bottom-0 w-px bg-slate-200 dark:bg-slate-700" />
                 
                 <div className="space-y-6 relative z-10">
                   {[
                     "Stay calm. Assess safety.",
                     "Call relevant emergency service.",
                     "Share location coordinates above.",
                     "Do not hang up until instructed."
                   ].map((step, i) => (
                     <div key={i} className="flex gap-4 items-center">
                       <div className="w-7 h-7 rounded-full bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 flex items-center justify-center shrink-0 text-xs font-bold text-slate-500 shadow-sm z-10">
                         {i + 1}
                       </div>
                       <p className="font-rajdhani font-medium text-lg text-slate-700 dark:text-slate-300">
                         {step}
                       </p>
                     </div>
                   ))}
                 </div>
               </div>
            </div>

            {/* Disclaimer */}
            <div className="p-4 bg-red-50 dark:bg-red-950/20 rounded-xl border border-red-100 dark:border-red-900/30 flex gap-3">
               <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
               <p className="text-xs text-red-800 dark:text-red-200 leading-relaxed">
                 <span className="font-bold">Disclaimer:</span> This app is a tool. In life-threatening situations, prioritize calling local authorities immediately over using app features.
               </p>
            </div>
          
          </div>
        </div>
      </Modal>
    </>
  );
}