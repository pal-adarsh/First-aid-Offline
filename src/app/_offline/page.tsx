/**
 * Offline Fallback Page
 * 
 * Displayed when a page is requested offline but not cached.
 * Provides helpful information and links to cached pages.
 */

'use client';

import { WifiOff, Home, AlertTriangle, Phone, RefreshCw } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui';

export default function OfflinePage() {
  const handleRefresh = () => {
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        {/* Icon */}
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-slate-800 rounded-full mb-4">
            <WifiOff className="w-12 h-12 text-slate-400" />
          </div>
          
          <h1 className="text-3xl font-bold text-white mb-2 font-heading">
            You're Offline
          </h1>
          
          <p className="text-slate-400 text-lg">
            This page isn't available offline yet
          </p>
        </div>

        {/* Description */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-slate-700">
          <p className="text-slate-300 mb-4">
            Don't worry! The emergency guidance pages are always available offline 
            once you've visited them.
          </p>
          
          <div className="flex items-start gap-3 text-left text-sm text-slate-400">
            <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
            <p>
              When you're back online, visit the pages you need most so they'll 
              be cached for offline use.
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
          <Link href="/home" className="block">
            <Button variant="primary" className="w-full">
              <Home className="w-5 h-5" />
              Go to Home
            </Button>
          </Link>

          <Link href="/emergency" className="block">
            <Button variant="secondary" className="w-full">
              <AlertTriangle className="w-5 h-5" />
              Emergency Guides
            </Button>
          </Link>

          <button
            onClick={handleRefresh}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
          >
            <RefreshCw className="w-5 h-5" />
            Retry Connection
          </button>

          <a
            href="tel:112"
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors font-bold"
          >
            <Phone className="w-5 h-5" />
            Emergency Call 112
          </a>
        </div>

        {/* Footer Info */}
        <div className="mt-8 text-sm text-slate-500">
          <p>The app works offline after you visit pages while online.</p>
        </div>
      </div>
    </div>
  );
}
