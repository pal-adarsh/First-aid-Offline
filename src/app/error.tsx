'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { RotateCcw, Home } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Page error:', error);
  }, [error]);

  return (
    <main
      role="alert"
      className="min-h-[100dvh] bg-slate-950 text-slate-100 flex items-center justify-center p-6"
    >
      <div className="max-w-md w-full rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-8 text-center">
        <h1 className="text-2xl font-bold mb-3">Something went wrong</h1>
        <p className="text-slate-400 text-sm mb-6">
          This section ran into an unexpected problem. Your saved offline data is safe—try reloading or go back home.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 min-h-11 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Try again</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 min-h-11 px-5 rounded-xl border border-slate-700 hover:bg-slate-800 text-slate-200 font-semibold text-sm transition-colors"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Go Home</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
