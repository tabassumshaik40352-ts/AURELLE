import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { COLLECTION_FILTERS, CollectionCategory, PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';

export const CollectionsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = (searchParams.get('category') as CollectionCategory) || 'All';

  const [selectedCategory, setSelectedCategory] = useState<CollectionCategory>(
    COLLECTION_FILTERS.includes(initialCat) ? initialCat : 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const paramCat = searchParams.get('category') as CollectionCategory;
    if (paramCat && COLLECTION_FILTERS.includes(paramCat)) {
      setSelectedCategory(paramCat);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [searchParams]);

  const handleCategoryChange = (category: CollectionCategory) => {
    setSelectedCategory(category);
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const filtered = PRODUCTS.filter((product) => {
    const matchesCat =
      selectedCategory === 'All' || product.categories.includes(selectedCategory);
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      product.name.toLowerCase().includes(q) ||
      product.shortDescription.toLowerCase().includes(q) ||
      product.collection.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="bg-[#F7F5F0] pt-28 pb-24 min-h-screen">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A66B] mb-3">
            AURELLE Fine Jewellery
          </p>
          <h1 className="font-serif-editorial text-4xl sm:text-5xl text-[#292929]">
            Our Collections
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#292929]/75 leading-relaxed">
            Explore our signature creations across aquamarine, diamond, rings, necklaces, and fine earrings.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-5 sm:p-6 mb-10 space-y-5">
          <div className="flex items-center gap-3 border-b border-[#E9E1D5] pb-3">
            <Search className="w-4 h-4 text-[#C6A66B]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter creations by name or gemstone..."
              className="w-full bg-transparent text-sm text-[#292929] placeholder:text-[#292929]/45 focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {COLLECTION_FILTERS.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors border ${
                    active
                      ? 'bg-[#292929] text-[#FFFFFF] border-[#292929]'
                      : 'bg-[#F7F5F0] text-[#292929]/80 border-[#E9E1D5] hover:border-[#C6A66B]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16 bg-[#FFFFFF] border border-[#E9E1D5]">
            <p className="font-serif-editorial text-2xl text-[#292929] mb-2">
              No creations match your current filter
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                handleCategoryChange('All');
              }}
              className="mt-4 border border-[#292929] px-6 py-2.5 text-[11px] uppercase tracking-[0.2em]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
