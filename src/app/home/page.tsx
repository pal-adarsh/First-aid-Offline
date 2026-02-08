/**
 * Home Page
 *
 * Central navigation hub for the First Aid Help PWA.
 * Features:
 * - Brief platform introduction
 * - Quick-access cards for main sections
 * - Trust indicators
 * - Disclaimer summary
 * - Enhanced UI/UX with micro-interactions
 */

'use client';

import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import {
  AlertTriangle,
  Zap,
  BookOpen,
  Users,
  Phone,
  ShieldCheck,
  Wifi,
  WifiOff,
  Heart,
  Clock,
  CheckCircle,
  MapPin,
  ArrowRight,
  Activity,
  Award,
  Download,
  Star,
} from 'lucide-react';
import { Navbar, Button, OfflineIndicator, ScrollToTop } from '@/components/ui';
import { useLanguage, useOffline } from '@/hooks';

interface QuickAccessCard {
  href: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  gradient: string;
  priority?: boolean;
  badge?: string;
}

const quickAccessCards: QuickAccessCard[] = [
  {
    href: '/emergency',
    title: 'Emergency Scenarios',
    description: 'Step-by-step first aid guidance for 8 emergency types',
    icon: <AlertTriangle className="w-8 h-8" />,
    gradient: 'from-red-500 via-red-600 to-orange-600',
    priority: true,
    badge: 'CRITICAL',
  },
  {
    href: '/emergency',
    title: 'Emergency Mode',
    description: 'Quick access for panic situations with voice guidance',
    icon: <Zap className="w-8 h-8" />,
    gradient: 'from-amber-500 via-orange-600 to-red-600',
    badge: 'FAST',
  },
  {
    href: '/quiz',
    title: 'First Aid Quiz',
    description: 'Test and improve your emergency knowledge',
    icon: <BookOpen className="w-8 h-8" />,
    gradient: 'from-blue-500 via-indigo-600 to-purple-600',
    badge: 'LEARN',
  },
  {
    href: '/contacts',
    title: 'Emergency Contacts',
    description: 'Quick dial your saved emergency contacts',
    icon: <Users className="w-8 h-8" />,
    gradient: 'from-green-500 via-teal-600 to-cyan-600',
  },
  {
    href: '#share-location',
    title: 'Share Location',
    description: 'Share your live location via WhatsApp',
    icon: <MapPin className="w-8 h-8" />,
    gradient: 'from-pink-500 via-rose-600 to-red-600',
  },
];

const trustIndicators = [
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: 'Verified Content',
    description: 'Based on standard first-aid guidelines',
    color: 'from-green-500 to-emerald-600',
  },
  {
    icon: <WifiOff className="w-6 h-6" />,
    title: '100% Offline',
    description: 'Works without internet after installation',
    color: 'from-blue-500 to-cyan-600',
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: 'Quick Access',
    description: 'Get guidance in seconds during emergencies',
    color: 'from-amber-500 to-orange-600',
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: 'Life-Saving',
    description: 'Designed for critical emergency situations',
    color: 'from-red-500 to-rose-600',
  },
];

const stats = [
  { label: 'Emergency Types', value: '8+', icon: <Activity className="w-5 h-5" /> },
  { label: 'Minutes to Learn', value: '<5', icon: <Clock className="w-5 h-5" /> },
  { label: 'Offline Access', value: '100%', icon: <Download className="w-5 h-5" /> },
  { label: 'User Rating', value: '4.9', icon: <Star className="w-5 h-5" /> },
];

