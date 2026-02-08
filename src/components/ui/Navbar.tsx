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
  Settings,
  Menu,
  X,
  HelpCircle,
  Users,
  BookOpen,
  MapPin,
} from 'lucide-react';

interface NavLink {
  href: string;
  label: string;
  icon: React.ReactNode;
}

const navLinks: NavLink[] = [
  { href: '/home', label: 'Home', icon: <Home className="w-5 h-5" /> },
  { href: '/emergency', label: 'Emergencies', icon: <AlertTriangle className="w-5 h-5" /> },
  { href: '/quiz', label: 'Quiz', icon: <BookOpen className="w-5 h-5" /> },
  { href: '/contacts', label: 'Contacts', icon: <Users className="w-5 h-5" /> },
  { href: '#share-location', label: 'Share Location', icon: <MapPin className="w-5 h-5" /> },
  { href: '/settings', label: 'Settings', icon: <Settings className="w-5 h-5" /> },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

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
        <div className="max-w-7xl mx-auto px-4">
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
              {navLinks.map((link) => {
                const handleClick = (e: React.MouseEvent) => {
                  if (link.href === '#share-location') {
                    e.preventDefault();
                    if (navigator.geolocation) {
                      navigator.geolocation.getCurrentPosition(
                        (position) => {
                          const { latitude, longitude } = position.coords;
                          const message = `Emergency! I need help. My location: https://www.google.com/maps?q=${latitude},${longitude}`;
                          window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
                        },
                        (error) => {
                          alert('Unable to get location. Please enable location services.');
                        }
                      );
                    } else {
                      alert('Geolocation is not supported by your browser');
                    }
                  }
                };

                return (
                  <Link key={link.href} href={link.href} onClick={handleClick}>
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
                );
              })}

              {/* Emergency Call Button */}
              <a
                href="tel:112"
                className="ml-4 flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors font-bold"
              >
                <Phone className="w-4 h-4" />
                112
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-3 md:hidden">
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
                    Menu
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
                  {navLinks.map((link, index) => {
                    const handleClick = (e: React.MouseEvent) => {
                      if (link.href === '#share-location') {
                        e.preventDefault();
                        setIsOpen(false);
                        if (navigator.geolocation) {
                          navigator.geolocation.getCurrentPosition(
                            (position) => {
                              const { latitude, longitude } = position.coords;
                              const message = `Emergency! I need help. My location: https://www.google.com/maps?q=${latitude},${longitude}`;
                              window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
                            },
                            (error) => {
                              alert('Unable to get location. Please enable location services.');
                            }
                          );
                        } else {
                          alert('Geolocation is not supported by your browser');
                        }
                      }
                    };

                    return (
                      <motion.div
                        key={link.href}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Link href={link.href} onClick={handleClick}>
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
                    );
                  })}
                </div>

                {/* Footer */}
                <div className="pt-4 border-t border-slate-800">
                  <p className="text-white/50 text-sm text-center">
                    Works Offline 🔒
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
