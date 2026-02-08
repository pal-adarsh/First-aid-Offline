/**
 * Audio Controls Component
 * 
 * Controls for Text-to-Speech functionality.
 * Provides play/pause/stop buttons and visual feedback.
 */

'use client';

import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { Play, Pause, Square, Volume2, VolumeX } from 'lucide-react';

interface AudioControlsProps {
  isPlaying: boolean;
  isPaused: boolean;
  isSupported: boolean;
  onPlay: () => void;
  onPause: () => void;
  onStop: () => void;
  size?: 'sm' | 'md' | 'lg';
  showLabels?: boolean;
}

const sizeStyles = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-base',
  lg: 'h-12 px-6 text-lg',
};

const iconSizes = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
};

export function AudioControls({
  isPlaying,
  isPaused,
  isSupported,
  onPlay,
  onPause,
  onStop,
  size = 'md',
  showLabels = true,
}: AudioControlsProps) {
  if (!isSupported) {
    return (
      <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-500">
        <VolumeX className={iconSizes[size]} />
        <span className="text-sm">Audio not supported</span>
      </div>
    );
  }
  
  return (
    <div className="flex items-center gap-2">
      {/* Play/Pause Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={isPlaying && !isPaused ? onPause : onPlay}
        className={clsx(
          'inline-flex items-center gap-2 rounded-xl font-semibold',
          'transition-colors duration-200',
          'focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/50',
          isPlaying
            ? 'bg-amber-500 hover:bg-amber-600 text-white'
            : 'bg-blue-500 hover:bg-blue-600 text-white',
          sizeStyles[size]
        )}
      >
        {isPlaying && !isPaused ? (
          <>
            <Pause className={iconSizes[size]} />
            {showLabels && <span>Pause</span>}
          </>
        ) : (
          <>
            <Play className={iconSizes[size]} />
            {showLabels && <span>{isPaused ? 'Resume' : 'Listen'}</span>}
          </>
        )}
      </motion.button>
      
      {/* Stop Button - Only show when playing */}
      {isPlaying && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onStop}
          className={clsx(
            'inline-flex items-center gap-2 rounded-xl font-semibold',
            'bg-red-500 hover:bg-red-600 text-white',
            'transition-colors duration-200',
            'focus:outline-none focus-visible:ring-4 focus-visible:ring-red-500/50',
            sizeStyles[size]
          )}
        >
          <Square className={iconSizes[size]} />
          {showLabels && <span>Stop</span>}
        </motion.button>
      )}
      
      {/* Speaking indicator */}
      {isPlaying && !isPaused && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-1 ml-2"
        >
          <Volume2 className={clsx(iconSizes[size], 'text-blue-500')} />
          <div className="flex gap-0.5">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ height: ['40%', '100%', '40%'] }}
                transition={{
                  duration: 0.5,
                  repeat: Infinity,
                  delay: i * 0.15,
                }}
                className="w-1 bg-blue-500 rounded-full"
                style={{ height: 16 }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}

/**
 * Compact Audio Button - For inline use
 */
interface CompactAudioButtonProps {
  isPlaying: boolean;
  isSupported: boolean;
  onClick: () => void;
}

export function CompactAudioButton({
  isPlaying,
  isSupported,
  onClick,
}: CompactAudioButtonProps) {
  if (!isSupported) return null;
  
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className={clsx(
        'w-10 h-10 rounded-full flex items-center justify-center',
        'transition-colors duration-200',
        'focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/50',
        isPlaying
          ? 'bg-blue-500 text-white'
          : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-blue-100 dark:hover:bg-blue-900'
      )}
      aria-label={isPlaying ? 'Stop audio' : 'Play audio'}
    >
      {isPlaying ? (
        <Square className="w-4 h-4" />
      ) : (
        <Volume2 className="w-5 h-5" />
      )}
    </motion.button>
  );
}