export default function HomePage() {
  const { t } = useLanguage();
  const { isOnline } = useOffline();
  const isOffline = !isOnline;
  const [mounted, setMounted] = useState(false);
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const { scrollY } = useScroll();
  
  // Parallax effect for hero section
  const heroY = useTransform(scrollY, [0, 300], [0, 100]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleShareLocation = (e: React.MouseEvent) => {
    e.preventDefault();
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const message = `🆘 Emergency! I need help. My location: https://www.google.com/maps?q=${latitude},${longitude}`;
          window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
        },
        (error) => {
          alert('Unable to get location. Please enable location services.');
        }
      );
    } else {
      alert('Geolocation is not supported by your browser');
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-900 via-slate-900 to-slate-800 relative overflow-hidden">
      {/* Animated background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-0 -left-48 w-96 h-96 bg-blue-500 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-0 -right-48 w-96 h-96 bg-purple-500 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-500 rounded-full blur-3xl"
        />
      </div>

      {/* Offline Indicator */}
      <AnimatePresence>
        {isOffline && mounted && (
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ type: "spring", damping: 20 }}
            className="fixed top-16 left-0 right-0 z-40"
          >
            <OfflineIndicator />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16 pt-8"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ 
              type: 'spring', 
              stiffness: 260,
              damping: 20,
              delay: 0.1 
            }}
            className="inline-block mb-6 relative"
          >
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <span className="text-7xl md:text-8xl drop-shadow-2xl">🏥</span>
            </motion.div>
            <motion.div
              className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full border-4 border-slate-900"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [1, 0.7, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-block bg-linear-to-r from-red-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent"
            >
              First Aid
            </motion.span>
            {' '}
            <motion.span
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="inline-block"
            >
              Help
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg sm:text-xl md:text-2xl text-white/80 max-w-3xl mx-auto mb-8 leading-relaxed px-4"
          >
            Life-saving guidance that works{' '}
            <span className="font-bold text-cyan-400">offline</span>.
            Get step-by-step first aid instructions for emergencies—even without internet connectivity.
          </motion.p>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-10"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all cursor-default"
              >
                <div className="flex items-center justify-center gap-2 mb-2 text-white/60">
                  {stat.icon}
                </div>
                <div className="text-2xl md:text-3xl font-bold text-white mb-1" style={{ fontFamily: 'var(--font-orbitron)' }}>
                  {stat.value}
                </div>
                <div className="text-xs md:text-sm text-white/60">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Emergency Call Banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.1 }}
            className="inline-block"
          >
            <a href="tel:112">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-3 px-8 py-4 bg-linear-to-r from-red-600/30 to-orange-600/30 backdrop-blur-sm border-2 border-red-500 rounded-2xl shadow-lg shadow-red-500/20 hover:shadow-red-500/40 transition-all"
              >
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                  }}
                >
                  <Phone className="w-6 h-6 text-red-400" />
                </motion.div>
                <span className="text-white font-bold text-lg">
                  Emergency? Call{' '}
                  <span className="text-red-400 text-2xl">112</span> Now
                </span>
              </motion.div>
            </a>
          </motion.div>
        </motion.section>

        {/* Quick Access Cards */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-8"
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 60 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="h-1 bg-linear-to-r from-transparent via-blue-500 to-transparent rounded-full"
            />
            <h2
              className="text-2xl md:text-3xl font-bold text-white text-center"
              style={{ fontFamily: 'var(--font-orbitron)' }}
            >
              Quick Access
            </h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 60 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="h-1 bg-linear-to-r from-transparent via-blue-500 to-transparent rounded-full"
            />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {quickAccessCards.map((card, index) => {
              const isShareLocation = card.href === '#share-location';
              
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 50, rotateX: -15 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    delay: 0.1 * index,
                    type: "spring",
                    stiffness: 100,
                    damping: 15
                  }}
                  onHoverStart={() => setActiveCard(index)}
                  onHoverEnd={() => setActiveCard(null)}
                >
                  <Link 
                    href={card.href} 
                    onClick={isShareLocation ? handleShareLocation : undefined}
                  >
                    <motion.div
                      whileHover={{ scale: 1.03, y: -8 }}
                      whileTap={{ scale: 0.98 }}
                      className={`relative h-full bg-linear-to-br ${card.gradient} rounded-3xl overflow-hidden group cursor-pointer shadow-xl hover:shadow-2xl transition-all`}
                    >
                      {/* Animated gradient overlay */}
                      <motion.div
                        className="absolute inset-0 bg-linear-to-tr from-white/0 via-white/0 to-white/20"
                        animate={{
                          opacity: activeCard === index ? 1 : 0,
                        }}
                        transition={{ duration: 0.3 }}
                      />
                      
                      {/* Shimmer effect on hover */}
                      <motion.div
                        className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
                      />

                      <div className="relative p-6 sm:p-8">
                        {/* Priority/Badge */}
                        {(card.priority || card.badge) && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2 + index * 0.1, type: "spring" }}
                            className="absolute top-4 right-4"
                          >
                            <motion.span
                              animate={{
                                boxShadow: [
                                  "0 0 0 0px rgba(255, 255, 255, 0.4)",
                                  "0 0 0 8px rgba(255, 255, 255, 0)",
                                ],
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                              }}
                              className="px-3 py-1 bg-white/30 backdrop-blur-md rounded-full text-xs font-bold text-white border border-white/50 shadow-lg"
                            >
                              {card.badge || 'START HERE'}
                            </motion.span>
                          </motion.div>
                        )}

                        {/* Icon with animation */}
                        <motion.div
                          className="mb-4 text-white/90"
                          animate={activeCard === index ? {
                            scale: [1, 1.2, 1],
                            rotate: [0, 10, -10, 0],
                          } : {}}
                          transition={{ duration: 0.5 }}
                        >
                          {card.icon}
                        </motion.div>

                        {/* Content */}
                        <h3 className="text-xl sm:text-2xl font-bold text-white mb-3" style={{ fontFamily: 'var(--font-orbitron)' }}>
                          {card.title}
                        </h3>
                        <p className="text-white/90 text-sm sm:text-base leading-relaxed mb-4">
                          {card.description}
                        </p>

                        {/* Action indicator */}
                        <motion.div
                          className="flex items-center gap-2 text-white/80 text-sm font-medium"
                          animate={{
                            x: activeCard === index ? 5 : 0,
                          }}
                        >
                          <span>Get Started</span>
                          <ArrowRight className="w-4 h-4" />
                        </motion.div>
                      </div>

                      {/* Glow effect on hover */}
                      <motion.div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                        style={{
                          boxShadow: `inset 0 0 60px rgba(255, 255, 255, 0.1)`,
                        }}
                      />
                    </motion.div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Trust Indicators */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-8"
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 60 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="h-1 bg-linear-to-r from-transparent via-emerald-500 to-transparent rounded-full"
            />
            <h2
              className="text-2xl md:text-3xl font-bold text-white text-center"
              style={{ fontFamily: 'var(--font-orbitron)' }}
            >
              Why Trust This App?
            </h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 60 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="h-1 bg-linear-to-r from-transparent via-emerald-500 to-transparent rounded-full"
            />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trustIndicators.map((indicator, index) => (
              <motion.div
                key={indicator.title}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index, type: "spring", stiffness: 100 }}
                whileHover={{ y: -10, scale: 1.05 }}
              >
                <div className="h-full p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl text-center hover:bg-white/10 transition-all group">
                  <motion.div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-linear-to-br ${indicator.color} mb-4 shadow-lg`}
                    whileHover={{
                      rotate: [0, -10, 10, -10, 0],
                      scale: [1, 1.1, 1.1, 1.1, 1],
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="text-white">
                      {indicator.icon}
                    </div>
                  </motion.div>
                  <h3 className="text-white font-bold mb-2 text-lg" style={{ fontFamily: 'var(--font-orbitron)' }}>
                    {indicator.title}
                  </h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    {indicator.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Emergency Types Preview */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 bg-linear-to-br from-slate-800/80 via-slate-800/60 to-slate-900/80 backdrop-blur-sm border border-slate-700/50 rounded-3xl shadow-2xl"
          >
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-2xl md:text-3xl font-bold text-white mb-6 text-center"
              style={{ fontFamily: 'var(--font-orbitron)' }}
            >
              Emergency Scenarios Covered
            </motion.h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
              {[
                { icon: '🐍', name: 'Snake Bite', severity: 'critical', color: 'from-red-500 to-rose-600' },
                { icon: '🔥', name: 'Burns', severity: 'high', color: 'from-orange-500 to-amber-600' },
                { icon: '☀️', name: 'Heatstroke', severity: 'critical', color: 'from-yellow-500 to-orange-600' },
                { icon: '🦴', name: 'Fractures', severity: 'high', color: 'from-blue-500 to-indigo-600' },
                { icon: '🫀', name: 'Heart Attack', severity: 'critical', color: 'from-red-600 to-pink-600' },
                { icon: '😮‍💨', name: 'Choking', severity: 'critical', color: 'from-purple-500 to-violet-600' },
                { icon: '⚡', name: 'Electric Shock', severity: 'critical', color: 'from-cyan-500 to-blue-600' },
                { icon: '🌊', name: 'Drowning', severity: 'critical', color: 'from-teal-500 to-cyan-600' },
              ].map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
                  whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    delay: 0.05 * index,
                    type: "spring",
                    stiffness: 200,
                    damping: 15
                  }}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <div className={`flex flex-col items-center gap-3 p-4 bg-linear-to-br ${item.color} rounded-2xl shadow-lg hover:shadow-xl transition-all cursor-pointer`}>
                    <motion.span 
                      className="text-4xl"
                      whileHover={{
                        scale: [1, 1.2, 1.1],
                        rotate: [0, -10, 10, 0],
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {item.icon}
                    </motion.span>
                    <span className="text-white text-sm font-bold text-center leading-tight">
                      {item.name}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <Link href="/emergency">
                <Button variant="primary" fullWidth size="lg">
                  <Zap className="w-5 h-5" />
                  View All Emergency Guides
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </section>

        {/* Disclaimer */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="relative overflow-hidden text-center p-8 bg-linear-to-br from-amber-500/15 via-orange-500/10 to-red-500/15 backdrop-blur-sm border-2 border-amber-500/40 rounded-2xl shadow-xl"
          >
            {/* Animated warning stripes */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-linear-to-r from-amber-500 via-orange-500 to-red-500" />
            
            <div className="flex items-center justify-center gap-3 mb-4">
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, -10, 10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <AlertTriangle className="w-7 h-7 text-amber-400" />
              </motion.div>
              <span className="text-amber-400 font-bold text-xl" style={{ fontFamily: 'var(--font-orbitron)' }}>
                Important Medical Disclaimer
              </span>
            </div>
            <p className="text-amber-100/90 text-base max-w-3xl mx-auto leading-relaxed">
              This app provides first-aid guidance only and <span className="font-bold text-amber-300">does not replace professional medical care</span>.
              Always call emergency services (<span className="font-bold text-red-400">112</span>) in serious situations. 
              The guidance provided is for educational purposes and should be used alongside, not instead of, professional help.
            </p>
          </motion.div>
        </motion.section>
      </main>

      {/* Enhanced Footer */}
      <footer className="relative mt-16 py-8 border-t border-slate-800/50 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.div
              className="flex items-center justify-center gap-2 mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <span className="text-3xl">🏥</span>
              <span className="text-xl font-bold text-white" style={{ fontFamily: 'var(--font-orbitron)' }}>
                First Aid Help
              </span>
            </motion.div>
            
            <div className="flex flex-wrap items-center justify-center gap-4 mb-4 text-white/60 text-sm">
              <div className="flex items-center gap-2">
                <WifiOff className="w-4 h-4" />
                <span>100% Offline</span>
              </div>
              <span className="text-white/30">•</span>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" />
                <span>Verified Content</span>
              </div>
              <span className="text-white/30">•</span>
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4" />
                <span>Life-Saving</span>
              </div>
            </div>
            
            <p className="text-white/40 text-sm mb-4">
              Made with ❤️ for emergencies • Always ready when you need it
            </p>
            
            <motion.p
              className="text-white/30 text-xs"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              © {new Date().getFullYear()} First Aid Help • All rights reserved
            </motion.p>
          </motion.div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <ScrollToTop />
    </div>
  );
}

