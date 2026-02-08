/**
 * Language Selector Component
 * 
 * Dropdown for switching between supported languages.
 * Works offline as all translations are stored locally.
 */

'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { SupportedLanguage, LanguageOption } from '@/types';

interface LanguageSelectorProps {
  currentLanguage: SupportedLanguage;
  options: LanguageOption[];
  onSelect: (lang: SupportedLanguage) => void;
  variant?: 'default' | 'compact';
}

export function LanguageSelector({
  currentLanguage,
  options,
  onSelect,
  variant = 'default',
}: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const currentOption = options.find(opt => opt.code === currentLanguage);
  
  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  // Close on escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen]);
  
  if (variant === 'compact') {
    return (
      <div ref={containerRef} className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={clsx(
            'flex items-center gap-1 px-3 py-2 rounded-lg',
            'bg-white/10 hover:bg-white/20',
            'text-white font-medium text-sm',
            'transition-colors duration-200'
          )}
        >
          <Globe className="w-4 h-4" />
          <span>{currentOption?.code.toUpperCase()}</span>
        </button>
        
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute right-0 mt-2 w-40 bg-white dark:bg-slate-800 rounded-xl shadow-xl overflow-hidden z-50"
            >
              {options.map(option => (
                <button
                  key={option.code}
                  onClick={() => {
                    onSelect(option.code);
                    setIsOpen(false);
                  }}
                  className={clsx(
                    'w-full px-4 py-3 text-left flex items-center gap-3',
                    'hover:bg-slate-100 dark:hover:bg-slate-700',
                    'transition-colors duration-150',
                    option.code === currentLanguage && 'bg-blue-50 dark:bg-blue-900/30'
                  )}
                >
                  <span className="text-lg">{option.flag}</span>
                  <span className="flex-1 font-medium text-slate-900 dark:text-white">
                    {option.nativeName}
                  </span>
                  {option.code === currentLanguage && (
                    <Check className="w-4 h-4 text-blue-500" />
                  )}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
  
  return (
    <div ref={containerRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={clsx(
          'flex items-center gap-3 px-4 py-3 rounded-xl w-full',
          'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700',
          'text-slate-900 dark:text-white font-medium',
          'transition-colors duration-200',
          'focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/50'
        )}
      >
        <Globe className="w-5 h-5 text-slate-500" />
        <span className="flex-1 text-left">
          <span className="text-lg mr-2">{currentOption?.flag}</span>
          {currentOption?.nativeName}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-5 h-5 text-slate-500" />
        </motion.div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="absolute left-0 right-0 mt-2 bg-white dark:bg-slate-800 rounded-xl shadow-xl overflow-hidden z-50"
          >
            {options.map((option, index) => (
              <motion.button
                key={option.code}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => {
                  onSelect(option.code);
                  setIsOpen(false);
                }}
                className={clsx(
                  'w-full px-4 py-4 text-left flex items-center gap-3',
                  'hover:bg-slate-100 dark:hover:bg-slate-700',
                  'transition-colors duration-150',
                  option.code === currentLanguage && 'bg-blue-50 dark:bg-blue-900/30'
                )}
              >
                <span className="text-2xl">{option.flag}</span>
                <div className="flex-1">
                  <div className="font-semibold text-slate-900 dark:text-white">
                    {option.nativeName}
                  </div>
                  <div className="text-sm text-slate-500">
                    {option.name}
                  </div>
                </div>
                {option.code === currentLanguage && (
                  <Check className="w-5 h-5 text-blue-500" />
                )}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
