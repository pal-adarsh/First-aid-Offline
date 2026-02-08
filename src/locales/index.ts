/**
 * Language Index File
 * 
 * Exports all language translations and provides helper functions
 * for language management across the application.
 */

import { SupportedLanguage, Translations, LanguageOption } from '@/types';
import { en } from './en';
import { hi } from './hi';
import { mr } from './mr';

/**
 * All translations mapped by language code
 */
export const translations: Record<SupportedLanguage, Translations> = {
  en,
  hi,
  mr,
};

/**
 * Available language options for the UI
 */
export const languageOptions: LanguageOption[] = [
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    flag: '🇬🇧',
  },
  {
    code: 'hi',
    name: 'Hindi',
    nativeName: 'हिंदी',
    flag: '🇮🇳',
  },
  {
    code: 'mr',
    name: 'Marathi',
    nativeName: 'मराठी',
    flag: '🇮🇳',
  },
];

/**
 * Get translations for a specific language
 * Falls back to English if language not found
 */
export function getTranslations(lang: SupportedLanguage): Translations {
  return translations[lang] || translations.en;
}

/**
 * Default language
 */
export const DEFAULT_LANGUAGE: SupportedLanguage = 'en';

export { en, hi, mr };
