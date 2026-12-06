/**
 * Offline Fallback Page
 * 
 * Displayed when a page is requested offline but not cached.
 * Provides helpful information and links to cached pages.
 * Supports multi-language via useLanguage hook.
 */

'use client';

import { WifiOff, Home, AlertTriangle, Phone, RefreshCw } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui';
import { useLanguage } from '@/hooks';

export default function OfflinePage() {
  const { t } = useLanguage();

  const handleRefresh = () => {
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  return (
    <div className="min-h-[100dvh] bg-[#060D17] flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-7xl w-full flex justify-center">
        <div className="max-w-md w-full text-center">
        {/* Icon */}
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-slate-800 rounded-full mb-4">
            <WifiOff className="w-12 h-12 text-slate-400" />
          </div>
          
          <h1 className="text-3xl font-bold text-white mb-2 font-heading">
            {t.offline.title}
          </h1>
          
          <p className="text-slate-400 text-lg">
            {t.offline.subtitle}
          </p>
        </div>

        {/* Description */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-slate-700">
          <p className="text-slate-300 mb-4">
            {t.offline.description}
          </p>
          
          <div className="flex items-start gap-3 text-left text-sm text-slate-400">
            <AlertTriangle className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
            <p>
              {t.offline.tip}
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
          <Link href="/home" className="block">
            <Button variant="primary" className="w-full">
              <Home className="w-5 h-5" />
              {t.offline.goHome}
            </Button>
          </Link>

          <Link href="/emergency" className="block">
            <Button variant="secondary" className="w-full">
              <AlertTriangle className="w-5 h-5" />
              {t.offline.emergencyGuides}
            </Button>
          </Link>

          <button
            onClick={handleRefresh}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
          >
            <RefreshCw className="w-5 h-5" />
            {t.offline.retry}
          </button>

          <a
            href="tel:112"
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors font-bold"
          >
            <Phone className="w-5 h-5" />
            {t.offline.emergencyCall}
          </a>
        </div>

        {/* Footer Info */}
        <div className="mt-8 text-sm text-slate-500">
          <p>{t.offline.footer}</p>
        </div>
      </div>
      </div>
    </div>
  );
}

