/**
 * Offline Indicator Component
 * 
 * Shows when the app is offline.
 * Reassures users that the app works without internet.
 */

'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { WifiOff, CheckCircle } from 'lucide-react';
import { useOffline } from '@/hooks';

interface OfflineIndicatorProps {
  isOnline?: boolean;
  showWhenOnline?: boolean;
}

export function OfflineIndicator({
  isOnline: isOnlineProp,
  showWhenOnline = false,
}: OfflineIndicatorProps) {
  const offlineState = useOffline();
  const isOnline = isOnlineProp ?? offlineState.isOnline;
  
  return (
    <AnimatePresence>
      {(!isOnline || showWhenOnline) && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ type: "spring", damping: 20 }}
          className={`px-4 py-3 text-center text-sm font-medium shadow-lg ${
            isOnline
              ? 'bg-linear-to-r from-green-500 to-emerald-600 text-white'
              : 'bg-linear-to-r from-amber-500 to-orange-600 text-white'
          }`}
        >
          <div className="flex items-center justify-center gap-2 max-w-7xl mx-auto">
            {isOnline ? (
              <>
                <CheckCircle className="w-5 h-5" />
                <span className="font-semibold">Online - All features available</span>
              </>
            ) : (
              <>
                <motion.div
                  animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  <WifiOff className="w-5 h-5" />
                </motion.div>
                <span className="font-semibold">Offline Mode - App fully functional ✨</span>
              </>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Offline Badge - Small indicator for headers
 */
export function OfflineBadge({ isOnline }: { isOnline: boolean }) {
  if (isOnline) return null;
  
  return (
    <motion.span
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className="inline-flex items-center gap-1 px-2 py-1 bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-300 rounded-full text-xs font-medium"
    >
      <WifiOff className="w-3 h-3" />
      <span>Offline</span>
    </motion.span>
  );
}
