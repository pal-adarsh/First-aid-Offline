/**
 * useLanguage Hook
 * 
 * Manages language state and provides translations throughout the app.
 * Supports offline language switching as all translations are stored locally.
 * 
 * This hook now uses LanguageContext for global state management,
 * ensuring all components react instantly to language changes.
 */

'use client';

import { useLanguageContext } from '@/contexts/LanguageContext';

/**
 * Hook for accessing language state and translations
 * Must be used within LanguageProvider (wrapped in ClientProviders)
 */
export function useLanguage() {
  return useLanguageContext();
}
