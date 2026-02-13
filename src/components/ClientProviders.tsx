/**
 * Client Providers Component
 * 
 * Wraps the app with client-side providers and utilities.
 * Handles:
 * - Page preloading for offline support
 * - Global client-side initialization
 * - Service worker monitoring
 */

'use client';

import { useEffect } from 'react';
import { usePagePreload } from '@/hooks';
import { offlineCache } from '@/lib/offline-cache';

export function ClientProviders({ children }: { children: React.ReactNode }) {
  // Preload critical pages for offline use
  usePagePreload();

  // Initialize offline data cache
  useEffect(() => {
    offlineCache.initialize();
    
    // Log service worker status for debugging
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then((registration) => {
        console.log('[PWA] Service Worker ready:', registration.scope);
      }).catch((error) => {
        console.error('[PWA] Service Worker registration failed:', error);
      });
    }
  }, []);

  return <>{children}</>;
}
