/**
 * Emergency Guidance Loading Component
 * 
 * Shows a fast loading skeleton while the dynamic route params resolve.
 * Prevents blank/frozen screen on mobile, especially offline.
 */

'use client';

import { motion } from 'framer-motion';
import { ShieldAlert } from 'lucide-react';

export default function EmergencyGuidanceLoading() {
    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center"
            >
                <motion.div
                    animate={{
                        scale: [1, 1.15, 1],
                        opacity: [0.7, 1, 0.7],
                    }}
                    transition={{
                        duration: 1.2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                    className="inline-block mb-6"
                >
                    <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center border border-red-500/30">
                        <ShieldAlert className="w-10 h-10 text-red-500" />
                    </div>
                </motion.div>
                <p className="text-white text-lg font-rajdhani font-bold uppercase tracking-widest">
                    Loading Protocol...
                </p>
                <p className="text-slate-500 text-xs font-rajdhani mt-2 uppercase tracking-widest">
                    Offline-First Mode Active
                </p>
            </motion.div>
        </div>
    );
}
