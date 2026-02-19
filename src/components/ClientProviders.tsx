/**
 * Client Providers Component
 * 
 * Wraps the app with client-side providers and utilities.
 * Handles:
 * - Language context for global language state management
 * - Page preloading for offline support
 * - Global client-side initialization
 * - Service worker monitoring
 */

'use client';

import { useEffect } from 'react';
import { usePagePreload } from '@/hooks';
import { offlineCache } from '@/lib/offline-cache';
import { LanguageProvider } from '@/contexts/LanguageContext';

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
        
        // MOBILE DEBUG: Log cache status
        if ('caches' in window) {
          caches.keys().then(cacheNames => {
            console.log('[PWA] Available caches:', cacheNames);
            cacheNames.forEach(cacheName => {
              if (cacheName.includes('pages') || cacheName.includes('app-pages')) {
                caches.open(cacheName).then(cache => {
                  cache.keys().then(keys => {
                    console.log(`[PWA] ${cacheName} contains ${keys.length} entries:`, 
                      keys.map(k => k.url).filter(u => !u.includes('_next/static')).slice(0, 10)
                    );
                  });
                });
              }
            });
          });
        }
      }).catch((error) => {
        console.error('[PWA] Service Worker registration failed:', error);
      });
      
      // MOBILE DEBUG: Monitor SW controller changes
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        console.log('[PWA] Service Worker controller changed - new SW activated');
      });
    }
  }, []);

  return (
    <LanguageProvider>
      {children}
    </LanguageProvider>
  );
}
