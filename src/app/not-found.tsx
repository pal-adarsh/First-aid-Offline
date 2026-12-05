import Link from 'next/link';
import { AlertCircle, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="min-h-[100dvh] bg-slate-950 text-slate-100 flex items-center justify-center p-6">
      <div className="max-w-md w-full rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-8 text-center">
        <p className="text-sm font-semibold text-red-400 mb-2">404 — Page not found</p>
        <h1 className="text-2xl font-bold mb-3">We could not find that page</h1>
        <p className="text-slate-400 text-sm mb-6">
          The link may be broken or the page may have moved. You can return home or open emergency guidance directly.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/home"
            className="inline-flex items-center justify-center gap-2 min-h-11 px-5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-sm transition-colors"
          >
            <AlertCircle className="w-4 h-4" aria-hidden="true" />
            <span>Emergency Home</span>
          </Link>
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
