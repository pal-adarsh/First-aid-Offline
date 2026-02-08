/**
 * Timer Component
 * 
 * Visual timer display for emergency reminders.
 * Shows countdown and triggers alerts at specified intervals.
 */

'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';
import { Clock, Bell, X } from 'lucide-react';
import { TimerConfig } from '@/types';

interface TimerDisplayProps {
  config: TimerConfig;
  startTime: number;
  nextAlert: number;
  isActive: boolean;
  onStop: () => void;
}

export function TimerDisplay({
  config,
  nextAlert,
  isActive,
  onStop,
}: TimerDisplayProps) {
  const [remaining, setRemaining] = useState(0);
  const [showAlert, setShowAlert] = useState(false);
  
  useEffect(() => {
    if (!isActive) return;
    
    const interval = setInterval(() => {
      const now = Date.now();
      const diff = nextAlert - now;
      
      if (diff <= 0) {
        setShowAlert(true);
        setTimeout(() => setShowAlert(false), 3000);
      }
      
      setRemaining(Math.max(0, diff));
    }, 1000);
    
    return () => clearInterval(interval);
  }, [isActive, nextAlert]);
  
  const minutes = Math.floor(remaining / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className={clsx(
        'relative flex items-center gap-3 px-4 py-3 rounded-xl',
        'bg-slate-100 dark:bg-slate-800',
        showAlert && 'ring-2 ring-amber-500 bg-amber-50 dark:bg-amber-900/30'
      )}
    >
      <div className={clsx(
        'w-10 h-10 rounded-full flex items-center justify-center',
        showAlert ? 'bg-amber-500 text-white' : 'bg-blue-100 dark:bg-blue-900 text-blue-600'
      )}>
        {showAlert ? <Bell className="w-5 h-5 animate-bounce" /> : <span>{config.icon}</span>}
      </div>
      
      <div className="flex-1">
        <div className="font-semibold text-slate-900 dark:text-white text-sm">
          {showAlert ? config.message : config.label}
        </div>
        <div className="text-slate-500 text-sm">
          Next in: {minutes}:{seconds.toString().padStart(2, '0')}
        </div>
      </div>
      
      <button
        onClick={onStop}
        className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700"
        aria-label="Stop timer"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
}

/**
 * Timer List - Shows all active timers
 */
interface TimerListProps {
  timers: Array<{
    config: TimerConfig;
    startTime: number;
    nextAlert: number;
    isActive: boolean;
  }>;
  onStopTimer: (id: string) => void;
}

export function TimerList({ timers, onStopTimer }: TimerListProps) {
  if (timers.length === 0) return null;
  
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-400">
        <Clock className="w-4 h-4" />
        <span>Active Reminders</span>
      </div>
      <AnimatePresence mode="popLayout">
        {timers.map(timer => (
          <TimerDisplay
            key={timer.config.id}
            config={timer.config}
            startTime={timer.startTime}
            nextAlert={timer.nextAlert}
            isActive={timer.isActive}
            onStop={() => onStopTimer(timer.config.id)}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

/**
 * Quick Timer - Simple countdown timer
 */
interface QuickTimerProps {
  seconds: number;
  label: string;
  onComplete?: () => void;
}

export function QuickTimer({ seconds, label, onComplete }: QuickTimerProps) {
  const [remaining, setRemaining] = useState(seconds);
  const [isActive, setIsActive] = useState(false);
  
  useEffect(() => {
    if (!isActive || remaining <= 0) return;
    
    const timer = setTimeout(() => {
      setRemaining(r => r - 1);
      if (remaining === 1) {
        onComplete?.();
        setIsActive(false);
      }
    }, 1000);
    
    return () => clearTimeout(timer);
  }, [isActive, remaining, onComplete]);
  
  const progress = ((seconds - remaining) / seconds) * 100;
  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-600 dark:text-slate-400">{label}</span>
        <span className="font-mono font-bold text-lg text-slate-900 dark:text-white">
          {mins}:{secs.toString().padStart(2, '0')}
        </span>
      </div>
      
      <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-blue-500"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
        />
      </div>
      
      <button
        onClick={() => {
          if (isActive) {
            setIsActive(false);
          } else {
            setRemaining(seconds);
            setIsActive(true);
          }
        }}
        className={clsx(
          'w-full py-2 rounded-lg font-semibold text-sm',
          'transition-colors duration-200',
          isActive
            ? 'bg-red-100 text-red-700 hover:bg-red-200'
            : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
        )}
      >
        {isActive ? 'Stop' : 'Start Timer'}
      </button>
    </div>
  );
}
