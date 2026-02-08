/**
 * useLanguage Hook
 * 
 * Manages language state and provides translations throughout the app.
 * Supports offline language switching as all translations are stored locally.
 */

'use client';

import { useState, useEffect, useCallback } from 'react';
import { SupportedLanguage, Translations } from '@/types';
import { getTranslations, languageOptions, DEFAULT_LANGUAGE } from '@/locales';
import { getLanguage, saveLanguage } from '@/lib/storage';

interface UseLanguageReturn {
  language: SupportedLanguage;
  translations: Translations;
  t: Translations;  // Shorthand alias
  setLanguage: (lang: SupportedLanguage) => void;
  languageOptions: typeof languageOptions;
  isLoading: boolean;
}

/**
 * Hook for managing language/translations
 */
export function useLanguage(): UseLanguageReturn {
  const [language, setLanguageState] = useState<SupportedLanguage>(DEFAULT_LANGUAGE);
  const [isLoading, setIsLoading] = useState(true);
  
  // Load saved language on mount
  useEffect(() => {
    const savedLanguage = getLanguage();
    setLanguageState(savedLanguage);
    setIsLoading(false);
  }, []);
  
  // Change language and persist
  const setLanguage = useCallback((lang: SupportedLanguage) => {
    setLanguageState(lang);
    saveLanguage(lang);
    
    // Update document language for accessibility
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
  }, []);
  
  const translations = getTranslations(language);
  
  return {
    language,
    translations,
    t: translations,
    setLanguage,
    languageOptions,
    isLoading,
  };
}
