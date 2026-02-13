/**
 * Install Banner Component
 * 
 * A popup that encourages users to install the PWA for offline access.
 * Shows automatically on mount if the app is not installed.
 */

'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, X, Ambulance, ShieldCheck, WifiOff } from 'lucide-react';

interface InstallBannerProps {
  onInstall?: () => void;
}

export function InstallBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isIOS, setIsIOS] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    // Only show on landing page
    const isLandingPage = window.location.pathname === '/' || window.location.pathname === '';
    if (!isLandingPage) return;

    // Detect iOS
    const isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
    setIsIOS(isIOSDevice);

    // Detect standalone mode
    const isStandaloneMode = window.matchMedia('(display-mode: standalone)').matches || (navigator as any).standalone;
    setIsStandalone(isStandaloneMode);

    // Check if user has already dismissed or seen the banner
    const hasSeenBanner = localStorage.getItem('hasSeenInstallBanner');

    // Listen for install prompt
    const handleBeforeInstallPrompt = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      // Show banner after a short delay, but only if not seen before
      if (!isStandaloneMode && !hasSeenBanner) {
        const timer = setTimeout(() => {
          setIsVisible(true);
          localStorage.setItem('hasSeenInstallBanner', 'true');
        }, 3000);
        return () => clearTimeout(timer);
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // For iOS and other browsers where prompt doesn't fire, 
    // we can still show a banner after some time if not installed
    if (!isStandaloneMode && !deferredPrompt && !hasSeenBanner) {
      const timer = setTimeout(() => {
        if (!isStandaloneMode) {
          setIsVisible(true);
          localStorage.setItem('hasSeenInstallBanner', 'true');
        }
      }, 5000);
      return () => clearTimeout(timer);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, [deferredPrompt]);

  const handleInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setDeferredPrompt(null);
        setIsVisible(false);
      }
    } else if (isIOS) {
      alert("To install: Tap the share button (square with arrow) and select 'Add to Home Screen'.");
    }
  };

  if (isStandalone || !isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="fixed bottom-24 left-4 right-4 md:left-auto md:right-32 md:max-w-md z-50"
      >
        <div className="bg-slate-900 border border-white/10 rounded-2xl shadow-2xl p-5 overflow-hidden relative">
          {/* Background Highlight */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full -mr-16 -mt-16 blur-2xl" />
          
          <div className="flex gap-4 items-start relative z-10">
            <div className="p-3 bg-red-600 rounded-xl shadow-lg shrink-0">
              <Ambulance className="w-6 h-6 text-white" />
            </div>
            
            <div className="flex-1">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-orbitron font-bold text-white text-lg tracking-tight">
                  Install First Aid Help
                </h3>
                <button 
                  onClick={() => setIsVisible(false)}
                  className="text-white/40 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <p className="font-rajdhani text-white/70 text-sm mb-4 leading-relaxed">
                Install our app for 100% offline access to emergency guides. 
                Works without internet, anytime, anywhere.
              </p>
              
              <div className="flex gap-3 items-center mb-5">
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-green-400 uppercase tracking-widest bg-green-400/10 px-2 py-0.5 rounded-md">
                  <WifiOff className="w-3 h-3" />
                  Offline Ready
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-blue-400 uppercase tracking-widest bg-blue-400/10 px-2 py-0.5 rounded-md">
                  <ShieldCheck className="w-3 h-3" />
                  Secure
                </div>
              </div>
              
              <button
                onClick={handleInstall}
                className="w-full py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold font-rajdhani uppercase tracking-widest transition-all shadow-lg shadow-red-600/20 active:scale-95 flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                {isIOS ? 'Show How to Install' : 'Install Now'}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
