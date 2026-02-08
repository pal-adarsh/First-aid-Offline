/**
 * Emergency CTA Section Component
 * 
 * High-contrast call-to-action section to activate Emergency Mode.
 * Designed to feel urgent but calm.
 */

'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import { Translations } from '@/types';

interface EmergencyCTASectionProps {
  t: Translations;
}

export function EmergencyCTASection({ t }: EmergencyCTASectionProps) {
  return (
    <section className="py-28 bg-gradient-to-br from-red-600 via-red-700 to-red-900 relative overflow-hidden">
      {/* Enhanced background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>
      
      {/* Animated gradient orbs */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          x: [0, -80, 0],
          y: [0, 60, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl"
      />
      
      {/* Enhanced animated pulse rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {[1, 2, 3, 4].map((i) => (
          <motion.div
            key={i}
            className="absolute w-96 h-96 border-2 border-white/20 rounded-full"
            animate={{
              scale: [1, 2.5, 2.5],
              opacity: [0.6, 0, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: i * 0.8,
              ease: 'easeOut',
            }}
          />
        ))}
      </div>
      
      {/* Content with max-width */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 text-center">
        {/* Icon */}
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="inline-flex items-center justify-center w-20 h-20 mb-8 rounded-full bg-white/20 backdrop-blur-sm"
        >
          <AlertTriangle className="w-10 h-10 text-white" />
        </motion.div>
        
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-3xl md:text-5xl font-bold text-white mb-6"
          style={{ fontFamily: 'var(--font-orbitron)' }}
        >
          Need Help Right Now?
        </motion.h2>
        
        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-xl text-white/90 mb-10 max-w-2xl mx-auto"
        >
          Access step-by-step emergency guidance instantly. 
          Our Emergency Mode provides clear, simple instructions when you need them most.
        </motion.p>
        
        {/* Enhanced CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <Link href="/emergency">
            <motion.button
              whileHover={{ scale: 1.08, y: -4 }}
              whileTap={{ scale: 0.95 }}
              className="group inline-flex items-center gap-3 px-12 py-6 bg-white text-red-700 font-bold text-2xl rounded-2xl shadow-2xl hover:shadow-white/20 transition-all duration-300 relative overflow-hidden"
            >
              {/* Animated background pulse */}
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-gradient-to-r from-white via-red-50 to-white"
              />
              <span className="relative z-10">Enter Emergency Mode</span>
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="relative z-10"
              >
                <ArrowRight className="w-7 h-7 group-hover:translate-x-1 transition-transform duration-300" />
              </motion.div>
            </motion.button>
          </Link>
        </motion.div>
        
        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-8 text-white/70 text-sm"
        >
          Also available offline • No account required
        </motion.p>
      </div>
    </section>
  );
}
