import { ScenarioTextContent, englishScenarios } from './english';
import { hindiScenarios } from './hindi';
import { marathiScenarios } from './marathi';
import { SupportedLanguage } from '@/types';

/**
 * Get learn page scenarios based on language
 */
export function getLearnScenarios(language: SupportedLanguage): ScenarioTextContent[] {
  switch (language) {
    case 'hi':
      return hindiScenarios;
    case 'mr':
      return marathiScenarios;
    case 'en':
    default:
      return englishScenarios;
  }
}

export type { ScenarioTextContent };
export { englishScenarios, hindiScenarios, marathiScenarios };
