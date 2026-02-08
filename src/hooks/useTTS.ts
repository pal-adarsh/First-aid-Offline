/**
 * useTTS Hook (Text-to-Speech)
 * 
 * React hook for managing Text-to-Speech functionality.
 * Provides controls for playing audio instructions and managing speech state.
 * Works offline using the device's native speech synthesis.
 */

'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { SupportedLanguage, TTSState } from '@/types';
import * as tts from '@/lib/tts';

interface UseTTSReturn extends TTSState {
  speak: (text: string, options?: { onEnd?: () => void }) => Promise<void>;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  setRate: (rate: number) => void;
  setVolume: (volume: number) => void;
  state: TTSState;
}

/**
 * Hook for Text-to-Speech functionality
 */
export function useTTS(language: SupportedLanguage = 'en'): UseTTSReturn {
  const [state, setState] = useState<TTSState>({
    isSupported: false,
    isSpeaking: false,
    isPaused: false,
    currentText: null,
    voice: null,
    rate: 0.9,
    pitch: 1,
    volume: 1,
  });
  
  const currentLanguageRef = useRef(language);
  currentLanguageRef.current = language;
  
  // Initialize TTS and check support
  useEffect(() => {
    const initTTS = async () => {
      const supported = tts.isTTSSupported();
      setState(prev => ({ ...prev, isSupported: supported }));
      
      if (supported) {
        await tts.initVoices();
        const voice = tts.getBestVoice(language);
        setState(prev => ({ ...prev, voice }));
      }
    };
    
    initTTS();
    
    // Cleanup on unmount
    return () => {
      tts.stop();
    };
  }, [language]);
  
  // Update voice when language changes
  useEffect(() => {
    if (state.isSupported) {
      const voice = tts.getBestVoice(language);
      setState(prev => ({ ...prev, voice }));
    }
  }, [language, state.isSupported]);
  
  const speak = useCallback(async (text: string, options?: { onEnd?: () => void }) => {
    if (!state.isSupported) return;
    
    setState(prev => ({
      ...prev,
      isSpeaking: true,
      isPaused: false,
      currentText: text,
    }));
    
    try {
      await tts.speak(text, currentLanguageRef.current, {
        rate: state.rate,
        pitch: state.pitch,
        volume: state.volume,
        onStart: () => {
          setState(prev => ({ ...prev, isSpeaking: true, isPaused: false }));
        },
        onEnd: () => {
          setState(prev => ({
            ...prev,
            isSpeaking: false,
            isPaused: false,
            currentText: null,
          }));
          options?.onEnd?.();
        },
        onError: () => {
          setState(prev => ({
            ...prev,
            isSpeaking: false,
            isPaused: false,
            currentText: null,
          }));
        },
      });
    } catch {
      setState(prev => ({
        ...prev,
        isSpeaking: false,
        isPaused: false,
        currentText: null,
      }));
    }
  }, [state.isSupported, state.rate, state.pitch, state.volume]);
  
  const pause = useCallback(() => {
    tts.pause();
    setState(prev => ({ ...prev, isPaused: true }));
  }, []);
  
  const resume = useCallback(() => {
    tts.resume();
    setState(prev => ({ ...prev, isPaused: false }));
  }, []);
  
  const stop = useCallback(() => {
    tts.stop();
    setState(prev => ({
      ...prev,
      isSpeaking: false,
      isPaused: false,
      currentText: null,
    }));
  }, []);
  
  const setRate = useCallback((rate: number) => {
    setState(prev => ({ ...prev, rate: Math.max(0.1, Math.min(10, rate)) }));
  }, []);
  
  const setVolume = useCallback((volume: number) => {
    setState(prev => ({ ...prev, volume: Math.max(0, Math.min(1, volume)) }));
  }, []);
  
  return {
    ...state,
    state, // Also provide state as a property for convenience
    speak,
    pause,
    resume,
    stop,
    setRate,
    setVolume,
  };
}
