/**
 * Emergency Category Card Component
 * 
 * Large, tappable cards for selecting emergency types.
 * Designed for panic situations with:
 * - Large touch targets
 * - High contrast icons
 * - Clear labels
 */

'use client';

import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { EmergencyData } from '@/types';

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
  const severityColors = {
    low: 'from-blue-400 to-blue-500',
    medium: 'from-amber-400 to-amber-500',
    high: 'from-orange-500 to-orange-600',
    critical: 'from-red-500 to-red-600',
  };
  
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, type: 'spring', stiffness: 300, damping: 20 }}
      whileHover={{ scale: 1.03, y: -4 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={clsx(
        'relative w-full aspect-square',
        'rounded-2xl overflow-hidden',
        'bg-gradient-to-br',
        severityColors[emergency.severity],
        'shadow-lg hover:shadow-xl',
        'transition-shadow duration-300',
        'focus:outline-none focus-visible:ring-4 focus-visible:ring-white/50',
        'group'
      )}
    >
      {/* Icon */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-6xl md:text-7xl filter drop-shadow-lg group-hover:scale-110 transition-transform duration-300">
          {emergency.icon}
        </span>
      </div>
      
      {/* Title */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
        <h3 className="text-white font-bold text-lg md:text-xl text-center drop-shadow-md">
          {emergency.title}
        </h3>
      </div>
      
      {/* Severity indicator */}
      {emergency.severity === 'critical' && (
        <div className="absolute top-2 right-2">
          <span className="bg-white/20 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full font-semibold">
            CRITICAL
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
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
      {emergencies.map((emergency, index) => (
        <EmergencyCategoryCard
          key={emergency.id}
          emergency={emergency}
          onClick={() => onSelect(emergency.id)}
          delay={index * 0.1}
        />
      ))}
    </div>
  );
}
