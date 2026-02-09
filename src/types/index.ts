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
  | 'bleeding'
  | 'fainting'
  | 'fatigue'
  | 'dehydration'
  | 'heart-attack'
  | 'choking'
  | 'electric-shock'
  | 'drowning'
  | 'stroke'
  | 'seizures';

/**
 * Multilingual text
 */
export type MultilingualText = {
  en: string;
  hi: string;
  mr: string;
};

/**
 * Individual first-aid step for guidance
 * Note: Data files use simple strings (English) for now
 */
export interface FirstAidStep {
  id: number;
  title?: string;
  instruction?: string;
  description?: string;
  icon?: string;
  duration?: number; // Time in seconds to spend on this step
  warning?: string;  // Optional warning message
  audioText?: string; // Text for TTS, if different from instruction
  timer?: {
    id: string;
    label: string;
    duration: number;
  };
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
  icon?: string;
  required?: boolean;
  essential?: boolean;
  alternatives?: string[];
  alternative?: string;
}

/**
 * Product structure for the First Aid Kit page
 */
export interface KitProduct {
  id: string;
  name: string;
  description: string;
  category: 'Essentials' | 'Tools' | 'Trauma' | 'Diagnostic' | 'Sanitation';
  image: string;
  amazonUrl: string;
  isEssential: boolean;
  tags: string[];
}

/**
 * Complete emergency data structure
 */
export interface EmergencyData {
  id: EmergencyCategory;
  title: string;
  description?: string;
  icon: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  color?: string;
  steps: FirstAidStep[];
  dosDonts?: DoDont[];
  dos?: string[];
  donts?: string[];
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
  email?: string;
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
    ambulance: string;
    police: string;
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
    featureOffline: string;
    featureOfflineDesc: string;
    featureAudio: string;
    featureAudioDesc: string;
    featureMultiLang: string;
    featureMultiLangDesc: string;
    featureSteps: string;
    featureStepsDesc: string;
    featureTimers: string;
    featureTimersDesc: string;
    featureContacts: string;
    featureContactsDesc: string;
    featureLocation: string;
    featureLocationDesc: string;
    featureDoDont: string;
    featureDoDontDesc: string;
    reasonNoInternet: string;
    reasonNoInternetDesc: string;
    reasonInstant: string;
    reasonInstantDesc: string;
    reasonEverySecond: string;
    reasonEverySecondDesc: string;
    reasonReliable: string;
    reasonReliableDesc: string;
    trustPrivacy: string;
    trustPrivacyDesc: string;
    trustGuidelines: string;
    trustGuidelinesDesc: string;
    trustNotReplacement: string;
    trustNotReplacementDesc: string;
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
    previous: string;
    next: string;
    complete: string;
    dos: string;
    donts: string;
    kit: string;
    restart: string;
    tapToSelect: string;
  };
  emergencies: {
    snakeBite: string;
    burns: string;
    heatstroke: string;
    fractures: string;
    bleeding: string;
    fainting: string;
    fatigue: string;
    dehydration: string;
    [key: string]: string; // Allow dynamic emergency keys
  };
  quiz: {
    title: string;
    startQuiz: string;
    nextQuestion: string;
    seeResults: string;
    tryAgain: string;
    correct: string;
    incorrect: string;
    score: string;
    question: string;
    of: string;
  };
  contacts: {
    title: string;
    addContact: string;
    addNew: string;
    editContact: string;
    noContacts: string;
    addFirst: string;
    name: string;
    phone: string;
    relationship: string;
    primary: string;
    description: string;
    quickContacts: string;
    savedContacts: string;
    deleteConfirm: string;
    deleteWarning: string;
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
  emergencyModeEnabled?: boolean;
  audioEnabled?: boolean;
  ttsEnabled?: boolean;
  ttsSpeed?: number;
  highContrast?: boolean;
  fontSize?: 'small' | 'normal' | 'large';
  hasSeenDisclaimer?: boolean;
  hasCompletedOnboarding?: boolean;
  theme?: 'light' | 'dark' | 'system';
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
  email?: string;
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
