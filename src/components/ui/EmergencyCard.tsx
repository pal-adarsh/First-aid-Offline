'use client';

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
        'relative w-full aspect-square md:aspect-auto md:h-64',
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
        mb-3 md:mb-4 
        transform group-hover:scale-110 
        transition-transform duration-500 ease-out
      ">
        <div className="
          w-16 h-16 
          sm:w-18 sm:h-18 
          md:w-32 md:h-32
          bg-white/20 backdrop-blur-md 
          rounded-2xl md:rounded-4xl
          flex items-center justify-center 
          shadow-inner 
          border border-white/30
        ">
          <Icon className="w-10 h-10 sm:w-12 sm:h-12 md:w-20 md:h-20 text-white drop-shadow-2xl transition-all group-hover:rotate-12" />
        </div>
      </div>

      
      {/* Text Content */}
      <div className="relative z-10 text-center">
        <h3 className="text-white font-black text-xl md:text-2xl uppercase tracking-tighter font-orbitron drop-shadow-lg mb-1">
          {emergency.title}
        </h3>
        <p className="text-white/80 font-rajdhani text-xs md:text-sm font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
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
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8 p-4">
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
