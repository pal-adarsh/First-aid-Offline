/**
 * Text-to-Speech (TTS) Service
 * 
 * Provides offline-capable audio instructions using the Web Speech API.
 * This service handles:
 * - Speech synthesis for step-by-step instructions
 * - Multi-language voice support
 * - Play/Pause/Stop controls
 * 
 * The Web Speech API works offline as it uses device-native voices.
 */

import { SupportedLanguage } from '@/types';

/**
 * Voice language codes mapping for different languages
 */
const LANGUAGE_VOICE_MAP: Record<SupportedLanguage, string[]> = {
  en: ['en-US', 'en-GB', 'en-IN', 'en'],
  hi: ['hi-IN', 'hi'],
  mr: ['mr-IN', 'mr', 'hi-IN'], // Fallback to Hindi if Marathi not available
};

/**
 * Check if Speech Synthesis is supported
 */
export function isTTSSupported(): boolean {
  if (typeof window === 'undefined') return false;
  return 'speechSynthesis' in window;
}

/**
 * Get available voices for a specific language
 */
export function getVoicesForLanguage(language: SupportedLanguage): SpeechSynthesisVoice[] {
  if (!isTTSSupported()) return [];
  
  const voices = window.speechSynthesis.getVoices();
  const langCodes = LANGUAGE_VOICE_MAP[language];
  
  return voices.filter(voice => 
    langCodes.some(code => voice.lang.startsWith(code))
  );
}

/**
 * Get the best available voice for a language
 */
export function getBestVoice(language: SupportedLanguage): SpeechSynthesisVoice | null {
  const voices = getVoicesForLanguage(language);
  
  if (voices.length === 0) {
    // Fallback: try to get any available voice
    const allVoices = window.speechSynthesis.getVoices();
    return allVoices[0] || null;
  }
  
  // Prefer local/offline voices
  const localVoice = voices.find(v => v.localService);
  return localVoice || voices[0];
}

/**
 * Speak text using the Web Speech API
 * 
 * @param text - The text to speak
 * @param language - The language for the voice
 * @param options - Additional options for speech
 * @returns A promise that resolves when speech ends or is interrupted
 */
export function speak(
  text: string,
  language: SupportedLanguage = 'en',
  options?: {
    rate?: number;    // Speech rate: 0.1 to 10, default 1
    pitch?: number;   // Pitch: 0 to 2, default 1
    volume?: number;  // Volume: 0 to 1, default 1
    onStart?: () => void;
    onEnd?: () => void;
    onError?: (error: string) => void;
  }
): Promise<void> {
  return new Promise((resolve, reject) => {
    if (!isTTSSupported()) {
      const error = 'Speech synthesis not supported';
      options?.onError?.(error);
      reject(new Error(error));
      return;
    }
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Set voice for the language
    const voice = getBestVoice(language);
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    }
    
    // Apply options
    utterance.rate = options?.rate ?? 0.9;  // Slightly slower for clarity
    utterance.pitch = options?.pitch ?? 1;
    utterance.volume = options?.volume ?? 1;
    
    // Event handlers
    utterance.onstart = () => {
      options?.onStart?.();
    };
    
    utterance.onend = () => {
      options?.onEnd?.();
      resolve();
    };
    
    utterance.onerror = (event) => {
      const error = event.error || 'Unknown speech error';
      options?.onError?.(error);
      reject(new Error(error));
    };
    
    // Start speaking
    window.speechSynthesis.speak(utterance);
  });
}

/**
 * Pause current speech
 */
export function pause(): void {
  if (!isTTSSupported()) return;
  window.speechSynthesis.pause();
}

/**
 * Resume paused speech
 */
export function resume(): void {
  if (!isTTSSupported()) return;
  window.speechSynthesis.resume();
}

/**
 * Stop all speech
 */
export function stop(): void {
  if (!isTTSSupported()) return;
  window.speechSynthesis.cancel();
}

/**
 * Check if currently speaking
 */
export function isSpeaking(): boolean {
  if (!isTTSSupported()) return false;
  return window.speechSynthesis.speaking;
}

/**
 * Check if speech is paused
 */
export function isPaused(): boolean {
  if (!isTTSSupported()) return false;
  return window.speechSynthesis.paused;
}

/**
 * Initialize voices (some browsers need time to load voices)
 */
export function initVoices(): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    if (!isTTSSupported()) {
      resolve([]);
      return;
    }
    
    let voices = window.speechSynthesis.getVoices();
    
    if (voices.length > 0) {
      resolve(voices);
      return;
    }
    
    // Wait for voices to load
    window.speechSynthesis.onvoiceschanged = () => {
      voices = window.speechSynthesis.getVoices();
      resolve(voices);
    };
    
    // Timeout fallback
    setTimeout(() => {
      voices = window.speechSynthesis.getVoices();
      resolve(voices);
    }, 1000);
  });
}

/**
 * TTS service object for convenient access
 */
export const ttsService = {
  isTTSSupported,
  getVoicesForLanguage,
  getBestVoice,
  speak,
  pause,
  resume,
  stop,
  isSpeaking,
  isPaused,
  initVoices,
};
