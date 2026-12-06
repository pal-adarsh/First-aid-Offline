/**
 * useEmergencyMode Hook
 * 
 * Manages the Emergency Mode state for the panic UI.
 * When activated, the UI changes to high-contrast, large buttons,
 * and only critical actions are visible.
 */

'use client';

import { useState, useEffect, useCallback } from 'react';
import { EmergencyModeState, EmergencyCategory, ActiveTimer, TimerConfig } from '@/types';

interface UseEmergencyModeReturn extends EmergencyModeState {
  activateEmergencyMode: () => void;
  deactivateEmergencyMode: () => void;
  selectEmergency: (emergency: EmergencyCategory) => void;
  setCurrentStep: (step: number) => void;
  nextStep: () => void;
  previousStep: () => void;
  startTimer: (config: TimerConfig) => void;
  stopTimer: (timerId: string) => void;
  stopAllTimers: () => void;
  dismissTimer: (timerId: string) => void;
  getTimerRemaining: (timerId: string) => number | null;
  // Additional convenience properties
  isEmergencyMode: boolean;
  completedSteps: number[];
  markStepCompleted: (step: number) => void;
  resetProgress: () => void;
}

/**
 * Hook for managing Emergency Mode
 * @param initialEmergency - Optional emergency type to start with
 */
export function useEmergencyMode(initialEmergency?: EmergencyCategory): UseEmergencyModeReturn {
  const [state, setState] = useState<EmergencyModeState>(() => ({
    isActive: !!initialEmergency,
    selectedEmergency: initialEmergency || null,
    currentStep: 0,
    startTime: initialEmergency ? Date.now() : null,
    activeTimers: [],
  }));
  
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  
  // Apply emergency mode class to document
  useEffect(() => {
    if (typeof document !== 'undefined') {
      if (state.isActive) {
        document.documentElement.classList.add('emergency-mode');
      } else {
        document.documentElement.classList.remove('emergency-mode');
      }
    }
    
    return () => {
      if (typeof document !== 'undefined') {
        document.documentElement.classList.remove('emergency-mode');
      }
    };
  }, [state.isActive]);
  
  // Timer management
  useEffect(() => {
    if (!state.isActive || state.activeTimers.length === 0) return;
    
    const interval = setInterval(() => {
      const now = Date.now();
      
      setState(prev => ({
        ...prev,
        activeTimers: prev.activeTimers.map(timer => {
          if (!timer.isActive) return timer;
          
          if (now >= timer.nextAlert) {
            // Alert triggered - play sound if enabled
            if (timer.config.sound && typeof window !== 'undefined') {
              // Create a simple beep sound
              try {
                const audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);
                
                oscillator.frequency.value = 800;
                oscillator.type = 'sine';
                gainNode.gain.value = 0.3;
                
                oscillator.start();
                setTimeout(() => {
                  oscillator.stop();
                  audioContext.close();
                }, 200);
              } catch {
                // Audio not available
              }
            }
            
            // Schedule next alert
            return {
              ...timer,
              nextAlert: now + timer.config.intervalMinutes * 60 * 1000,
            };
          }
          
          return timer;
        }),
      }));
    }, 1000);
    
    return () => clearInterval(interval);
  }, [state.isActive, state.activeTimers]);
  
  const activateEmergencyMode = useCallback(() => {
    setState(prev => ({
      ...prev,
      isActive: true,
      startTime: Date.now(),
    }));
  }, []);
  
  const deactivateEmergencyMode = useCallback(() => {
    setState({
      isActive: false,
      selectedEmergency: null,
      currentStep: 0,
      startTime: null,
      activeTimers: [],
    });
  }, []);
  
  const selectEmergency = useCallback((emergency: EmergencyCategory) => {
    setState(prev => ({
      ...prev,
      selectedEmergency: emergency,
      currentStep: 0,
    }));
  }, []);
  
  const setCurrentStep = useCallback((step: number) => {
    setState(prev => ({
      ...prev,
      currentStep: Math.max(0, step),
    }));
  }, []);
  
  const nextStep = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentStep: prev.currentStep + 1,
    }));
  }, []);
  
  const previousStep = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentStep: Math.max(0, prev.currentStep - 1),
    }));
  }, []);
  
  const startTimer = useCallback((config: TimerConfig) => {
    const now = Date.now();
    const newTimer: ActiveTimer = {
      config,
      startTime: now,
      nextAlert: now + config.intervalMinutes * 60 * 1000,
      isActive: true,
    };
    
    setState(prev => ({
      ...prev,
      activeTimers: [
        ...prev.activeTimers.filter(t => t.config.id !== config.id),
        newTimer,
      ],
    }));
  }, []);
  
  const stopTimer = useCallback((timerId: string) => {
    setState(prev => ({
      ...prev,
      activeTimers: prev.activeTimers.filter(t => t.config.id !== timerId),
    }));
  }, []);
  
  const stopAllTimers = useCallback(() => {
    setState(prev => ({
      ...prev,
      activeTimers: [],
    }));
  }, []);
  
  const dismissTimer = useCallback((timerId: string) => {
    setState(prev => ({
      ...prev,
      activeTimers: prev.activeTimers.filter(t => t.config.id !== timerId),
    }));
  }, []);
  
  const markStepCompleted = useCallback((step: number) => {
    setCompletedSteps(prev => {
      if (prev.includes(step)) return prev;
      return [...prev, step];
    });
  }, []);
  
  const resetProgress = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentStep: 0,
    }));
    setCompletedSteps([]);
  }, []);
  
  const getTimerRemaining = useCallback((timerId: string): number | null => {
    const timer = state.activeTimers.find(t => t.config.id === timerId);
    if (!timer || !timer.isActive) return null;
    
    return Math.max(0, timer.nextAlert - Date.now());
  }, [state.activeTimers]);
  
  return {
    ...state,
    isEmergencyMode: state.isActive,
    completedSteps,
    activateEmergencyMode,
    deactivateEmergencyMode,
    selectEmergency,
    setCurrentStep,
    nextStep,
    previousStep,
    startTimer,
    stopTimer,
    stopAllTimers,
    dismissTimer,
    markStepCompleted,
    resetProgress,
    getTimerRemaining,
  };
}
