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

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function InstallBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [showManualHint, setShowManualHint] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isIOS] = useState(() =>
    typeof window !== 'undefined' &&
    /iPad|iPhone|iPod/.test(navigator.userAgent) &&
    !(window as Window & { MSStream?: unknown }).MSStream
  );
  const [isStandalone] = useState(() =>
    typeof window !== 'undefined' &&
    (window.matchMedia('(display-mode: standalone)').matches ||
      Boolean((navigator as Navigator & { standalone?: boolean }).standalone))
  );

  useEffect(() => {
    // Only show on landing page
    const isLandingPage = window.location.pathname === '/' || window.location.pathname === '';
    if (!isLandingPage) return;

    const hasSeenBanner = localStorage.getItem('hasSeenInstallBanner');

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      if (!isStandalone && !hasSeenBanner) {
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
    if (!isStandalone && !deferredPrompt && !hasSeenBanner) {
      const timer = setTimeout(() => {
        if (!isStandalone) {
          setIsVisible(true);
          localStorage.setItem('hasSeenInstallBanner', 'true');
        }
      }, 5000);
      return () => clearTimeout(timer);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, [deferredPrompt, isStandalone]);

  const handleInstall = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setDeferredPrompt(null);
        setIsVisible(false);
      }
    } else {
      setShowManualHint((prev) => !prev);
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
                type="button"
                onClick={handleInstall}
                className="w-full min-h-11 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold font-rajdhani uppercase tracking-widest transition-all shadow-lg shadow-red-600/20 active:scale-95 flex items-center justify-center gap-2 cursor-pointer touch-manipulation"
              >
                <Download className="w-5 h-5" aria-hidden="true" />
                <span>{isIOS ? 'Show How to Install' : 'Install Now'}</span>
              </button>

              {showManualHint && (
                <p
                  role="status"
                  className="mt-3 p-3 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-xs leading-relaxed"
                >
                  {isIOS
                    ? "Tap Safari's Share button (square with arrow) and choose 'Add to Home Screen'."
                    : "Your browser hasn't triggered the one-click prompt yet. Click the Install icon in the address bar (⊕) or open the browser menu (⋮) → 'Install First Aid Help'."}
                </p>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
