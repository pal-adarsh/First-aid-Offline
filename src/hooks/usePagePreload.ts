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
    // Only run in browser and when online
    if (typeof window === 'undefined' || !navigator.onLine) {
      return;
    }

    // Wait a bit to avoid blocking initial page load
    const timer = setTimeout(() => {
      // Check if the browser supports prefetching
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
      } else {
        // Fallback: Use fetch to cache the pages
        CRITICAL_ROUTES.forEach((route) => {
          fetch(route, {
            method: 'GET',
            mode: 'no-cors',
          }).catch(() => {
            // Silently fail - it's just a cache optimization
          });
        });
      }
    }, 3000); // Wait 3 seconds after page load

    return () => clearTimeout(timer);
  }, []);
}
