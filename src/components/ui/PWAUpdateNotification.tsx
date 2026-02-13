/**
 * PWA Update Notification Component
 * 
 * Notifies users when a new version of the app is available
 * and allows them to update the app.
 */

'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, X } from 'lucide-react';

export function PWAUpdateNotification() {
  const [showUpdate, setShowUpdate] = useState(false);
  const [waitingWorker, setWaitingWorker] = useState<ServiceWorker | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
      return;
    }

    // Check for updates periodically
    const checkForUpdates = () => {
      navigator.serviceWorker.getRegistration().then((registration) => {
        if (registration) {
          registration.update();
        }
      });
    };

    // Check for updates every 60 seconds when page is visible
    const interval = setInterval(() => {
      if (!document.hidden) {
        checkForUpdates();
      }
    }, 60000);

    // Listen for service worker updates
    navigator.serviceWorker.ready.then((registration) => {
      // Check for updates on load
      registration.update();

      registration.addEventListener('updatefound', () => {
        const newWorker = registration.installing;
        if (!newWorker) return;

        newWorker.addEventListener('statechange', () => {
          if (
            newWorker.state === 'installed' &&
            navigator.serviceWorker.controller
          ) {
            // New service worker installed but old one still active
            setWaitingWorker(newWorker);
            setShowUpdate(true);
          }
        });
      });
    });

    // Listen for controller change (update completed)
    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!refreshing) {
        refreshing = true;
        window.location.reload();
      }
    });

    return () => clearInterval(interval);
  }, []);

  const handleUpdate = () => {
    if (waitingWorker) {
      // Tell waiting worker to take over
      waitingWorker.postMessage({ type: 'SKIP_WAITING' });
    }
  };

  const handleDismiss = () => {
    setShowUpdate(false);
  };

  return (
    <AnimatePresence>
      {showUpdate && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-md z-50"
        >
          <div className="bg-linear-to-r from-blue-600 to-blue-700 text-white rounded-2xl shadow-2xl p-4 border border-blue-400/30">
            <div className="flex items-start gap-3">
              <div className="p2 bg-white/20 rounded-xl">
                <RefreshCw className="w-5 h-5" />
              </div>
              
              <div className="flex-1">
                <h3 className="font-bold mb-1">Update Available</h3>
                <p className="text-sm text-blue-100 mb-3">
                  A new version of First Aid Help is ready. Update now for the latest features and improvements.
                </p>
                
                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleUpdate}
                    className="px-4 py-2 bg-white text-blue-600 rounded-lg font-semibold text-sm hover:bg-blue-50 transition-colors"
                  >
                    Update Now
                  </motion.button>
                  <button
                    onClick={handleDismiss}
                    className="px-4 py-2 text-white/80 hover:text-white text-sm transition-colors"
                  >
                    Later
                  </button>
                </div>
              </div>
              
              <button
                onClick={handleDismiss}
                className="p-1 hover:bg-white/10 rounded-lg transition-colors"
                aria-label="Dismiss"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default PWAUpdateNotification;
