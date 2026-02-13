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

  return <>{children}</>;
}
