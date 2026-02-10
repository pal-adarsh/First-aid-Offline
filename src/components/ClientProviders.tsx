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

export function ClientProviders({ children }: { children: React.ReactNode }) {
  // Preload critical pages for offline use
  usePagePreload();

  // Add smooth scrolling behavior
  useEffect(() => {
    // Ensure smooth scrolling is enabled
    document.documentElement.style.scrollBehavior = 'smooth';

    // Prevent pull-to-refresh on mobile for better PWA experience
    let lastTouchY = 0;
    const preventPullToRefresh = (e: TouchEvent) => {
      const touch = e.touches[0];
      const currentY = touch.clientY;

      if (currentY > lastTouchY && window.scrollY === 0) {
        e.preventDefault();
      }

      lastTouchY = currentY;
    };

    document.addEventListener('touchstart', preventPullToRefresh, { passive: false });
    document.addEventListener('touchmove', preventPullToRefresh, { passive: false });

    return () => {
      document.removeEventListener('touchstart', preventPullToRefresh);
      document.removeEventListener('touchmove', preventPullToRefresh);
    };
  }, []);

  return <>{children}</>;
}
