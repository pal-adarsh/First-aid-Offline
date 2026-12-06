/**
 * Navbar Component
 * 
 * Responsive navigation bar for the First Aid Help PWA.
 * Features:
 * - Sticky positioning
 * - Mobile hamburger menu
 * - Active link highlighting
 * - Smooth animations
 */

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';
import {
  Home,
  AlertTriangle,
  Phone,
  Menu,
  X,
  HelpCircle,
  Users,
  BookOpen,
  MapPin,
  Download,
  ShoppingBag,
  WifiOff
} from 'lucide-react';
import { useOffline, useLanguage } from '@/hooks';
import { LanguageSelector } from '@/components/ui/LanguageSelector';

interface NavLink {
  href: string;
  label: string;
  icon: React.ReactNode;
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showInstall, setShowInstall] = useState(() => {
    if (typeof window === 'undefined') return false;
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      Boolean((navigator as Navigator & { standalone?: boolean }).standalone);
    const ios =
      /iPad|iPhone|iPod/.test(navigator.userAgent) &&
      !(window as Window & { MSStream?: unknown }).MSStream;
    return ios && !standalone;
  });
  const { isOnline } = useOffline();
  const { t, language, setLanguage, languageOptions } = useLanguage();

  const navLinks: NavLink[] = [
    { href: '/home', label: t.nav.home, icon: <Home className="w-5 h-5" /> },
    { href: '/emergency', label: t.nav.emergencies, icon: <AlertTriangle className="w-5 h-5" /> },
    { href: '/learn', label: t.nav.learn, icon: <BookOpen className="w-5 h-5" /> },
    { href: '/quiz', label: t.nav.quiz, icon: <HelpCircle className="w-5 h-5" /> },
    { href: '/kit', label: t.nav.kit, icon: <ShoppingBag className="w-5 h-5" /> },
    { href: '/contacts', label: t.nav.contacts, icon: <Users className="w-5 h-5" /> },
    { href: '/share-location', label: t.nav.shareLocation, icon: <MapPin className="w-5 h-5" /> },
  ];

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // PWA Install logic
  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      Boolean((navigator as Navigator & { standalone?: boolean }).standalone);

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      if (!isStandalone) setShowInstall(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setDeferredPrompt(null);
        setShowInstall(false);
      }
    } else {
      alert("To install: Tap your browser's share or menu button and select 'Add to Home Screen' or 'Install App'.");
    }
  };

  // Close menu on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  const isActive = (href: string) => pathname === href;

  return (
    <>
      <nav
        className={clsx(
          'fixed top-0 left-0 right-0 z-50',
          'transition-all duration-300',
          scrolled
            ? 'bg-slate-900/95 backdrop-blur-md shadow-lg'
            : 'bg-slate-900/80 backdrop-blur-sm'
        )}
      >
        <div className="max-w-8xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/home" className="flex items-center gap-2 group">
              <motion.div
                whileHover={{ scale: 1.05, rotate: 5 }}
                className="text-2xl"
              >
                🏥
              </motion.div>
              <span
                className="text-white font-bold text-lg hidden sm:block group-hover:text-red-400 transition-colors"
                style={{ fontFamily: 'var(--font-orbitron)' }}
              >
                First Aid Help
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <motion.span
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={clsx(
                      'flex items-center gap-2 px-4 py-2 rounded-lg',
                      'transition-colors duration-200',
                      isActive(link.href)
                        ? 'bg-red-500/20 text-red-400'
                        : 'text-white/70 hover:text-white hover:bg-white/10'
                    )}
                  >
                    {link.icon}
                    <span className="font-medium">{link.label}</span>
                  </motion.span>
                </Link>
              ))}

              {/* Install Button (Desktop) */}
              {showInstall && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleInstallClick}
                  className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors font-bold shadow-lg"
                >
                  <Download className="w-4 h-4" />
                  {t.nav.installApp}
                </motion.button>
              )}

              {/* Language Selector (Desktop) */}
              <LanguageSelector
                currentLanguage={language}
                options={languageOptions}
                onSelect={setLanguage}
                variant="compact"
              />

              {/* Emergency Call Button */}
              <div className="ml-2 flex items-center gap-2">
                {!isOnline && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="flex items-center gap-1 px-2 py-1 bg-amber-500/20 text-amber-400 rounded-lg text-xs font-bold"
                  >
                    <WifiOff className="w-3 h-3" />
                    <span className="hidden lg:inline">{t.nav.offline}</span>
                  </motion.div>
                )}
                <a
                  href="tel:112"
                  className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors font-bold"
                >
                  <Phone className="w-4 h-4" />
                  112
                </a>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-2 md:hidden">
              {/* Offline indicator on mobile */}
              {!isOnline && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="flex items-center gap-1 px-2 py-1 bg-amber-500/20 text-amber-400 rounded-lg"
                  title="Offline Mode"
                >
                  <WifiOff className="w-3 h-3" />
                </motion.div>
              )}
              
              {/* Emergency Call Button - Always visible on mobile */}
              <a
                href="tel:112"
                className="flex items-center gap-1 px-3 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors font-bold text-sm"
              >
                <Phone className="w-4 h-4" />
                112
              </a>

              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-white hover:bg-white/10 rounded-lg"
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-slate-900 shadow-2xl md:hidden"
            >
              <div className="p-4 flex flex-col h-full">
                {/* Header */}
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-800">
                  <span
                    className="text-white font-bold text-lg"
                    style={{ fontFamily: 'var(--font-orbitron)' }}
                  >
                    {t.nav.menu}
                  </span>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Navigation Links */}
                <div className="flex-1 space-y-2">
                  {/* Install Button (Mobile) */}
                  {showInstall && (
                    <motion.button
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      onClick={handleInstallClick}
                      className="w-full flex items-center gap-3 px-4 py-3 bg-green-500/20 text-green-400 border border-green-500/30 rounded-xl mb-4"
                    >
                      <Download className="w-6 h-6" />
                      <span className="font-bold text-lg">{t.nav.installApp}</span>
                    </motion.button>
                  )}

                  {/* Language Selector (Mobile) */}
                  <div className="mb-4">
                    <LanguageSelector
                      currentLanguage={language}
                      options={languageOptions}
                      onSelect={(lang) => { setLanguage(lang); setIsOpen(false); }}
                      variant="default"
                    />
                  </div>

                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link href={link.href}>
                        <span
                          className={clsx(
                            'flex items-center gap-3 px-4 py-3 rounded-xl',
                            'transition-colors duration-200',
                            isActive(link.href)
                              ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                              : 'text-white/70 hover:text-white hover:bg-white/10'
                          )}
                        >
                          {link.icon}
                          <span className="font-medium text-lg">{link.label}</span>
                        </span>
                      </Link>
                    </motion.div>
                  ))}
                </div>

                {/* Footer */}
                <div className="pt-4 border-t border-slate-800">
                  <p className="text-white/50 text-sm text-center">
                    {t.nav.worksOffline}
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Spacer for fixed navbar */}
      <div className="h-16" />
    </>
  );
}

export default Navbar;
