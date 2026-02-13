/**
 * Service Worker Monitor Component
 * 
 * Monitors service worker registration and provides debugging info.
 * Only shown in development or when there are issues.
 */

'use client';

import { useEffect, useState } from 'react';

export function ServiceWorkerMonitor() {
  const [swStatus, setSWStatus] = useState<'checking' | 'registered' | 'not-supported' | 'error'>('checking');
  const [errorMessage, setErrorMessage] = useState<string>('');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Check if service workers are supported
    if (!('serviceWorker' in navigator)) {
      setSWStatus('not-supported');
      return;
    }

    // Check registration status
    navigator.serviceWorker.ready
      .then((registration) => {
        console.log('[SW Monitor] Service Worker registered:', registration);
        setSWStatus('registered');
        
        // Log cache names for debugging
        if (typeof caches !== 'undefined') {
          caches.keys().then((cacheNames) => {
            console.log('[SW Monitor] Active caches:', cacheNames);
          });
        }
      })
      .catch((error) => {
        console.error('[SW Monitor] Service Worker registration failed:', error);
        setSWStatus('error');
        setErrorMessage(error.message);
      });

    // Listen for service worker updates
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      console.log('[SW Monitor] Service Worker controller changed - new version active');
    });

    // Check for existing registration
    navigator.serviceWorker.getRegistration().then((registration) => {
      if (registration) {
        console.log('[SW Monitor] Existing registration found:', {
          scope: registration.scope,
          updateViaCache: registration.updateViaCache,
          active: !!registration.active,
          waiting: !!registration.waiting,
          installing: !!registration.installing,
        });
      }
    });
  }, []);

  // Only show in development or if there's an error
  if (process.env.NODE_ENV === 'production' && swStatus === 'registered') {
    return null;
  }

  return (
    <div 
      className="fixed bottom-2 right-2 z-[9999] text-xs bg-slate-900/90 text-white p-2 rounded-lg border border-slate-700 max-w-xs"
      style={{ fontSize: '10px' }}
    >
      <div className="font-bold mb-1">🔧 SW Monitor</div>
      <div className="space-y-1">
        <div>Status: <span className={
          swStatus === 'registered' ? 'text-green-400' :
          swStatus === 'error' ? 'text-red-400' :
          swStatus === 'not-supported' ? 'text-yellow-400' :
          'text-blue-400'
        }>{swStatus}</span></div>
        {errorMessage && (
          <div className="text-red-400">Error: {errorMessage}</div>
        )}
        {swStatus === 'registered' && (
          <div className="text-green-400">✅ Offline mode ready</div>
        )}
      </div>
    </div>
  );
}
