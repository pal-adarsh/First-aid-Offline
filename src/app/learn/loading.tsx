'use client';

import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';

export default function LearnLoading() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="inline-block mb-4"
        >
          <BookOpen className="w-16 h-16 text-green-500" />
        </motion.div>
        <p className="text-white text-xl">Loading Learning Materials...</p>
      </motion.div>
    </div>
  );
}
