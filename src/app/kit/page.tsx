'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { kitProducts } from '@/data/kit-items';
import { KitProduct } from '@/types';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
// Navbar provided by layout; do not render here
import { 
  ShoppingBag, 
  Search, 
  Filter, 
  CheckCircle, 
  ExternalLink,
  Shield,
  Stethoscope,
  Wrench,
  Droplets,
  Package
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

export default function KitPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = kitProducts.filter(product => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-900 pb-20 relative">
      
      {/* Animated background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-violet-600/20 rounded-full blur-[120px]" />
      </div>

      {/* Header section */}
      <section className="bg-linear-to-br from-slate-900 to-slate-800 text-white pt-24 pb-12 px-6 rounded-b-[4rem] shadow-2xl relative z-10 border-b border-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-indigo-600 rounded-2xl shadow-lg border border-indigo-500/30">
              <ShoppingBag className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-black tracking-tight font-orbitron">First Aid Kit</h1>
          </div>
          <p className="text-lg text-slate-400 max-w-2xl">
            Essential tools and supplies recommended by medical professionals. Keep these in your home, car, and workplace.
          </p>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-6 -mt-8 relative z-20">
        {/* Search and Filter */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="md:col-span-3 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
            <input
              type="text"
              placeholder="Search items or uses (e.g. bleeding, fever)..."
              className="w-full pl-12 pr-4 py-4 bg-slate-800/80 backdrop-blur-md rounded-3xl shadow-xl border border-white/10 text-white focus:ring-4 focus:ring-indigo-500/20 focus:outline-none transition-all placeholder:text-slate-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="bg-slate-800/80 backdrop-blur-md rounded-3xl shadow-xl border border-white/10 p-2 flex items-center justify-center">
            <Filter className="w-5 h-5 text-indigo-400 mr-2" />
            <span className="text-sm font-semibold text-slate-300">Filters Active</span>
          </div>
        </div>

        {/* Categories horizontal scroll */}
        <div className="flex gap-3 overflow-x-auto pb-6 no-scrollbar">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={clsx(
                  "flex items-center gap-2 px-6 py-3 rounded-2xl font-bold whitespace-nowrap transition-all shadow-lg border",
                  isActive 
                    ? "bg-indigo-600 text-white border-indigo-500 scale-105" 
                    : "bg-slate-800/50 text-slate-400 border-white/5 hover:border-indigo-500/30 hover:bg-slate-800"
                )}
              >
                <Icon className={clsx("w-5 h-5", isActive ? "text-indigo-100" : "text-indigo-500")} />
                {cat.id}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <Card 
              key={product.id}
              className="overflow-hidden group hover:shadow-2xl transition-all duration-300 border-white/10 bg-slate-800/40 backdrop-blur-sm flex flex-col h-full"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute top-4 right-4">
                  {product.isEssential && (
                    <span className="bg-red-500 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-lg border border-red-400/30">
                      Essential
                    </span>
                  )}
                </div>
                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-linear-to-t from-slate-900 to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />
              </div>
              
              <div className="p-6 flex flex-col grow">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-black text-white leading-tight font-orbitron">
                    {product.name}
                  </h3>
                </div>
                <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                  {product.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {product.tags.map(tag => (
                    <span key={tag} className="bg-indigo-500/10 text-indigo-400 text-[10px] font-bold px-2 py-1 rounded-lg border border-indigo-500/20">
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                  <a 
                    href={product.amazonUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-indigo-400 font-bold hover:text-indigo-300 transition-colors"
                  >
                    View on Amazon
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <button className="p-2 text-slate-600 hover:text-green-500 transition-colors">
                    <CheckCircle className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20 bg-slate-800/40 backdrop-blur-sm rounded-[3rem] shadow-xl border border-white/5">
            <Package className="w-16 h-16 text-slate-700 mx-auto mb-4" />
            <h3 className="text-2xl font-black text-white mb-2 font-orbitron">No items found</h3>
            <p className="text-slate-500">Try adjusting your filters or search query.</p>
          </div>
        )}
      </main>

      {/* Footer info */}
      <section className="max-w-4xl mx-auto px-6 py-12 relative z-10">
        <div className="bg-amber-900/20 border-2 border-amber-500/20 rounded-[2.5rem] p-8 flex flex-col md:flex-row gap-6 items-center backdrop-blur-md">
          <div className="bg-amber-500/20 p-4 rounded-3xl border border-amber-500/30">
            <Shield className="w-10 h-10 text-amber-500" />
          </div>
          <div>
            <h4 className="text-xl font-black text-amber-400 mb-2 font-orbitron">Medical Disclaimer</h4>
            <p className="text-slate-400 leading-relaxed text-sm">
              The products listed above are general recommendations for a standard first-aid kit. Always consult with a medical professional for advice on specific medical supplies and their usage. Ensure you regularly check expiration dates and replace items as needed.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
