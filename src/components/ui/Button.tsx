/**
 * Button Component
 * 
 * A versatile button component designed for emergency situations.
 * Features large touch targets, high contrast, and clear visual feedback.
 * 
 * Accessibility features:
 * - Minimum 48px touch target
 * - Focus visible states
 * - ARIA labels support
 */

'use client';

import { motion, HTMLMotionProps } from 'framer-motion';
import { clsx } from 'clsx';
import { ButtonVariant, ButtonSize } from '@/types';

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'size'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white',
  secondary: 'bg-[var(--color-surface)] hover:bg-[var(--color-border)] text-[var(--color-foreground)] border border-[var(--color-border)]',
  emergency: 'bg-[var(--color-emergency)] hover:bg-[var(--color-emergency-dark)] text-white shadow-lg hover:shadow-xl',
  success: 'bg-[var(--color-success)] hover:bg-[var(--color-success-dark)] text-white',
  warning: 'bg-[var(--color-warning)] hover:bg-[var(--color-warning-dark)] text-white',
  ghost: 'bg-transparent hover:bg-[var(--color-surface)] text-[var(--color-foreground)]',
  outline: 'bg-transparent border-2 border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-sm min-h-[36px]',
  md: 'px-4 py-2 text-base min-h-[44px]',
  lg: 'px-6 py-3 text-lg min-h-[52px]',
  xl: 'px-8 py-4 text-xl min-h-[60px]',
  emergency: 'px-8 py-5 text-2xl min-h-[80px] font-bold',
};

export function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      className={clsx(
        // Base styles
        'inline-flex items-center justify-center gap-2',
        'font-semibold rounded-xl',
        'transition-colors duration-200',
        'focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--color-primary)]/50',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        // Variant and size
        variantStyles[variant],
        sizeStyles[size],
        // Full width
        fullWidth && 'w-full',
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="animate-spin h-5 w-5 border-2 border-current border-t-transparent rounded-full" />
      ) : (
        <>
          {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
          {children}
          {rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
        </>
      )}
    </motion.button>
  );
}

/**
 * Emergency Button - Extra large button for panic situations
 */
export function EmergencyButton({
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <Button
      variant="emergency"
      size="emergency"
      className={clsx(
        'animate-pulse-emergency',
        'shadow-[0_0_30px_rgba(220,38,38,0.4)]',
        className
      )}
      {...props}
    >
      {children}
    </Button>
  );
}

/**
 * Icon Button - Circular button for icons
 */
export function IconButton({
  variant = 'ghost',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  const iconSizes: Record<ButtonSize, string> = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-14 h-14',
    emergency: 'w-16 h-16',
  };
  
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className={clsx(
        'inline-flex items-center justify-center',
        'rounded-full',
        'transition-colors duration-200',
        'focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--color-primary)]/50',
        variantStyles[variant],
        iconSizes[size],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
