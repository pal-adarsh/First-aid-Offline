/**
 * Progress Indicator Component
 * 
 * Shows progress through emergency steps.
 * Designed for clarity during stressful situations.
 */

'use client';

import { motion } from 'framer-motion';
import { clsx } from 'clsx';

interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
  labels?: string[];
  variant?: 'dots' | 'bar' | 'steps';
}

export function ProgressIndicator({
  currentStep,
  totalSteps,
  labels,
  variant = 'steps',
}: ProgressIndicatorProps) {
  if (variant === 'bar') {
    const progress = ((currentStep + 1) / totalSteps) * 100;
    
    return (
      <div className="w-full">
        <div className="flex justify-between text-sm text-slate-600 mb-2">
          <span>Step {currentStep + 1} of {totalSteps}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-blue-500 to-blue-600"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', stiffness: 100, damping: 15 }}
          />
        </div>
      </div>
    );
  }
  
  if (variant === 'dots') {
    return (
      <div className="flex items-center justify-center gap-2">
        {Array.from({ length: totalSteps }).map((_, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: index * 0.05 }}
            className={clsx(
              'w-3 h-3 rounded-full transition-colors duration-300',
              index === currentStep
                ? 'bg-blue-500 scale-125'
                : index < currentStep
                  ? 'bg-green-500'
                  : 'bg-slate-300 dark:bg-slate-600'
            )}
          />
        ))}
      </div>
    );
  }
  
  // Default: steps variant
  return (
    <div className="flex items-center justify-between w-full max-w-md mx-auto">
      {Array.from({ length: totalSteps }).map((_, index) => (
        <div key={index} className="flex items-center flex-1 last:flex-none">
          {/* Step circle */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: index * 0.1, type: 'spring' }}
            className={clsx(
              'w-10 h-10 rounded-full flex items-center justify-center',
              'text-sm font-bold transition-all duration-300',
              index === currentStep && [
                'bg-blue-500 text-white',
                'ring-4 ring-blue-500/30',
              ],
              index < currentStep && 'bg-green-500 text-white',
              index > currentStep && 'bg-slate-200 dark:bg-slate-700 text-slate-500'
            )}
          >
            {index < currentStep ? (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            ) : (
              index + 1
            )}
          </motion.div>
          
          {/* Connector line */}
          {index < totalSteps - 1 && (
            <div className="flex-1 h-1 mx-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-green-500"
                initial={{ width: 0 }}
                animate={{ width: index < currentStep ? '100%' : '0%' }}
                transition={{ duration: 0.3 }}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/**
 * Step Counter - Simple step indicator
 */
interface StepCounterProps {
  current: number;
  total: number;
  className?: string;
}

export function StepCounter({ current, total, className }: StepCounterProps) {
  return (
    <div className={clsx(
      'inline-flex items-center gap-1 px-4 py-2 rounded-full',
      'bg-slate-100 dark:bg-slate-800',
      'text-slate-700 dark:text-slate-200',
      'font-semibold',
      className
    )}>
      <span className="text-blue-500">{current}</span>
      <span className="text-slate-400">/</span>
      <span>{total}</span>
    </div>
  );
}
