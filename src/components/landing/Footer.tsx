/**
 * Footer Component
 * 
 * Simple footer with essential links and info.
 */

'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Heart, Github, Globe } from 'lucide-react';
import { LanguageSelector } from '@/components/ui';
import { SupportedLanguage, LanguageOption, Translations } from '@/types';

interface FooterProps {
  t: Translations;
  currentLanguage: SupportedLanguage;
  languageOptions: LanguageOption[];
  onLanguageChange: (lang: SupportedLanguage) => void;
}

export function Footer({
  t,
  currentLanguage,
  languageOptions,
  onLanguageChange,
}: FooterProps) {
  return (
    <footer className="bg-gradient-to-b from-slate-900 via-slate-950 to-black text-white py-16 relative overflow-hidden">
      {/* Decorative gradient orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      
      <div className="relative w-full max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3
              className="text-xl font-bold mb-4"
              style={{ fontFamily: 'var(--font-orbitron)' }}
            >
              {t.landing.footerBrand}
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              {t.landing.footerTagline}
            </p>
          </motion.div>
          
          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-semibold mb-4">{t.landing.footerQuickLinks}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/emergency" className="text-slate-400 hover:text-white transition-colors">
                  {t.landing.footerEmergencyMode}
                </Link>
              </li>
              <li>
                <Link href="/contacts" className="text-slate-400 hover:text-white transition-colors">
                  {t.landing.footerContacts}
                </Link>
              </li>
            </ul>
          </motion.div>
          
          {/* Language */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-semibold mb-4 flex items-center gap-2">
              <Globe className="w-4 h-4" />
              {t.landing.footerLanguage}
            </h4>
            <LanguageSelector
              currentLanguage={currentLanguage}
              options={languageOptions}
              onSelect={onLanguageChange}
            />
          </motion.div>
        </div>
        
        {/* Divider */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Made with love */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-slate-400 text-sm flex items-center gap-2"
            >
              {t.landing.footerMadeWith} <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            </motion.p>
            
            {/* Links */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center gap-4"
            >
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
}
