/**
 * Quiz Page
 *
 * Interactive first-aid quiz module.
 * Features:
 * - MCQ questions based on emergency scenarios
 * - Scenario-based questions
 * - Do/Don't identification
 * - Immediate feedback with explanations
 * - Progress tracking
 * - Clean, educational UI
 */

'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowLeft,
  Check,
  X,
  RefreshCw,
  Trophy,
  Brain,
  AlertTriangle,
  ChevronRight,
  Home,
} from 'lucide-react';
import { Navbar, Button, OfflineIndicator } from '@/components/ui';
import { useLanguage, useOffline } from '@/hooks';

interface QuizQuestion {
  id: string;
  category: string;
  categoryIcon: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  type: 'mcq' | 'true-false' | 'do-dont';
}

// Quiz questions based on emergency scenarios
const allQuestions: QuizQuestion[] = [
  // Snake Bite
  {
    id: 'sb1',
    category: 'Snake Bite',
    categoryIcon: '🐍',
    question: 'What should you do first when someone is bitten by a snake?',
    options: [
      'Suck out the venom',
      'Keep the victim calm and still',
      'Apply a tight tourniquet',
      'Cut the wound',
    ],
    correctAnswer: 1,
    explanation:
      'Keeping calm prevents increased heart rate which would spread venom faster. Never suck venom or cut the wound.',
    type: 'mcq',
  },
  {
    id: 'sb2',
    category: 'Snake Bite',
    categoryIcon: '🐍',
    question: 'You should apply ice directly on a snake bite wound.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'Ice can cause additional tissue damage. Keep the bite area below heart level instead.',
    type: 'true-false',
  },
  {
    id: 'sb3',
    category: 'Snake Bite',
    categoryIcon: '🐍',
    question: 'Where should the bitten area be positioned?',
    options: [
      'Above heart level',
      'At heart level',
      'Below heart level',
      'Position does not matter',
    ],
    correctAnswer: 2,
    explanation:
      'Keeping the bite below heart level slows venom circulation through the body.',
    type: 'mcq',
  },

  // Burns
  {
    id: 'b1',
    category: 'Burns',
    categoryIcon: '🔥',
    question: 'For how long should you cool a burn with running water?',
    options: ['1-2 minutes', '5 minutes', '10-20 minutes', '30+ minutes'],
    correctAnswer: 2,
    explanation:
      'Cool running water for 10-20 minutes helps reduce tissue damage. Not too short, not too long.',
    type: 'mcq',
  },
  {
    id: 'b2',
    category: 'Burns',
    categoryIcon: '🔥',
    question: 'Applying butter or oil to a burn is an effective first aid treatment.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'Never apply butter, oil, or toothpaste. These trap heat and increase damage. Use cool water.',
    type: 'true-false',
  },
  {
    id: 'b3',
    category: 'Burns',
    categoryIcon: '🔥',
    question: 'What should you NOT do when treating a burn?',
    options: [
      'Run cool water over the burn',
      'Remove jewelry near the burn',
      'Burst any blisters',
      'Cover with cling film',
    ],
    correctAnswer: 2,
    explanation:
      'Never burst blisters as they protect against infection. Let them heal naturally.',
    type: 'mcq',
  },

  // Heatstroke
  {
    id: 'h1',
    category: 'Heatstroke',
    categoryIcon: '☀️',
    question: 'Which of these is a symptom of heatstroke?',
    options: [
      'Cold, clammy skin',
      'Hot, dry skin and confusion',
      'Low heart rate',
      'Excessive sweating',
    ],
    correctAnswer: 1,
    explanation:
      'Heatstroke causes hot, dry skin, confusion, rapid heartbeat. Unlike heat exhaustion, sweating often stops.',
    type: 'mcq',
  },
  {
    id: 'h2',
    category: 'Heatstroke',
    categoryIcon: '☀️',
    question: 'Heatstroke is a life-threatening medical emergency.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'True! Heatstroke can be fatal. Call 112 immediately and cool the person rapidly.',
    type: 'true-false',
  },
  {
    id: 'h3',
    category: 'Heatstroke',
    categoryIcon: '☀️',
    question: 'Where should you apply ice packs for rapid cooling?',
    options: [
      'Forehead only',
      'Neck, armpits, and groin',
      'Chest and stomach',
      'Hands and feet',
    ],
    correctAnswer: 1,
    explanation:
      'Apply ice to neck, armpits, and groin where major blood vessels are close to the skin surface.',
    type: 'mcq',
  },

  // Fractures
  {
    id: 'f1',
    category: 'Fractures',
    categoryIcon: '🦴',
    question: 'What does R.I.C.E. stand for in first aid?',
    options: [
      'Run, Ice, Call, Elevate',
      'Rest, Ice, Compression, Elevation',
      'Rest, Immobilize, Cover, Elevate',
      'Reduce, Inspect, Clean, Evaluate',
    ],
    correctAnswer: 1,
    explanation:
      'R.I.C.E. = Rest, Ice, Compression, Elevation. Standard treatment for sprains and minor injuries.',
    type: 'mcq',
  },
  {
    id: 'f2',
    category: 'Fractures',
    categoryIcon: '🦴',
    question: 'You should try to straighten a fractured limb before applying a splint.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'Never try to straighten a fracture. Support it in the position found to prevent further damage.',
    type: 'true-false',
  },
  {
    id: 'f3',
    category: 'Fractures',
    categoryIcon: '🦴',
    question: 'How long should you apply ice for a suspected fracture?',
    options: ['5 minutes', '15-20 minutes', '1 hour', 'Do not apply ice'],
    correctAnswer: 1,
    explanation:
      'Apply ice wrapped in cloth for 15-20 minutes. Never apply ice directly to skin.',
    type: 'mcq',
  },

  // Bleeding
  {
    id: 'bl1',
    category: 'Bleeding',
    categoryIcon: '🩸',
    question: 'What is the first step to control severe bleeding?',
    options: [
      'Apply a tourniquet',
      'Apply direct pressure with a clean cloth',
      'Wash the wound thoroughly',
      'Remove any debris from the wound',
    ],
    correctAnswer: 1,
    explanation:
      'Direct pressure is the most effective way to stop bleeding. Press firmly and do not lift to check.',
    type: 'mcq',
  },
  {
    id: 'bl2',
    category: 'Bleeding',
    categoryIcon: '🩸',
    question: 'If blood soaks through the bandage, you should remove it and apply a new one.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'Never remove the first bandage as it disrupts clotting. Add more layers on top instead.',
    type: 'true-false',
  },
  {
    id: 'bl3',
    category: 'Bleeding',
    categoryIcon: '🩸',
    question: 'How should you position a bleeding limb if there is no fracture?',
    options: [
      'Below heart level',
      'At heart level',
      'Above heart level',
      'Position does not matter',
    ],
    correctAnswer: 2,
    explanation:
      'Elevating the wound above heart level helps reduce blood flow to the area and slow bleeding.',
    type: 'mcq',
  },

  // Fainting
  {
    id: 'fa1',
    category: 'Fainting',
    categoryIcon: '😵',
    question: 'When someone faints, you should immediately pour water on their face.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'Never pour water on face. Lay them on back, raise legs about 12 inches, and loosen tight clothing.',
    type: 'true-false',
  },
  {
    id: 'fa2',
    category: 'Fainting',
    categoryIcon: '😵',
    question: 'How should you position someone who has fainted?',
    options: [
      'Seated upright',
      'On their back with legs elevated',
      'On their stomach',
      'Standing with support',
    ],
    correctAnswer: 1,
    explanation:
      'Laying on back with legs elevated helps blood flow return to the brain.',
    type: 'mcq',
  },

  // Fatigue
  {
    id: 'ft1',
    category: 'Fatigue',
    categoryIcon: '😰',
    question: 'What is the first thing to do for someone experiencing physical exhaustion?',
    options: [
      'Give them energy drinks',
      'Stop all activity and rest in a cool area',
      'Have them walk around slowly',
      'Apply cold water to their face',
    ],
    correctAnswer: 1,
    explanation:
      'Stop activity immediately and move to a cool, shaded area. Hydrate slowly with small sips.',
    type: 'mcq',
  },

  // Dehydration
  {
    id: 'd1',
    category: 'Dehydration',
    categoryIcon: '💧',
    question: 'What is the best treatment for dehydration?',
    options: [
      'Drink a large amount of water quickly',
      'Oral Rehydration Solution (ORS)',
      'Coffee or tea',
      'Alcohol',
    ],
    correctAnswer: 1,
    explanation:
      'ORS is the most effective treatment. If unavailable, use: 1L water + 6 tsp sugar + ½ tsp salt.',
    type: 'mcq',
  },
  {
    id: 'd2',
    category: 'Dehydration',
    categoryIcon: '💧',
    question: 'Dark urine is a sign of good hydration.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'Dark urine indicates dehydration. Well-hydrated urine should be pale yellow to clear.',
    type: 'true-false',
  },
];

