import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { COLLECTION_FILTERS, PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const results = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.collection.toLowerCase().includes(trimmed) ||
          p.shortDescription.toLowerCase().includes(trimmed)
      )
    : PRODUCTS.slice(0, 4);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#292929]/45 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search AURELLE"
    >
      <div className="w-full max-w-3xl bg-[#F7F5F0] border border-[#E9E1D5] shadow-2xl p-6 sm:p-10">
        <div className="flex items-center justify-between border-b border-[#C6A66B]/40 pb-4">
          <div className="flex items-center gap-3 flex-1">
            <Search className="w-5 h-5 text-[#C6A66B]" strokeWidth={1.5} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search rings, aquamarine, necklaces, collections..."
              className="w-full bg-transparent text-[#292929] placeholder:text-[#292929]/45 text-base sm:text-lg focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            aria-label="Close search"
            className="p-1.5 text-[#292929]/70 hover:text-[#292929]"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Collection quick links */}
        <div className="mt-5 flex flex-wrap gap-2">
          {COLLECTION_FILTERS.filter((c) => c !== 'All').map((col) => (
            <Link
              key={col}
              to={`/collections?category=${encodeURIComponent(col)}`}
              onClick={() => setIsSearchOpen(false)}
              className="text-[11px] uppercase tracking-[0.16em] px-3 py-1.5 bg-[#FFFFFF] border border-[#E9E1D5] text-[#292929]/80 hover:border-[#C6A66B] hover:text-[#292929] transition-colors"
            >
              {col}
            </Link>
          ))}
        </div>

        {/* Results */}
        <div className="mt-7">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#292929]/60 mb-4">
            {trimmed ? `Results for "${query}" (${results.length})` : 'Featured Creations'}
          </p>
          {results.length === 0 ? (
            <p className="text-sm text-[#292929]/70 py-6">
              No pieces matched your search. Explore our full Signature Collection instead.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-80 overflow-y-auto pr-1">
              {results.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.slug}`}
                  onClick={() => setIsSearchOpen(false)}
                  className="flex items-center gap-4 p-3 bg-[#FFFFFF] border border-[#E9E1D5] hover:border-[#C6A66B] transition-colors group"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#C6A66B]">
                      {product.collection}
                    </p>
                    <p className="font-serif-editorial text-lg text-[#292929] truncate group-hover:text-[#C6A66B] transition-colors">
                      {product.name}
                    </p>
                    <p className="text-[11px] text-[#292929]/60 truncate">{product.priceDisplay}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#C6A66B] opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
