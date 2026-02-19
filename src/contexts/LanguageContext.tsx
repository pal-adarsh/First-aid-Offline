/**
 * Language Context
 * 
 * Provides global language state management for the entire application.
 * Ensures all components react to language changes instantly.
 * Works offline as all translations are stored locally.
 */

'use client';

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { SupportedLanguage, Translations } from '@/types';
import { getTranslations, languageOptions, DEFAULT_LANGUAGE } from '@/locales';
import { getLanguage, saveLanguage } from '@/lib/storage';

interface LanguageContextValue {
  language: SupportedLanguage;
  translations: Translations;
  t: Translations;  // Shorthand alias
  setLanguage: (lang: SupportedLanguage) => void;
  languageOptions: typeof languageOptions;
  isLoading: boolean;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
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
    console.log('[LanguageContext] Changing language to:', lang);
    setLanguageState(lang);
    saveLanguage(lang);
    
    // Update document language for accessibility
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
    
    // Force storage event for cross-tab sync (though not needed for single tab)
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('languagechange', { detail: { language: lang } }));
    }
  }, []);
  
  const translations = getTranslations(language);
  
  const value: LanguageContextValue = {
    language,
    translations,
    t: translations,
    setLanguage,
    languageOptions,
    isLoading,
  };
  
  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

/**
 * Hook to access language context
 * Must be used within LanguageProvider
 */
export function useLanguageContext(): LanguageContextValue {
  const context = useContext(LanguageContext);
  
  if (context === undefined) {
    throw new Error('useLanguageContext must be used within a LanguageProvider');
  }
  
  return context;
}
