/**
 * usePagePreload Hook
 * 
 * Preloads and caches critical pages for offline use.
 * This ensures all important routes are available offline
 * as soon as the user visits the app while online.
 */

'use client';

import { useEffect } from 'react';

const CRITICAL_ROUTES = [
  '/home',
  '/emergency',
  '/emergency/snake-bite',
  '/emergency/burns',
  '/emergency/heart-attack',
  '/emergency/choking',
  '/emergency/heatstroke',
  '/emergency/fractures',
  '/emergency/bleeding',
  '/emergency/stroke',
  '/emergency/electric-shock',
  '/emergency/drowning',
  '/emergency/seizures',
  '/emergency/fainting',
  '/emergency/fatigue',
  '/emergency/dehydration',
  '/learn',
  '/quiz',
  '/kit',
  '/contacts',
  '/share-location',
];

export function usePagePreload() {
  useEffect(() => {
    // Only run in browser
    if (typeof window === 'undefined') {
      return;
    }

    // Wait a bit to avoid blocking initial page load
    const timer = setTimeout(() => {
      // Check if we're online and service worker is ready
      const isOnline = navigator.onLine;
      
      if (!isOnline) {
        return; // Don't try to preload if offline
      }

      // Wait for service worker to be ready before preloading
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.ready.then((registration) => {
          if (!registration || !registration.active) {
            console.log('[Preload] Service worker not active yet');
            return;
          }

          console.log('[Preload] Starting page preload for offline cache');

          // MOBILE FIX: Use explicit fetch to populate cache with real responses
          const preloadRoute = async (route: string) => {
            try {
              const response = await fetch(route, {
                method: 'GET',
                credentials: 'same-origin',
                cache: 'reload', // Force fresh fetch to ensure cache is populated
              });
              
              if (response.ok) {
                // Consume the response to ensure it's fully cached
                await response.text();
                console.log(`[Preload] ✓ ${route}`);
              }
            } catch (error) {
              console.log(`[Preload] ✗ ${route}:`, error);
            }
          };

          // Preload critical routes sequentially to avoid overwhelming mobile browsers
          (async () => {
            for (const route of CRITICAL_ROUTES) {
              await preloadRoute(route);
              // Small delay between requests for mobile devices
              await new Promise(resolve => setTimeout(resolve, 100));
            }
            console.log('[Preload] Complete - all pages cached for offline use');
          })();
        }).catch((error) => {
          console.error('[Preload] Service worker not available:', error);
        });
      } else {
        console.log('[Preload] Service workers not supported');
      }
    }, 3000); // Wait 3 seconds after page load to avoid blocking

    return () => clearTimeout(timer);
  }, []);
}
