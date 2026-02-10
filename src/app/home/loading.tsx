'use client';

import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

export default function HomeLoading() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="inline-block mb-4"
        >
          <Loader2 className="w-16 h-16 text-blue-500" />
        </motion.div>
        <p className="text-white text-xl">Loading First Aid Help...</p>
      </motion.div>
    </div>
  );
}
