/**
 * Service Worker Registration Component
 * 
 * Registers the custom service worker for offline functionality.
 * Must be rendered on the client side only.
 */

'use client';

import { useEffect } from 'react';

export function ServiceWorkerRegistration() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    // Register in production, skip in development unless enabled
    const shouldRegister = process.env.NODE_ENV === 'production' || 
                          process.env.NEXT_PUBLIC_ENABLE_SW === 'true';
    
    if (!shouldRegister) {
      console.log('[SW Registration] Skipped in development mode');
      return;
    }

    // Check if service workers are supported
    if (!('serviceWorker' in navigator)) {
      console.warn('[SW Registration] Service Workers not supported');
      return;
    }

    // Register the service worker
    const registerServiceWorker = async () => {
      try {
        console.log('[SW Registration] Registering service worker...');
        
        const registration = await navigator.serviceWorker.register('/sw.js', {
          scope: '/',
          updateViaCache: 'none', // Always check for updates
        });

        console.log('[SW Registration] Service worker registered successfully:', {
          scope: registration.scope,
          active: !!registration.active,
          waiting: !!registration.waiting,
        });

        // Check for updates periodically
        setInterval(() => {
          registration.update().catch((error) => {
            console.error('[SW Registration] Update check failed:', error);
          });
        }, 60 * 60 * 1000); // Check every hour

        // Handle updates
        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing;
          if (!newWorker) return;

          console.log('[SW Registration] New service worker found, installing...');

          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              console.log('[SW Registration] New service worker installed, ready to activate');
              
              // Notify user about update (optional)
              if (window.confirm('A new version is available. Reload to update?')) {
                newWorker.postMessage({ type: 'SKIP_WAITING' });
                window.location.reload();
              }
            }
          });
        });

        // Handle controller change (when new SW activates)
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          console.log('[SW Registration] Service worker activated, reloading...');
          window.location.reload();
        });

      } catch (error) {
        console.error('[SW Registration] Registration failed:', error);
      }
    };

    // Register on load
    if (document.readyState === 'complete') {
      registerServiceWorker();
    } else {
      window.addEventListener('load', registerServiceWorker);
      return () => window.removeEventListener('load', registerServiceWorker);
    }
  }, []);

  return null; // This component doesn't render anything
}
