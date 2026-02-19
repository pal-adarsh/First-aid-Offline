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
  Sparkles,
  Zap,
  Target,
} from 'lucide-react';
import { Button, QuizScenarioCard, QuizFullStartCard } from '@/components/ui';
import { useLanguage, useOffline } from '@/hooks';
import { getQuizQuestions, QuizQuestion } from '@/data/quiz';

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
  const { t, language } = useLanguage();
  const { isOnline } = useOffline();
  const isOffline = !isOnline;
  const [mounted, setMounted] = useState(false);

  // Get language-specific quiz questions
  const allQuestions = useMemo(() => {
    return getQuizQuestions(language);
  }, [language]);

  const [gameState, setGameState] = useState<'start' | 'playing' | 'result'>('start');
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<{ questionId: string; correct: boolean }[]>([]);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Get unique scenarios
  const scenarios = Array.from(new Set(allQuestions.map(q => q.category))).map(category => {
    const question = allQuestions.find(q => q.category === category)!;
    return {
      name: category,
      icon: question.categoryIcon,
      count: allQuestions.filter(q => q.category === category).length,
    };
  });

  // Initialize questions
  const startQuiz = (scenario?: string) => {
    let questionsToUse = scenario
      ? allQuestions.filter(q => q.category === scenario)
      : allQuestions;

    const shuffled = shuffleArray(questionsToUse).slice(0, 10);
    setQuestions(shuffled);
    setSelectedScenario(scenario || null);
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

  const handleNextQuestion = () => {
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
    <div className="min-h-screen bg-linear-to-b from-slate-900 via-slate-900 to-slate-800 relative">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-500 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.05, 0.08, 0.05],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl"
        />
      </div>

      {/* Offline Indicator */}


      {/* Navbar */}


      {/* Main Content */}
      <main className="relative max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          {/* Start Screen */}
          {gameState === 'start' && (
            <motion.div
              key="start"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-8xl mx-auto"
            >
              {/* Header Section */}
              <div className="text-center mb-12">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.2 }}
                  className="relative inline-block mb-10"
                >
                  <div className="absolute inset-0 bg-blue-500 rounded-4xl blur-2xl opacity-20 animate-pulse" />
                  <div className="relative w-32 h-32 bg-linear-to-br from-blue-600 via-indigo-600 to-purple-700 rounded-4xl flex items-center justify-center mx-auto shadow-2xl border-2 border-white/20">
                    <motion.div
                      animate={{
                        rotate: [0, 10, -10, 0],
                        scale: [1, 1.1, 0.9, 1],
                      }}
                      transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <Brain className="w-16 h-16 text-white" />
                    </motion.div>
                  </div>
                </motion.div>

                <h1
                  className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight"
                  style={{ fontFamily: 'var(--font-orbitron)' }}
                >
                  <motion.span
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="inline-block"
                  >
                    KNOWLEDGE
                  </motion.span>
                  {' '}
                  <motion.span
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="inline-block bg-linear-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent"
                  >
                    FORGE
                  </motion.span>
                </h1>

                <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto font-rajdhani leading-relaxed">
                  {t.quiz.subtitle}
                </p>

                {/* Hero Feature Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16 px-4">
                  {[
                    { icon: '🎯', label: '15 SCENARIOS', sub: 'Focused Training', color: 'border-blue-500/30' },
                    { icon: '⚡', label: 'TEN STRETCH', sub: 'Rapid Rounds', color: 'border-purple-500/30' },
                    { icon: '📜', label: 'EXPLANATIONS', sub: 'Evidence Based', color: 'border-indigo-500/30' },
                  ].map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      className={`p-6 bg-white/5 backdrop-blur-md rounded-3xl border-2 ${item.color} flex flex-col items-center text-center`}
                    >
                      <span className="text-3xl mb-3">{item.icon}</span>
                      <span className="text-white font-bold font-orbitron text-sm tracking-wider">{item.label}</span>
                      <span className="text-slate-400 text-xs font-rajdhani uppercase tracking-widest mt-1">{item.sub}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Main Selection Area */}
              <div className="space-y-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2 border-b border-white/10 mx-4">
                  <div>
                    <h2 className="text-3xl font-bold text-white font-orbitron">{t.quiz.theChallenges}</h2>
                    <p className="text-slate-400 font-rajdhani">{t.quiz.selectExpertise}</p>
                  </div>
                  <div className="flex items-center gap-2 text-blue-400 font-rajdhani text-sm uppercase tracking-widest font-bold">
                    <Sparkles className="w-4 h-4" />
                    <span>15 Expert Level Scenarios</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-4">
                  {/* Mastery Challenge Card - Spans Multiple Columns on Desktop */}
                  <QuizFullStartCard onClick={() => startQuiz()} />

                  {/* Topic specific cards */}
                  {scenarios.map((scenario, index) => (
                    <QuizScenarioCard
                      key={scenario.name}
                      name={scenario.name}
                      icon={scenario.icon}
                      count={scenario.count}
                      index={index}
                      onClick={() => startQuiz(scenario.name)}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-20 text-center pb-12">
                <Link href="/home" className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 rounded-2xl text-slate-400 hover:text-white transition-all border border-white/10 group">
                  <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                  <span className="font-rajdhani font-bold uppercase tracking-widest">{t.quiz.returnHub}</span>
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
              className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-6 md:p-8 border border-white/20"
            >
              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-white/70 text-sm font-semibold mb-3">
                  <span className="flex items-center gap-2">
                    <Brain className="w-4 h-4" />
                    {t.quiz.question} {currentQuestionIndex + 1} {t.quiz.of} {questions.length}
                  </span>
                  <button
                    onClick={() => setGameState('result')}
                    className="text-xs sm:text-sm px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 border border-red-500/40 text-red-300 hover:text-red-200 transition-all active:scale-95"
                  >
                    {t.quiz.endQuiz}
                  </button>
                  <span className="flex items-center gap-2">
                    <Target className="w-4 h-4" />
                    {t.quiz.score}: {score}
                  </span>
                </div>
                <div className="h-3 bg-white/10 rounded-full overflow-hidden shadow-inner">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`,
                    }}
                    transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                    className="h-full bg-linear-to-r from-blue-500 via-purple-500 to-pink-500 shadow-lg"
                  />
                </div>
              </div>

              {/* Category Badge */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 300, delay: 0.1 }}
                className="flex items-center gap-3 mb-6 px-4 py-2 bg-linear-to-r from-purple-500/20 to-blue-500/20 rounded-2xl border border-purple-500/30 w-fit"
              >
                <span className="text-3xl">{currentQuestion.categoryIcon}</span>
                <span className="text-white font-semibold">{currentQuestion.category}</span>
              </motion.div>

              {/* Question */}
              <motion.h2
                key={currentQuestion.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-6 sm:mb-8 leading-relaxed"
              >
                {currentQuestion.question}
              </motion.h2>

              {/* Options */}
              <div className="space-y-4 mb-6">
                {currentQuestion.options.map((option, index) => {
                  const isSelected = selectedAnswer === index;
                  const isCorrect = currentQuestion.correctAnswer === index;
                  const showResult = showExplanation;

                  return (
                    <motion.button
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      whileHover={!showExplanation ? { scale: 1.02, x: 8 } : {}}
                      whileTap={!showExplanation ? { scale: 0.98 } : {}}
                      onClick={() => handleAnswerSelect(index)}
                      disabled={showExplanation}
                      className={`w-full p-4 sm:p-5 rounded-2xl text-left transition-all duration-300 border-2 touch-manipulation ${showResult
                        ? isCorrect
                          ? 'bg-green-500/20 border-green-500 text-white shadow-lg shadow-green-500/20'
                          : isSelected
                            ? 'bg-red-500/20 border-red-500 text-white shadow-lg shadow-red-500/20'
                            : 'bg-white/5 border-white/10 text-white/50'
                        : isSelected
                          ? 'bg-blue-500/30 border-blue-500 text-white shadow-lg shadow-blue-500/20'
                          : 'bg-white/5 border-white/20 text-white hover:bg-white/10 hover:border-white/30 hover:shadow-xl'
                        }`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4 flex-1">
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.3 + index * 0.1 + 0.2, type: 'spring', stiffness: 500 }}
                            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${showResult
                              ? isCorrect
                                ? 'bg-green-500 text-white'
                                : isSelected
                                  ? 'bg-red-500 text-white'
                                  : 'bg-white/10 text-white/40'
                              : 'bg-blue-500/30 text-white'
                              }`}
                          >
                            {String.fromCharCode(65 + index)}
                          </motion.div>
                          <span className="font-medium text-lg">{option}</span>
                        </div>
                        {showResult && isCorrect && (
                          <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: 'spring', stiffness: 500 }}
                          >
                            <Check className="w-6 h-6 text-green-400" />
                          </motion.div>
                        )}
                        {showResult && isSelected && !isCorrect && (
                          <motion.div
                            initial={{ scale: 0, rotate: 180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: 'spring', stiffness: 500 }}
                          >
                            <X className="w-6 h-6 text-red-400" />
                          </motion.div>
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
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className={`p-6 rounded-2xl mb-6 border-2 shadow-lg ${selectedAnswer === currentQuestion.correctAnswer
                      ? 'bg-green-500/10 border-green-500/50 shadow-green-500/20'
                      : 'bg-amber-500/10 border-amber-500/50 shadow-amber-500/20'
                      }`}
                  >
                    <div className="flex items-start gap-4">
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 500, delay: 0.2 }}
                        className={`mt-0.5 p-2 rounded-full ${selectedAnswer === currentQuestion.correctAnswer
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-amber-500/20 text-amber-400'
                          }`}
                      >
                        {selectedAnswer === currentQuestion.correctAnswer ? (
                          <Check className="w-5 h-5" />
                        ) : (
                          <AlertTriangle className="w-5 h-5" />
                        )}
                      </motion.div>
                      <div className="flex-1">
                        <motion.p
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 }}
                          className={`font-bold text-lg mb-2 ${selectedAnswer === currentQuestion.correctAnswer
                            ? 'text-green-400'
                            : 'text-amber-400'
                            }`}
                        >
                          {selectedAnswer === currentQuestion.correctAnswer
                            ? t.quiz.correctFeedback
                            : t.quiz.incorrectFeedback}
                        </motion.p>
                        <motion.p
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.4 }}
                          className="text-white/90 leading-relaxed"
                        >
                          {currentQuestion.explanation}
                        </motion.p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Next Button */}
              {showExplanation && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    onClick={handleNextQuestion}
                    rightIcon={<ChevronRight className="w-5 h-5" />}
                    className="bg-linear-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg"
                  >
                    {currentQuestionIndex < questions.length - 1 ? t.quiz.nextQuestion : t.quiz.seeResults}
                  </Button>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Results Screen */}
          {gameState === 'result' && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="text-center bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20"
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
                className="mb-8"
              >
                <motion.span
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="text-8xl md:text-9xl inline-block"
                >
                  {getScoreMessage().emoji}
                </motion.span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-4xl md:text-5xl font-bold text-white mb-4"
                style={{ fontFamily: 'var(--font-orbitron)' }}
              >
                {t.quiz.quizComplete}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-white/80 text-lg mb-8"
              >
                {getScoreMessage().message}
              </motion.p>

              {/* Score Display */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, delay: 0.5 }}
                className="inline-flex items-center gap-6 p-8 bg-linear-to-br from-blue-500/20 to-purple-500/20 rounded-3xl mb-8 border-2 border-blue-500/30 shadow-xl"
              >
                <div className="text-center">
                  <motion.p
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6, type: 'spring', stiffness: 300 }}
                    className="text-6xl font-bold bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
                  >
                    {score}
                  </motion.p>
                  <p className="text-white/70 text-sm font-semibold mt-2">{t.quiz.correct}</p>
                </div>
                <div className="w-px h-20 bg-linear-to-b from-transparent via-white/30 to-transparent" />
                <div className="text-center">
                  <motion.p
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7, type: 'spring', stiffness: 300 }}
                    className="text-6xl font-bold text-white"
                  >
                    {questions.length}
                  </motion.p>
                  <p className="text-white/70 text-sm font-semibold mt-2">{t.quiz.total}</p>
                </div>
              </motion.div>

              {/* Score Breakdown */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="p-6 bg-linear-to-br from-green-500/20 to-emerald-600/20 border-2 border-green-500/40 rounded-2xl shadow-lg"
                >
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Check className="w-8 h-8 text-green-400 mx-auto mb-3" />
                  </motion.div>
                  <p className="text-green-400 font-bold text-lg">{score} {t.quiz.correct}</p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="p-6 bg-linear-to-br from-red-500/20 to-rose-600/20 border-2 border-red-500/40 rounded-2xl shadow-lg"
                >
                  <motion.div
                    animate={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <X className="w-8 h-8 text-red-400 mx-auto mb-3" />
                  </motion.div>
                  <p className="text-red-400 font-bold text-lg">{questions.length - score} {t.quiz.incorrect}</p>
                </motion.div>
              </div>

              {/* Actions */}
              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.0 }}
                >
                  <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    onClick={() => startQuiz()}
                    leftIcon={<RefreshCw className="w-5 h-5" />}
                    className="bg-linear-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg"
                  >
                    {t.quiz.tryAgain}
                  </Button>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1 }}
                >
                  <Link href="/emergency" className="block">
                    <Button variant="outline" size="lg" fullWidth className="border-white/30 hover:bg-white/10">
                      {t.quiz.practiceScenarios}
                    </Button>
                  </Link>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                >
                  <Link href="/home" className="block">
                    <Button variant="ghost" size="lg" fullWidth className="hover:bg-white/5">
                      <Home className="w-5 h-5 mr-2" /> {t.common.back}
                    </Button>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

