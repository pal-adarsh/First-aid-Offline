/**
 * useOffline Hook
 * 
 * Monitors online/offline status for the PWA.
 * Used to show offline indicators and manage offline functionality.
 */

'use client';

import { useState, useEffect } from 'react';
import { OfflineState } from '@/types';
import { analytics } from '@/lib/analytics';

interface UseOfflineReturn extends OfflineState {
  checkConnection: () => boolean;
}

/**
 * Hook for monitoring offline status
 */
export function useOffline(): UseOfflineReturn {
  const [state, setState] = useState<OfflineState>({
    isOnline: true,
    lastOnline: null,
  });
  
  useEffect(() => {
    // Set initial state
    if (typeof navigator !== 'undefined') {
      setState(prev => ({
        ...prev,
        isOnline: navigator.onLine,
        lastOnline: navigator.onLine ? Date.now() : prev.lastOnline,
      }));
    }
    
    const handleOnline = () => {
      setState({
        isOnline: true,
        lastOnline: Date.now(),
      });
      analytics.trackOfflineMode(false);
    };
    
    const handleOffline = () => {
      setState(prev => ({
        ...prev,
        isOnline: false,
      }));
      analytics.trackOfflineMode(true);
    };
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);
  
  const checkConnection = (): boolean => {
    if (typeof navigator !== 'undefined') {
      return navigator.onLine;
    }
    return true;
  };
  
  return {
    ...state,
    checkConnection,
  };
}
