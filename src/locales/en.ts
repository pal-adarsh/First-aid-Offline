/**
 * English Language Translations
 * 
 * This file contains all English translations for the application.
 * Used as the default/fallback language.
 */

import { Translations } from '@/types';

export const en: Translations = {
  common: {
    appName: 'First Aid Help',
    emergency: 'Emergency',
    help: 'Help',
    back: 'Back',
    next: 'Next',
    previous: 'Previous',
    close: 'Close',
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    call: 'Call',
    share: 'Share',
    settings: 'Settings',
    language: 'Language',
    loading: 'Loading...',
  },
  landing: {
    heroTitle: 'First Aid When You Need It Most',
    heroSubtitle: 'Life-saving guidance that works offline. Get step-by-step first aid instructions even without internet connectivity.',
    startEmergency: 'Start Emergency Help',
    exploreFeatures: 'Explore Features',
    whyOffline: 'Why Offline First-Aid Matters',
    whyOfflineDesc: 'In emergencies, every second counts. Internet may fail when you need it most. Our app works 100% offline after installation.',
    features: 'Core Features',
    trustSection: 'Trust & Safety',
    disclaimer: 'This application provides first-aid guidance only and does not replace professional medical care. Always call emergency services in serious situations.',
  },
  emergency: {
    selectEmergency: 'Select Emergency Type',
    emergencyMode: 'Emergency Mode',
    exitEmergency: 'Exit Emergency Mode',
    step: 'Step',
    of: 'of',
    doThis: 'DO This',
    dontDoThis: "DON'T Do This",
    kitItems: 'First-Aid Kit Items',
    alternatives: 'Alternatives',
    shareLocation: 'Share Location via WhatsApp',
    callEmergency: 'Call Emergency Services',
  },
  emergencies: {
    snakeBite: 'Snake Bite',
    burns: 'Burns',
    heatstroke: 'Heatstroke',
    fractures: 'Fractures',
    choking: 'Choking',
    heartAttack: 'Heart Attack',
    drowning: 'Drowning',
    electricShock: 'Electric Shock',
  },
  contacts: {
    title: 'Emergency Contacts',
    addContact: 'Add Contact',
    noContacts: 'No emergency contacts saved. Add contacts for quick access during emergencies.',
    name: 'Name',
    phone: 'Phone Number',
    relationship: 'Relationship',
    primary: 'Primary Contact',
  },
  timer: {
    checkBreathing: 'Check breathing every 2 minutes',
    hydration: 'Provide water if patient is conscious',
    consciousness: 'Monitor consciousness level',
  },
  audio: {
    play: 'Play Instructions',
    pause: 'Pause',
    stop: 'Stop',
    listening: 'Listening...',
  },
};
