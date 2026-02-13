/**
 * Client Providers Component
 * 
 * Wraps the app with client-side providers and utilities.
 * Handles:
 * - Page preloading for offline support
 * - Global client-side initialization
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
  }, []);

  // Add smooth scrolling behavior
  useEffect(() => {
    // Ensure smooth scrolling is enabled
    document.documentElement.style.scrollBehavior = 'smooth';

    // Prevent pull-to-refresh on mobile for better PWA experience
    // This helps prevent accidental page reloads
    let lastTouchY = 0;
    let preventPull = false;

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      lastTouchY = e.touches[0].clientY;
      // Only prevent if we're at the top of the page
      preventPull = window.scrollY === 0;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      const touchY = e.touches[0].clientY;
      const touchYDelta = touchY - lastTouchY;
      lastTouchY = touchY;

      // If trying to scroll down when already at top, prevent pull-to-refresh
      if (preventPull && touchYDelta > 0 && window.scrollY === 0) {
        e.preventDefault();
        return;
      }
    };

    const handleTouchEnd = () => {
      preventPull = false;
    };

    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchmove', handleTouchMove, { passive: false });
    document.addEventListener('touchend', handleTouchEnd, { passive: true });

    // Ensure body can scroll
    document.body.style.overflow = 'auto';
    document.body.style.overflowX = 'hidden';

    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);

  return <>{children}</>;
}
