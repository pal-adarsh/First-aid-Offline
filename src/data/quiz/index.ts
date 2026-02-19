import { englishQuizQuestions } from './english';
import { hindiQuizQuestions } from './hindi';
import { marathiQuizQuestions } from './marathi';

export type { QuizQuestion } from './english';

/**
 * Get quiz questions based on the selected language
 * @param language - The language code ('en', 'hi', 'mr')
 * @returns Array of quiz questions in the requested language
 */
export function getQuizQuestions(language: string) {
  switch (language) {
    case 'hi':
      return hindiQuizQuestions;
    case 'mr':
      return marathiQuizQuestions;
    case 'en':
    default:
      return englishQuizQuestions;
  }
}
