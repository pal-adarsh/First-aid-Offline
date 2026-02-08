/**
 * Footer Component
 * 
 * Simple footer with essential links and info.
 */

'use client';

import { motion } from 'framer-motion';
import { Heart, Github, Globe } from 'lucide-react';
import { LanguageSelector } from '@/components/ui';
import { SupportedLanguage, LanguageOption } from '@/types';

interface FooterProps {
  currentLanguage: SupportedLanguage;
  languageOptions: LanguageOption[];
  onLanguageChange: (lang: SupportedLanguage) => void;
}

export function Footer({
  currentLanguage,
  languageOptions,
  onLanguageChange,
}: FooterProps) {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-6">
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
              First Aid Help
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Offline-first first-aid assistance for everyone.
              Works without internet after installation.
            </p>
          </motion.div>
          
          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/emergency" className="text-slate-400 hover:text-white transition-colors">
                  Emergency Mode
                </a>
              </li>
              <li>
                <a href="/contacts" className="text-slate-400 hover:text-white transition-colors">
                  Emergency Contacts
                </a>
              </li>
              <li>
                <a href="/settings" className="text-slate-400 hover:text-white transition-colors">
                  Settings
                </a>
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
              Language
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
              Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> for emergencies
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
