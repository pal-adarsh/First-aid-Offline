/**
 * Emergency Page Loading Component
 */

'use client';

import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';

export default function EmergencyLoading() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center"
      >
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="inline-block mb-4"
        >
          <AlertTriangle className="w-16 h-16 text-red-500" />
        </motion.div>
        <p className="text-white text-xl font-medium">Loading Emergency Guides...</p>
      </motion.div>
    </div>
  );
}
