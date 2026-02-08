/**
 * Type Definitions for Offline First-Aid PWA
 * 
 * This file contains all TypeScript interfaces and types used throughout
 * the application. Centralizing types ensures consistency and makes
 * the codebase easier to maintain.
 */

/* ========================================
   Emergency Types
   ======================================== */

/**
 * Enum for supported emergency categories
 * These represent the main emergency types the app handles
 */
export type EmergencyCategory = 
  | 'snake-bite'
  | 'burns'
  | 'heatstroke'
  | 'fractures'
  | 'choking'
  | 'heart-attack'
  | 'drowning'
  | 'electric-shock';

/**
 * Individual first-aid step for guidance
 */
export interface FirstAidStep {
  id: number;
  title: string;
  description: string;
  icon: string;
  duration?: number; // Time in seconds to spend on this step
  warning?: string;  // Optional warning message
  audioText?: string; // Text for TTS, if different from description
}

/**
 * Do's and Don'ts for an emergency
 */
export interface DoDont {
  type: 'do' | 'dont';
  text: string;
  icon?: string;
}

/**
 * First-aid kit item with alternatives
 */
export interface KitItem {
  name: string;
  icon: string;
  required: boolean;
  alternatives?: string[];
}

/**
 * Complete emergency data structure
 */
export interface EmergencyData {
  id: EmergencyCategory;
  title: string;
  description: string;
  icon: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  color: string;
  steps: FirstAidStep[];
  dosDonts: DoDont[];
  kitItems: KitItem[];
  timers?: TimerConfig[];
  quickTip?: string;
}

/* ========================================
   Timer/Alert Types
   ======================================== */

/**
 * Configuration for time-based alerts
 */
export interface TimerConfig {
  id: string;
  label: string;
  intervalMinutes: number;
  message: string;
  icon: string;
  sound?: boolean;
}

/**
 * Active timer state
 */
export interface ActiveTimer {
  config: TimerConfig;
  startTime: number;
  nextAlert: number;
  isActive: boolean;
}

/* ========================================
   Contact Types
   ======================================== */

/**
 * Emergency contact stored locally
 */
export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  relationship: string;
  isPrimary: boolean;
  createdAt: number;
  updatedAt: number;
}

/* ========================================
   Location Types
   ======================================== */

/**
 * User location data
 */
export interface UserLocation {
  latitude: number;
  longitude: number;
  accuracy: number;
  timestamp: number;
}

/**
 * Location sharing status
 */
export interface LocationSharingState {
  isSharing: boolean;
  location: UserLocation | null;
  error: string | null;
  lastShared: number | null;
}

/* ========================================
   Language/i18n Types
   ======================================== */

/**
 * Supported languages
 */
export type SupportedLanguage = 'en' | 'hi' | 'mr';

/**
 * Language option for UI
 */
export interface LanguageOption {
  code: SupportedLanguage;
  name: string;
  nativeName: string;
  flag: string;
}

/**
 * Translation structure for each language
 */
export interface Translations {
  common: {
    appName: string;
    emergency: string;
    help: string;
    back: string;
    next: string;
    previous: string;
    close: string;
    save: string;
    cancel: string;
    delete: string;
    edit: string;
    call: string;
    share: string;
    settings: string;
    language: string;
    loading: string;
  };
  landing: {
    heroTitle: string;
    heroSubtitle: string;
    startEmergency: string;
    exploreFeatures: string;
    whyOffline: string;
    whyOfflineDesc: string;
    features: string;
    trustSection: string;
    disclaimer: string;
  };
  emergency: {
    selectEmergency: string;
    emergencyMode: string;
    exitEmergency: string;
    step: string;
    of: string;
    doThis: string;
    dontDoThis: string;
    kitItems: string;
    alternatives: string;
    shareLocation: string;
    callEmergency: string;
  };
  emergencies: {
    snakeBite: string;
    burns: string;
    heatstroke: string;
    fractures: string;
    choking: string;
    heartAttack: string;
    drowning: string;
    electricShock: string;
  };
  contacts: {
    title: string;
    addContact: string;
    noContacts: string;
    name: string;
    phone: string;
    relationship: string;
    primary: string;
  };
  timer: {
    checkBreathing: string;
    hydration: string;
    consciousness: string;
  };
  audio: {
    play: string;
    pause: string;
    stop: string;
    listening: string;
  };
}

/* ========================================
   App State Types
   ======================================== */

/**
 * Global app settings stored in localStorage
 */
export interface AppSettings {
  language: SupportedLanguage;
  emergencyModeEnabled: boolean;
  audioEnabled: boolean;
  hasSeenDisclaimer: boolean;
  hasCompletedOnboarding: boolean;
  theme: 'light' | 'dark' | 'system';
}

/**
 * Emergency mode context
 */
export interface EmergencyModeState {
  isActive: boolean;
  selectedEmergency: EmergencyCategory | null;
  currentStep: number;
  startTime: number | null;
  activeTimers: ActiveTimer[];
}

/* ========================================
   Audio/TTS Types
   ======================================== */

/**
 * Text-to-Speech state
 */
export interface TTSState {
  isSupported: boolean;
  isSpeaking: boolean;
  isPaused: boolean;
  currentText: string | null;
  voice: SpeechSynthesisVoice | null;
  rate: number;
  pitch: number;
  volume: number;
}

/**
 * Available TTS voice
 */
export interface TTSVoice {
  name: string;
  lang: string;
  voiceURI: string;
  localService: boolean;
}

/* ========================================
   PWA/Service Worker Types
   ======================================== */

/**
 * PWA install prompt state
 */
export interface PWAInstallState {
  isInstallable: boolean;
  isInstalled: boolean;
  deferredPrompt: Event | null;
}

/**
 * Offline status
 */
export interface OfflineState {
  isOnline: boolean;
  lastOnline: number | null;
}

/* ========================================
   UI Component Props Types
   ======================================== */

/**
 * Button variants
 */
export type ButtonVariant = 
  | 'primary'
  | 'secondary'
  | 'emergency'
  | 'success'
  | 'warning'
  | 'ghost'
  | 'outline';

/**
 * Button sizes
 */
export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl' | 'emergency';

/**
 * Card variants
 */
export type CardVariant = 'default' | 'emergency' | 'do' | 'dont' | 'glass';

/* ========================================
   Form Types
   ======================================== */

/**
 * Contact form data
 */
export interface ContactFormData {
  name: string;
  phone: string;
  relationship: string;
  isPrimary: boolean;
}

/**
 * Form validation error
 */
export interface ValidationError {
  field: string;
  message: string;
}
