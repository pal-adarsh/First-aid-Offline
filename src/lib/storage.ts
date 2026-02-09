/**
 * Local Storage Service
 * 
 * Provides type-safe access to browser localStorage for:
 * - Emergency contacts
 * - Language preferences
 * - App settings
 * - User data persistence
 * 
 * All data is stored locally - no server communication.
 * This ensures 100% offline functionality.
 * Includes input sanitization for security.
 */

import {
  EmergencyContact,
  AppSettings,
  SupportedLanguage,
} from '@/types';
import { sanitizeContactInput, sanitizeStorageKey } from './sanitize';

// Storage keys
const STORAGE_KEYS = {
  SETTINGS: 'firstaid_settings',
  CONTACTS: 'firstaid_contacts',
  LANGUAGE: 'firstaid_language',
  DISCLAIMER_SEEN: 'firstaid_disclaimer_seen',
  ONBOARDING_COMPLETE: 'firstaid_onboarding_complete',
} as const;

/**
 * Default application settings
 */
const DEFAULT_SETTINGS: AppSettings = {
  language: 'en',
  emergencyModeEnabled: false,
  audioEnabled: true,
  hasSeenDisclaimer: false,
  hasCompletedOnboarding: false,
  theme: 'system',
};

/**
 * Check if localStorage is available (handles SSR and private browsing)
 */
function isLocalStorageAvailable(): boolean {
  if (typeof window === 'undefined') return false;
  
  try {
    const testKey = '__test__';
    localStorage.setItem(testKey, testKey);
    localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

/**
 * Get application settings from localStorage
 */
export function getSettings(): AppSettings {
  if (!isLocalStorageAvailable()) return DEFAULT_SETTINGS;
  
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (stored) {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
    }
  } catch (error) {
    console.error('Error reading settings:', error);
  }
  
  return DEFAULT_SETTINGS;
}

/**
 * Save application settings to localStorage
 */
export function saveSettings(settings: Partial<AppSettings>): void {
  if (!isLocalStorageAvailable()) return;
  
  try {
    const current = getSettings();
    const updated = { ...current, ...settings };
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(updated));
  } catch (error) {
    console.error('Error saving settings:', error);
  }
}

/**
 * Get current language preference
 */
export function getLanguage(): SupportedLanguage {
  if (!isLocalStorageAvailable()) return 'en';
  
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.LANGUAGE);
    if (stored && ['en', 'hi', 'mr'].includes(stored)) {
      return stored as SupportedLanguage;
    }
  } catch (error) {
    console.error('Error reading language:', error);
  }
  
  return 'en';
}

/**
 * Save language preference
 */
export function saveLanguage(language: SupportedLanguage): void {
  if (!isLocalStorageAvailable()) return;
  
  try {
    localStorage.setItem(STORAGE_KEYS.LANGUAGE, language);
    saveSettings({ language });
  } catch (error) {
    console.error('Error saving language:', error);
  }
}

/**
 * Get all emergency contacts
 */
export function getContacts(): EmergencyContact[] {
  if (!isLocalStorageAvailable()) return [];
  
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.CONTACTS);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error reading contacts:', error);
  }
  
  return [];
}

/**
 * Save a new emergency contact
 */
export function saveContact(contact: Omit<EmergencyContact, 'id' | 'createdAt' | 'updatedAt'>): EmergencyContact {
  // Sanitize inputs before saving
  const sanitized = sanitizeContactInput({
    name: contact.name,
    phone: contact.phone,
    email: contact.email,
    relationship: contact.relationship,
  });
  
  const newContact: EmergencyContact = {
    ...contact,
    ...sanitized,
    id: generateId(),
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
  
  const contacts = getContacts();
  
  // If this is marked as primary, unmark others
  if (newContact.isPrimary) {
    contacts.forEach(c => c.isPrimary = false);
  }
  
  contacts.push(newContact);
  
  if (isLocalStorageAvailable()) {
    localStorage.setItem(STORAGE_KEYS.CONTACTS, JSON.stringify(contacts));
  }
  
  return newContact;
}

/**
 * Update an existing emergency contact
 */
export function updateContact(id: string, updates: Partial<EmergencyContact>): EmergencyContact | null {
  if (!isLocalStorageAvailable()) return null;
  
  const contacts = getContacts();
  const index = contacts.findIndex(c => c.id === id);
  
  if (index === -1) return null;
  
  // Sanitize updated fields if they exist
  const sanitized = sanitizeContactInput({
    ...(updates.name && { name: updates.name }),
    ...(updates.phone && { phone: updates.phone }),
    ...(updates.email && { email: updates.email }),
    ...(updates.relationship && { relationship: updates.relationship }),
  });
  
  // If this is being marked as primary, unmark others
  if (updates.isPrimary) {
    contacts.forEach(c => c.isPrimary = false);
  }
  
  contacts[index] = {
    ...contacts[index],
    ...updates,
    ...sanitized,
    updatedAt: Date.now(),
  };
  
  localStorage.setItem(STORAGE_KEYS.CONTACTS, JSON.stringify(contacts));
  
  return contacts[index];
}

/**
 * Delete an emergency contact
 */
export function deleteContact(id: string): boolean {
  const contacts = getContacts();
  const filtered = contacts.filter(c => c.id !== id);
  
  if (filtered.length === contacts.length) return false;
  
  if (isLocalStorageAvailable()) {
    localStorage.setItem(STORAGE_KEYS.CONTACTS, JSON.stringify(filtered));
  }
  
  return true;
}

/**
 * Get primary emergency contact
 */
export function getPrimaryContact(): EmergencyContact | null {
  const contacts = getContacts();
  return contacts.find(c => c.isPrimary) || contacts[0] || null;
}

/**
 * Check if disclaimer has been seen
 */
export function hasSeenDisclaimer(): boolean {
  return getSettings().hasSeenDisclaimer ?? false;
}

/**
 * Mark disclaimer as seen
 */
export function markDisclaimerSeen(): void {
  saveSettings({ hasSeenDisclaimer: true });
}

/**
 * Check if onboarding is complete
 */
export function hasCompletedOnboarding(): boolean {
  return getSettings().hasCompletedOnboarding ?? false;
}

/**
 * Mark onboarding as complete
 */
export function markOnboardingComplete(): void {
  saveSettings({ hasCompletedOnboarding: true });
}

/**
 * Generate unique ID for contacts
 */
function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Clear all stored data (for testing/reset)
 */
export function clearAllData(): void {
  if (!isLocalStorageAvailable()) return;
  
  Object.values(STORAGE_KEYS).forEach(key => {
    localStorage.removeItem(key);
  });
}

/**
 * Storage service object for convenient access
 */
export const storageService = {
  getSettings,
  saveSettings,
  getLanguage,
  saveLanguage,
  getContacts,
  saveContact,
  updateContact,
  deleteContact,
  getPrimaryContact,
  hasSeenDisclaimer,
  markDisclaimerSeen,
  hasCompletedOnboarding,
  markOnboardingComplete,
  clearAllData,
};
