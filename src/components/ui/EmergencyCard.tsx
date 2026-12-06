'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { EmergencyData } from '@/types';
import { getEmergencyIcon } from '@/data/emergencies';

interface EmergencyCategoryCardProps {
  emergency: EmergencyData;
  onClick: () => void;
  delay?: number;
}

export function EmergencyCategoryCard({
  emergency,
  onClick,
  delay = 0,
}: EmergencyCategoryCardProps) {
  const Icon = getEmergencyIcon(emergency.id);
  const severityColors = {
    low: 'from-blue-400 to-blue-600 border-blue-400/50 shadow-blue-500/20',
    medium: 'from-amber-400 to-amber-600 border-amber-400/50 shadow-amber-500/20',
    high: 'from-orange-500 to-orange-700 border-orange-500/50 shadow-orange-600/20',
    critical: 'from-red-500 to-red-700 border-red-500/50 shadow-red-600/20',
  };
  
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.05, y: -8 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={clsx(
        'relative w-full aspect-square md:aspect-auto md:h-56',
        'rounded-3xl overflow-hidden border-2',
        'bg-linear-to-br transition-all duration-300',
        severityColors[emergency.severity],
        'shadow-2xl group flex flex-col items-center justify-center p-6'
      )}
    >
      {/* Dynamic Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full -mr-16 -mt-16 blur-2xl" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-black rounded-full -ml-12 -mb-12 blur-2xl" />
      </div>

      {/* Icon Area */}
      <div className="
        relative z-10 
        mb-2 md:mb-3 
        transform group-hover:scale-110 
        transition-transform duration-500 ease-out
      ">
        <div className="
          w-14 h-14 
          sm:w-16 sm:h-16 
          md:w-24 md:h-24
          bg-white/20 backdrop-blur-md 
          rounded-2xl md:rounded-3xl
          flex items-center justify-center 
          shadow-inner 
          border border-white/30
        ">
          {React.createElement(Icon, {
            className: "w-8 h-8 sm:w-10 sm:h-10 md:w-14 md:h-14 text-white drop-shadow-2xl transition-all group-hover:rotate-12",
          })}
        </div>
      </div>

      
      {/* Text Content */}
      <div className="relative z-10 text-center">
        <h3 className="text-white font-black text-lg md:text-xl uppercase tracking-tighter font-orbitron drop-shadow-lg mb-1">
          {emergency.title}
        </h3>
        <p className="text-white/80 font-rajdhani text-[10px] md:text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Tap for Guide
        </p>
      </div>
      
      {/* Critical Pulse */}
      {emergency.severity === 'critical' && (
        <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full border border-white/30">
          <span className="w-2 h-2 bg-white rounded-full animate-ping" />
          <span className="text-[10px] font-black text-white uppercase tracking-widest font-orbitron">
            Priority
          </span>
        </div>
      )}
    </motion.button>
  );
}

/**
 * Emergency Category Grid
 */
interface EmergencyCategoryGridProps {
  emergencies: EmergencyData[];
  onSelect: (id: string) => void;
  selectedId?: string | null;
}

export function EmergencyCategoryGrid({
  emergencies,
  onSelect,
  selectedId,
}: EmergencyCategoryGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 p-4">
      {emergencies.map((emergency, index) => (
        <EmergencyCategoryCard
          key={emergency.id}
          emergency={emergency}
          onClick={() => onSelect(emergency.id)}
          delay={index * 0.05}
        />
      ))}
    </div>
  );
}
