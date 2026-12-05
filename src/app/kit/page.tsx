'use client';

import React, { useState } from 'react';
import { kitProducts } from '@/data/kit-items';
import { Card } from '@/components/ui/Card';
import { useLanguage } from '@/hooks';
import {
  ShoppingBag,
  Search,
  CheckCircle,
  ExternalLink,
  Shield,
  Stethoscope,
  Wrench,
  Droplets,
  Package,
  X,
} from 'lucide-react';
import { clsx } from 'clsx';

const categories = [
  { id: 'All', icon: Package },
  { id: 'Essentials', icon: Shield },
  { id: 'Tools', icon: Wrench },
  { id: 'Trauma', icon: Droplets },
  { id: 'Diagnostic', icon: Stethoscope },
  { id: 'Sanitation', icon: Shield },
  { id: 'Medication', icon: Droplets },
];

const PACKED_STORAGE_KEY = 'first_aid_kit_packed';

export default function KitPage() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [packedIds, setPackedIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem(PACKED_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const togglePacked = (id: string) => {
    setPackedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem(PACKED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const q = searchQuery.trim().toLowerCase();
  const filteredProducts = kitProducts.filter((product) => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch =
      !q ||
      product.name.toLowerCase().includes(q) ||
      product.tags.some((tag) => tag.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-[100dvh] bg-[#060D17] pb-20 relative">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,_rgba(13,148,136,0.18),_transparent_70%)] pointer-events-none"
      />

      {/* Header */}
      <section className="relative z-10 pt-10 pb-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 bg-teal-600 rounded-xl text-white">
                <ShoppingBag className="w-6 h-6" aria-hidden="true" />
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold text-white tracking-tight font-orbitron">
                {t.kit.title}
              </h1>
            </div>
            <p className="text-base sm:text-lg text-slate-300 max-w-[60ch]">
              {t.kit.subtitle}
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm font-semibold text-teal-300 self-start md:self-auto">
            <CheckCircle className="w-4 h-4 text-teal-400" aria-hidden="true" />
            <span>
              {packedIds.length} / {kitProducts.length} Packed
            </span>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 relative z-10">
        {/* Search */}
        <div className="mb-6 relative">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label={t.kit.searchPlaceholder}
            placeholder={t.kit.searchPlaceholder}
            className="w-full pl-12 pr-11 py-3.5 min-h-12 bg-slate-900 rounded-xl border border-slate-700 text-white text-base focus:border-teal-500 focus:outline-none transition-colors placeholder:text-slate-500"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Categories */}
        <div className="flex gap-2.5 overflow-x-auto pb-5 no-scrollbar">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={clsx(
                  'flex items-center gap-2 px-4 min-h-11 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors border cursor-pointer touch-manipulation',
                  isActive
                    ? 'bg-teal-600 text-white border-teal-500'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-600'
                )}
              >
                <Icon className={clsx('w-4 h-4', isActive ? 'text-white' : 'text-teal-400')} aria-hidden="true" />
                <span>{cat.id}</span>
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProducts.map((product) => {
            const isPacked = packedIds.includes(product.id);
            return (
              <Card
                key={product.id}
                className={clsx(
                  'overflow-hidden group transition-all duration-200 border bg-slate-900/90 flex flex-col h-full',
                  isPacked ? 'border-teal-500/50' : 'border-slate-800 hover:border-slate-700'
                )}
              >
                <div className="relative h-48 overflow-hidden bg-slate-950">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (img.dataset.fallback) return;
                      img.dataset.fallback = '1';
                      img.style.display = 'none';
                    }}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {product.isEssential && (
                    <span className="absolute top-3 right-3 bg-red-600 text-white text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                      {t.kit.essential}
                    </span>
                  )}
                </div>

                <div className="p-5 flex flex-col grow">
                  <h3 className="text-lg font-bold text-white leading-snug font-orbitron mb-2">
                    {product.name}
                  </h3>
                  <p className="text-slate-400 text-sm mb-4 line-clamp-2">{product.description}</p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-teal-500/10 text-teal-300 text-xs font-medium px-2 py-0.5 rounded-md border border-teal-500/20"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
                    <a
                      href={product.amazonUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-10 text-teal-400 text-sm font-semibold hover:text-teal-300 transition-colors"
                    >
                      <span>{t.kit.buyNow}</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => togglePacked(product.id)}
                      aria-pressed={isPacked}
                      className={clsx(
                        'inline-flex items-center gap-1.5 min-h-10 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer touch-manipulation',
                        isPacked
                          ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      )}
                    >
                      <CheckCircle className="w-4 h-4" aria-hidden="true" />
                      <span>{isPacked ? 'Packed' : 'Mark packed'}</span>
                    </button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-14 px-6 bg-slate-900/70 rounded-2xl border border-dashed border-slate-700">
            <Package className="w-12 h-12 text-slate-500 mx-auto mb-3" aria-hidden="true" />
            <h3 className="text-xl font-bold text-white mb-2 font-orbitron">
              {t.kit.noItemsFound.split('.')[0]}
            </h3>
            <p className="text-slate-400 text-sm mb-4">{t.kit.noItemsFound}</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="min-h-11 px-5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold cursor-pointer touch-manipulation"
            >
              Clear filters
            </button>
          </div>
        )}
      </main>

      {/* Medical Disclaimer */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 relative z-10">
        <div className="bg-amber-950/20 border border-amber-500/30 rounded-2xl p-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <div className="bg-amber-500/15 p-3 rounded-xl border border-amber-500/30 shrink-0">
            <Shield className="w-7 h-7 text-amber-400" aria-hidden="true" />
          </div>
          <div>
            <h4 className="text-base font-bold text-amber-400 mb-1 font-orbitron">
              Medical Disclaimer
            </h4>
            <p className="text-slate-300 leading-relaxed text-sm">
              The products listed above are general recommendations for a standard first-aid kit. Always consult a medical professional for specific medical supplies and regularly check expiration dates.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
