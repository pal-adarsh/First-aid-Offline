'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Global app error:', error);
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-[100dvh] bg-slate-950 text-slate-100 flex items-center justify-center p-6 font-sans">
        <div role="alert" className="max-w-md w-full rounded-2xl border border-slate-800 bg-slate-900 p-6 text-center">
          <h1 className="text-xl font-bold mb-2">Application error</h1>
          <p className="text-slate-400 text-sm mb-5">
            Unable to display this screen right now. Try again or return to the home page.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              type="button"
              onClick={reset}
              className="min-h-11 px-5 rounded-xl bg-blue-600 text-white font-semibold text-sm cursor-pointer"
            >
              Try again
            </button>
            <Link
              href="/"
              className="inline-flex items-center justify-center min-h-11 px-5 rounded-xl border border-slate-700 text-slate-200 font-semibold text-sm"
            >
              Go Home
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