// Shuffle array function
function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

export default function QuizPage() {
  const { t } = useLanguage();
  const isOffline = useOffline();

  const [gameState, setGameState] = useState<'start' | 'playing' | 'result'>('start');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<{ questionId: string; correct: boolean }[]>([]);

  // Initialize questions
  const startQuiz = () => {
    const shuffled = shuffleArray(allQuestions).slice(0, 10);
    setQuestions(shuffled);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setAnswers([]);
    setGameState('playing');
  };

  const currentQuestion = questions[currentQuestionIndex];

  const handleAnswerSelect = (answerIndex: number) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(answerIndex);
    setShowExplanation(true);

    const isCorrect = answerIndex === currentQuestion.correctAnswer;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    setAnswers((prev) => [
      ...prev,
      { questionId: currentQuestion.id, correct: isCorrect },
    ]);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setGameState('result');
    }
  };

  const getScoreMessage = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 90) return { emoji: '🏆', message: 'Excellent! You\'re a first-aid expert!' };
    if (percentage >= 70) return { emoji: '🌟', message: 'Great job! You know your first aid well.' };
    if (percentage >= 50) return { emoji: '👍', message: 'Good effort! Keep learning.' };
    return { emoji: '📚', message: 'Keep practicing! Knowledge saves lives.' };
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800">
      {/* Offline Indicator */}
      <AnimatePresence>
        {isOffline && (
          <motion.div
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            exit={{ y: -100 }}
            className="fixed top-16 left-0 right-0 z-40"
          >
            <OfflineIndicator />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {/* Start Screen */}
          {gameState === 'start' && (
            <motion.div
              key="start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.2 }}
                className="inline-block mb-8"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center mx-auto">
                  <Brain className="w-12 h-12 text-white" />
                </div>
              </motion.div>

              <h1
                className="text-3xl md:text-4xl font-bold text-white mb-4"
                style={{ fontFamily: 'var(--font-orbitron)' }}
              >
                First Aid Quiz
              </h1>

              <p className="text-white/70 mb-8 max-w-md mx-auto">
                Test your first-aid knowledge with questions based on real emergency scenarios.
                Learn life-saving skills while you play!
              </p>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  { icon: '❓', label: '10 Questions' },
                  { icon: '📚', label: '8 Categories' },
                  { icon: '💡', label: 'Explanations' },
                ].map((item) => (
                  <div key={item.label} className="p-4 bg-white/5 rounded-xl">
                    <span className="text-2xl mb-2 block">{item.icon}</span>
                    <span className="text-white/60 text-sm">{item.label}</span>
                  </div>
                ))}
              </div>

              <Button
                variant="primary"
                size="lg"
                onClick={startQuiz}
                className="bg-gradient-to-r from-blue-500 to-purple-600"
              >
                Start Quiz
              </Button>

              <div className="mt-6">
                <Link href="/home">
                  <span className="text-white/50 hover:text-white/70 transition-colors inline-flex items-center gap-1">
                    <Home className="w-4 h-4" /> Back to Home
                  </span>
                </Link>
              </div>
            </motion.div>
          )}

          {/* Quiz Screen */}
          {gameState === 'playing' && currentQuestion && (
            <motion.div
              key="playing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex justify-between text-white/60 text-sm mb-2">
                  <span>
                    Question {currentQuestionIndex + 1} of {questions.length}
                  </span>
                  <span>Score: {score}</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`,
                    }}
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-600"
                  />
                </div>
              </div>

              {/* Category Badge */}
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">{currentQuestion.categoryIcon}</span>
                <span className="text-white/60 font-medium">{currentQuestion.category}</span>
              </div>

              {/* Question */}
              <motion.h2
                key={currentQuestion.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-xl md:text-2xl font-bold text-white mb-8"
              >
                {currentQuestion.question}
              </motion.h2>

              {/* Options */}
              <div className="space-y-3 mb-6">
                {currentQuestion.options.map((option, index) => {
                  const isSelected = selectedAnswer === index;
                  const isCorrect = currentQuestion.correctAnswer === index;
                  const showResult = showExplanation;

                  return (
                    <motion.button
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => handleAnswerSelect(index)}
                      disabled={showExplanation}
                      className={`w-full p-4 rounded-xl text-left transition-all ${
                        showResult
                          ? isCorrect
                            ? 'bg-green-500/20 border-2 border-green-500 text-white'
                            : isSelected
                            ? 'bg-red-500/20 border-2 border-red-500 text-white'
                            : 'bg-white/5 border border-white/10 text-white/50'
                          : isSelected
                          ? 'bg-blue-500/20 border-2 border-blue-500 text-white'
                          : 'bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{option}</span>
                        {showResult && isCorrect && (
                          <Check className="w-5 h-5 text-green-400" />
                        )}
                        {showResult && isSelected && !isCorrect && (
                          <X className="w-5 h-5 text-red-400" />
                        )}
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Explanation */}
              <AnimatePresence>
                {showExplanation && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`p-4 rounded-xl mb-6 ${
                      selectedAnswer === currentQuestion.correctAnswer
                        ? 'bg-green-500/10 border border-green-500/30'
                        : 'bg-amber-500/10 border border-amber-500/30'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`mt-0.5 ${
                          selectedAnswer === currentQuestion.correctAnswer
                            ? 'text-green-400'
                            : 'text-amber-400'
                        }`}
                      >
                        {selectedAnswer === currentQuestion.correctAnswer ? (
                          <Check className="w-5 h-5" />
                        ) : (
                          <AlertTriangle className="w-5 h-5" />
                        )}
                      </div>
                      <div>
                        <p
                          className={`font-bold mb-1 ${
                            selectedAnswer === currentQuestion.correctAnswer
                              ? 'text-green-400'
                              : 'text-amber-400'
                          }`}
                        >
                          {selectedAnswer === currentQuestion.correctAnswer
                            ? 'Correct!'
                            : 'Not quite right'}
                        </p>
                        <p className="text-white/70">{currentQuestion.explanation}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Next Button */}
              {showExplanation && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    onClick={handleNext}
                    rightIcon={<ChevronRight className="w-5 h-5" />}
                  >
                    {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'See Results'}
                  </Button>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Results Screen */}
          {gameState === 'result' && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.2 }}
                className="mb-8"
              >
                <span className="text-8xl">{getScoreMessage().emoji}</span>
              </motion.div>

              <h1
                className="text-3xl font-bold text-white mb-4"
                style={{ fontFamily: 'var(--font-orbitron)' }}
              >
                Quiz Complete!
              </h1>

              <p className="text-white/70 mb-2">{getScoreMessage().message}</p>

              {/* Score Display */}
              <div className="inline-flex items-center gap-4 p-6 bg-white/5 rounded-2xl mb-8">
                <div className="text-center">
                  <p className="text-5xl font-bold text-white">{score}</p>
                  <p className="text-white/60 text-sm">Correct</p>
                </div>
                <div className="w-px h-16 bg-white/20" />
                <div className="text-center">
                  <p className="text-5xl font-bold text-white">{questions.length}</p>
                  <p className="text-white/60 text-sm">Total</p>
                </div>
              </div>

              {/* Score Breakdown */}
              <div className="grid grid-cols-2 gap-3 mb-8">
                <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-xl">
                  <Check className="w-6 h-6 text-green-400 mx-auto mb-2" />
                  <p className="text-green-400 font-bold">{score} Correct</p>
                </div>
                <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
                  <X className="w-6 h-6 text-red-400 mx-auto mb-2" />
                  <p className="text-red-400 font-bold">{questions.length - score} Incorrect</p>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={startQuiz}
                  leftIcon={<RefreshCw className="w-5 h-5" />}
                  className="bg-gradient-to-r from-blue-500 to-purple-600"
                >
                  Try Again
                </Button>

                <Link href="/emergency" className="block">
                  <Button variant="outline" size="lg" fullWidth>
                    Practice Emergency Scenarios
                  </Button>
                </Link>

                <Link href="/home" className="block">
                  <Button variant="ghost" size="lg" fullWidth>
                    <Home className="w-5 h-5 mr-2" /> Back to Home
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
