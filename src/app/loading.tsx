/**
 * Loading Component
 * 
 * Global loading indicator for page transitions and async operations.
 * Provides smooth visual feedback during navigation.
 */

'use client';

import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

export default function Loading() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        {/* Animated loader */}
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="inline-block mb-4"
        >
          <Loader2 className="w-16 h-16 text-blue-500" />
        </motion.div>

        {/* Loading text with pulse animation */}
        <motion.p
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="text-white text-xl font-medium"
        >
          Loading...
        </motion.p>
      </motion.div>
    </div>
  );
}
