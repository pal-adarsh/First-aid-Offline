/**
 * Card Component
 * 
 * Versatile card component for displaying content with various styles.
 * Supports emergency, do/don't, and glass variants.
 */

'use client';

import { motion, HTMLMotionProps } from 'framer-motion';
import { clsx } from 'clsx';
import { CardVariant } from '@/types';

interface CardProps extends HTMLMotionProps<'div'> {
  variant?: CardVariant;
  hoverable?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const variantStyles: Record<CardVariant, string> = {
  default: 'bg-[var(--color-surface)] border border-[var(--color-border)]',
  emergency: 'bg-gradient-to-br from-red-500/10 to-red-600/5 border-2 border-red-500',
  do: 'bg-gradient-to-br from-green-500/10 to-green-600/5 border-l-4 border-l-green-500 border border-green-200',
  dont: 'bg-gradient-to-br from-red-500/10 to-red-600/5 border-l-4 border-l-red-500 border border-red-200',
  glass: 'bg-white/10 backdrop-blur-md border border-white/20',
};

const paddingStyles = {
  none: '',
  sm: 'p-3',
  md: 'p-4 md:p-6',
  lg: 'p-6 md:p-8',
};

export function Card({
  variant = 'default',
  hoverable = false,
  padding = 'md',
  className,
  children,
  ...props
}: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={hoverable ? { y: -4, boxShadow: 'var(--shadow-lg)' } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={clsx(
        'rounded-2xl',
        'transition-shadow duration-300',
        variantStyles[variant],
        paddingStyles[padding],
        hoverable && 'cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * Feature Card - Used for displaying features on landing page
 */
interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay?: number;
}

export function FeatureCard({ icon, title, description, delay = 0 }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay, duration: 0.5, ease: 'easeOut' }}
      whileHover={{ y: -8 }}
      className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
    >
      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-2xl mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-bold mb-2 text-slate-900 dark:text-white">{title}</h3>
      <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{description}</p>
    </motion.div>
  );
}

/**
 * Do/Don't Card - For displaying safety instructions
 */
interface DoDontCardProps {
  type: 'do' | 'dont';
  items: string[];
  title?: string;
}

export function DoDontCard({ type, items, title }: DoDontCardProps) {
  const isDo = type === 'do';
  
  return (
    <Card variant={isDo ? 'do' : 'dont'} className="h-full">
      <div className="flex items-center gap-2 mb-4">
        <span className={clsx(
          'text-2xl font-bold',
          isDo ? 'text-green-600' : 'text-red-600'
        )}>
          {isDo ? '✓' : '✗'}
        </span>
        <h3 className={clsx(
          'font-bold text-lg',
          isDo ? 'text-green-700' : 'text-red-700'
        )}>
          {title || (isDo ? 'DO This' : "DON'T Do This")}
        </h3>
      </div>
      <ul className="space-y-3">
        {items.map((item, index) => (
          <motion.li
            key={index}
            initial={{ opacity: 0, x: isDo ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-start gap-3"
          >
            <span className={clsx(
              'flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white',
              isDo ? 'bg-green-500' : 'bg-red-500'
            )}>
              {isDo ? '✓' : '✗'}
            </span>
            <span className="text-slate-700 dark:text-slate-200">{item}</span>
          </motion.li>
        ))}
      </ul>
    </Card>
  );
}
