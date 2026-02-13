/**
 * Offline Data Cache
 * 
 * Pre-caches critical data in localStorage to ensure availability offline.
 * This is a fallback layer in addition to service worker caching.
 */

import { emergencyData } from '@/data/emergencies';
import { kitProducts } from '@/data/kit-items';

const CACHE_KEYS = {
  EMERGENCY_DATA: 'firstaid_emergency_data_cache',
  KIT_ITEMS: 'firstaid_kit_items_cache',
  LAST_UPDATED: 'firstaid_cache_last_updated',
} as const;

const CACHE_VERSION = '1.0.0';

/**
 * Check if localStorage is available
 */
function isLocalStorageAvailable(): boolean {
  if (typeof window === 'undefined') return false;
  
  try {
    const testKey = '__cache_test__';
    localStorage.setItem(testKey, testKey);
    localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

/**
 * Cache emergency data for offline access
 */
export function cacheEmergencyData(): void {
  if (!isLocalStorageAvailable()) return;
  
  try {
    const cacheData = {
      version: CACHE_VERSION,
      data: emergencyData,
      timestamp: Date.now(),
    };
    
    localStorage.setItem(CACHE_KEYS.EMERGENCY_DATA, JSON.stringify(cacheData));
    localStorage.setItem(CACHE_KEYS.LAST_UPDATED, Date.now().toString());
  } catch (error) {
    console.error('Failed to cache emergency data:', error);
  }
}

/**
 * Cache kit items data for offline access
 */
export function cacheKitItems(): void {
  if (!isLocalStorageAvailable()) return;
  
  try {
    const cacheData = {
      version: CACHE_VERSION,
      data: kitProducts,
      timestamp: Date.now(),
    };
    
    localStorage.setItem(CACHE_KEYS.KIT_ITEMS, JSON.stringify(cacheData));
  } catch (error) {
    console.error('Failed to cache kit items:', error);
  }
}

/**
 * Get cached emergency data
 */
export function getCachedEmergencyData() {
  if (!isLocalStorageAvailable()) return emergencyData;
  
  try {
    const cached = localStorage.getItem(CACHE_KEYS.EMERGENCY_DATA);
    if (cached) {
      const { data, version } = JSON.parse(cached);
      if (version === CACHE_VERSION) {
        return data;
      }
    }
  } catch (error) {
    console.error('Failed to retrieve cached emergency data:', error);
  }
  
  return emergencyData;
}

/**
 * Get cached kit items
 */
export function getCachedKitItems() {
  if (!isLocalStorageAvailable()) return kitProducts;
  
  try {
    const cached = localStorage.getItem(CACHE_KEYS.KIT_ITEMS);
    if (cached) {
      const { data, version } = JSON.parse(cached);
      if (version === CACHE_VERSION) {
        return data;
      }
    }
  } catch (error) {
    console.error('Failed to retrieve cached kit items:', error);
  }
  
  return kitProducts;
}

/**
 * Initialize offline cache
 */
export function initializeOfflineCache(): void {
  if (typeof window === 'undefined') return;
  
  // Always cache data on first load for offline reliability
  const lastUpdated = localStorage.getItem(CACHE_KEYS.LAST_UPDATED);
  
  if (!lastUpdated) {
    // First time - cache everything immediately
    cacheEmergencyData();
    cacheKitItems();
  } else {
    // Update cache once per day
    const oneDayAgo = Date.now() - 24 * 60 * 60 * 1000;
    if (parseInt(lastUpdated) < oneDayAgo) {
      cacheEmergencyData();
      cacheKitItems();
    }
  }
}

/**
 * Offline data cache service
 */
export const offlineCache = {
  initialize: initializeOfflineCache,
  cacheEmergencyData,
  cacheKitItems,
  getCachedEmergencyData,
  getCachedKitItems,
};
