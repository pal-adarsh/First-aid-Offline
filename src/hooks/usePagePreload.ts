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
      // Check if we're online to preload
      const isOnline = navigator.onLine;
      
      // Preload using Next.js router prefetch
      if (isOnline) {
        CRITICAL_ROUTES.forEach((route) => {
          // Use fetch to ensure service worker caches these routes
          fetch(route, {
            method: 'GET',
            credentials: 'same-origin',
            cache: 'force-cache',
          }).catch(() => {
            // Silently fail - it's just a cache optimization
            console.log(`Failed to preload: ${route}`);
          });
        });
      }
      
      // Also preload using link prefetch for better browser support
      const link = document.createElement('link');
      const supportsPreload = link.relList && link.relList.supports && link.relList.supports('prefetch');

      if (supportsPreload) {
        CRITICAL_ROUTES.forEach((route) => {
          const prefetchLink = document.createElement('link');
          prefetchLink.rel = 'prefetch';
          prefetchLink.href = route;
          prefetchLink.as = 'document';
          document.head.appendChild(prefetchLink);
        });
      }
    }, 2000); // Wait 2 seconds after page load

    return () => clearTimeout(timer);
  }, []);
}
