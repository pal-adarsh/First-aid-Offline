/**
 * useLocation Hook
 * 
 * Manages user location for emergency sharing.
 * Provides functions for getting location and sharing via WhatsApp.
 */

'use client';

import { useState, useCallback } from 'react';
import { UserLocation, LocationSharingState } from '@/types';
import * as locationService from '@/lib/location';

interface UseLocationReturn extends LocationSharingState {
  getLocation: () => Promise<UserLocation | null>;
  shareViaWhatsApp: (phoneNumber?: string) => Promise<void>;
  shareLocation: (phoneNumber?: string) => Promise<void>;
  clearError: () => void;
  isSupported: boolean;
}

/**
 * Hook for managing location functionality
 */
export function useLocation(): UseLocationReturn {
  const [state, setState] = useState<LocationSharingState>({
    isSharing: false,
    location: null,
    error: null,
    lastShared: null,
  });
  
  const isSupported = locationService.isGeolocationSupported();
  
  const getLocation = useCallback(async (): Promise<UserLocation | null> => {
    setState(prev => ({ ...prev, isSharing: true, error: null }));
    
    try {
      const location = await locationService.getCurrentLocation();
      setState(prev => ({
        ...prev,
        isSharing: false,
        location,
        error: null,
      }));
      return location;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to get location';
      setState(prev => ({
        ...prev,
        isSharing: false,
        error: message,
      }));
      return null;
    }
  }, []);
  
  const shareViaWhatsApp = useCallback(async (phoneNumber?: string): Promise<void> => {
    setState(prev => ({ ...prev, isSharing: true, error: null }));
    
    try {
      await locationService.shareLocationViaWhatsApp(phoneNumber);
      setState(prev => ({
        ...prev,
        isSharing: false,
        lastShared: Date.now(),
      }));
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to share location';
      setState(prev => ({
        ...prev,
        isSharing: false,
        error: message,
      }));
      throw error;
    }
  }, []);
  
  const clearError = useCallback(() => {
    setState(prev => ({ ...prev, error: null }));
  }, []);
  
  // Alias for shareViaWhatsApp for convenience
  const shareLocation = shareViaWhatsApp;
  
  return {
    ...state,
    getLocation,
    shareViaWhatsApp,
    shareLocation,
    clearError,
    isSupported,
  };
}
