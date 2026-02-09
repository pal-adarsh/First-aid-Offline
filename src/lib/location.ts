/**
 * Location Service
 * 
 * Handles geolocation functionality for:
 * - Getting user's current location
 * - Sharing location via WhatsApp
 * - Generating emergency messages with location links
 * 
 * Uses the Geolocation API for offline-first location access.
 * Location is only accessed when user explicitly requests it.
 */

import { UserLocation } from '@/types';

/**
 * Check if Geolocation API is supported
 */
export function isGeolocationSupported(): boolean {
  if (typeof window === 'undefined') return false;
  return 'geolocation' in navigator;
}

/**
 * Get current user location
 * 
 * @returns Promise with UserLocation or error
 */
export function getCurrentLocation(): Promise<UserLocation> {
  return new Promise((resolve, reject) => {
    if (!isGeolocationSupported()) {
      reject(new Error('Geolocation is not supported by this browser'));
      return;
    }
    
    const options: PositionOptions = {
      enableHighAccuracy: true,  // Use GPS if available
      timeout: 10000,            // 10 second timeout
      maximumAge: 60000,         // Accept cached location up to 1 minute old
    };
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const location: UserLocation = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: position.timestamp,
        };
        resolve(location);
      },
      (error) => {
        let errorMessage: string;
        
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location permission denied. Please enable location access.';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location information unavailable. Please try again.';
            break;
          case error.TIMEOUT:
            errorMessage = 'Location request timed out. Please try again.';
            break;
          default:
            errorMessage = 'An unknown error occurred while getting location.';
        }
        
        reject(new Error(errorMessage));
      },
      options
    );
  });
}

/**
 * Generate Google Maps link from coordinates
 */
export function generateMapsLink(location: UserLocation): string {
  return `https://www.google.com/maps?q=${location.latitude},${location.longitude}`;
}

/**
 * Generate WhatsApp share URL with location and emergency message
 * 
 * @param location - User's current location
 * @param phoneNumber - Phone number to send message to (with country code)
 * @param customMessage - Optional custom message
 * @returns WhatsApp deep link URL
 */
export function generateWhatsAppShareUrl(
  location: UserLocation,
  phoneNumber?: string,
  customMessage?: string
): string {
  const mapsLink = generateMapsLink(location);
  
  const defaultMessage = `🆘 EMERGENCY ALERT 🆘

I need immediate help. Please reach me at this location:

📍 ${mapsLink}

🔴 This is an emergency. Please respond urgently.

Sent via First Aid Help App`;

  const message = customMessage || defaultMessage;
  const encodedMessage = encodeURIComponent(message);
  
  // If phone number provided, use direct message
  if (phoneNumber) {
    // Remove any non-digit characters except +
    const cleanNumber = phoneNumber.replace(/[^\d+]/g, '');
    return `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
  }
  
  // Otherwise, open WhatsApp with message ready to send
  return `https://wa.me/?text=${encodedMessage}`;
}

/**
 * Open WhatsApp with emergency location message
 * 
 * @param phoneNumber - Optional phone number to send to
 */
export async function shareLocationViaWhatsApp(phoneNumber?: string): Promise<void> {
  try {
    const location = await getCurrentLocation();
    const whatsappUrl = generateWhatsAppShareUrl(location, phoneNumber);
    
    // Open WhatsApp securely
    const win = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    if (!win) {
      throw new Error('Popup blocked. Please allow popups for this site.');
    }
  } catch (error) {
    throw error;
  }
}

/**
 * Format location for display
 */
export function formatLocation(location: UserLocation): string {
  return `${location.latitude.toFixed(6)}, ${location.longitude.toFixed(6)}`;
}

/**
 * Calculate distance between two locations (in meters)
 * Uses Haversine formula
 */
export function calculateDistance(
  loc1: UserLocation,
  loc2: UserLocation
): number {
  const R = 6371000; // Earth's radius in meters
  
  const lat1Rad = (loc1.latitude * Math.PI) / 180;
  const lat2Rad = (loc2.latitude * Math.PI) / 180;
  const deltaLat = ((loc2.latitude - loc1.latitude) * Math.PI) / 180;
  const deltaLon = ((loc2.longitude - loc1.longitude) * Math.PI) / 180;
  
  const a =
    Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
    Math.cos(lat1Rad) *
      Math.cos(lat2Rad) *
      Math.sin(deltaLon / 2) *
      Math.sin(deltaLon / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  
  return R * c;
}
