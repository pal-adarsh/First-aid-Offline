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
  const isOffline = useOffline();
  const isOnline = isOnlineProp ?? !isOffline;
  
  return (
    <AnimatePresence>
      {(!isOnline || showWhenOnline) && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          className={`fixed top-0 left-0 right-0 z-50 px-4 py-2 text-center text-sm font-medium ${
            isOnline
              ? 'bg-green-500 text-white'
              : 'bg-amber-500 text-white'
          }`}
        >
          <div className="flex items-center justify-center gap-2">
            {isOnline ? (
              <>
                <CheckCircle className="w-4 h-4" />
                <span>Online - All features available</span>
              </>
            ) : (
              <>
                <WifiOff className="w-4 h-4" />
                <span>Offline - App fully functional</span>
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
