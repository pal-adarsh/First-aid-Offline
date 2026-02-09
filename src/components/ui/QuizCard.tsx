/**
 * Quiz Selection Card
 * 
 * Premium selection cards for the quiz module.
 */

'use client';

import { motion } from 'framer-motion';
import { Target, ChevronRight, Sparkles } from 'lucide-react';

interface QuizScenarioCardProps {
  name: string;
  icon: string;
  count: number;
  onClick: () => void;
  index: number;
}

export function QuizScenarioCard({
  name,
  icon,
  count,
  onClick,
  index,
}: QuizScenarioCardProps) {
  // Generate a distinct color based on the index or name
  const colors = [
    'from-blue-500/20 to-indigo-600/20 border-blue-500/30 text-blue-400',
    'from-purple-500/20 to-pink-600/20 border-purple-500/30 text-purple-400',
    'from-emerald-500/20 to-teal-600/20 border-emerald-500/30 text-emerald-400',
    'from-amber-500/20 to-orange-600/20 border-amber-500/30 text-amber-400',
    'from-rose-500/20 to-red-600/20 border-rose-500/30 text-rose-400',
    'from-sky-500/20 to-cyan-600/20 border-sky-500/30 text-sky-400',
  ];
  
  const colorStyle = colors[index % colors.length];

  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 + 0.5 }}
      whileHover={{ 
        scale: 1.02, 
        y: -5,
        backgroundColor: "rgba(255, 255, 255, 0.1)"
      }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`relative group overflow-hidden p-4 rounded-3xl border-2 transition-all duration-300 text-left backdrop-blur-md bg-linear-to-br ${colorStyle} hover:border-white/40`}
    >
      {/* Background Glow */}
      <div className="absolute top-0 right-0 -mr-8 -mt-8 w-24 h-24 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-colors" />
      
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-4">
          <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-2xl shadow-inner group-hover:scale-110 transition-transform duration-500">
            {icon}
          </div>
          <div className="bg-white/10 px-2 py-1 rounded-full flex items-center gap-1 border border-white/5">
            <Target className="w-3 h-3 text-white/70" />
            <span className="text-[10px] text-white/70 uppercase tracking-tighter font-bold">
              {count} Qs
            </span>
          </div>
        </div>

        <h3 className="text-white font-bold text-lg font-rajdhani leading-tight group-hover:text-white transition-colors">
          {name}
        </h3>
        
        <div className="mt-3 flex items-center justify-between text-white/40 group-hover:text-white/70 transition-colors">
          <span className="text-[10px] uppercase tracking-widest font-bold">Knowledge Check</span>
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>

      {/* Hover Light Effect */}
      <div className="absolute inset-0 bg-linear-to-tr from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </motion.button>
  );
}

export function QuizFullStartCard({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.8 }}
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="col-span-full md:col-span-2 relative group overflow-hidden p-6 rounded-4xl border-2 border-indigo-500/30 bg-linear-to-r from-indigo-600/20 via-blue-600/20 to-purple-600/20 backdrop-blur-xl hover:border-indigo-400 transition-all duration-500"
    >
      <div className="absolute inset-0 bg-linear-to-r from-indigo-500/10 via-transparent to-purple-500/10 opacity-50 group-hover:opacity-100 transition-opacity" />
      
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-linear-to-br from-indigo-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-indigo-500/20 shadow-2xl group-hover:rotate-6 transition-transform duration-500">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white font-orbitron">Mastery Challenge</h3>
            <p className="text-white/60 font-rajdhani">10 random questions from all categories</p>
          </div>
        </div>
        
        <div className="hidden sm:flex items-center gap-2 bg-indigo-500/30 px-6 py-3 rounded-2xl border border-indigo-400/30 group-hover:bg-indigo-500/50 transition-all">
          <span className="text-white font-bold font-rajdhani">START FULL QUIZ</span>
          <ChevronRight className="w-5 h-5 text-white animate-pulse" />
        </div>
      </div>
    </motion.button>
  );
}
