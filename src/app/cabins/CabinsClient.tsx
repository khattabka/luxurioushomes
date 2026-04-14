'use client';

import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { cabins } from '@/data/cabins';
import CabinGrid from '@/components/cabins/CabinGrid';
import SectionHeading from '@/components/ui/SectionHeading';

const provinces = ['All', 'Limpopo', 'Mpumalanga', 'KwaZulu-Natal', 'Western Cape', 'Northern Cape', 'Free State', 'North West'];
const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
];

export default function CabinsClient() {
  const [search, setSearch] = useState('');
  const [province, setProvince] = useState('All');
  const [sort, setSort] = useState('featured');
  const [maxGuests, setMaxGuests] = useState(0);

  const filtered = useMemo(() => {
    let result = [...cabins];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((c) =>
        c.name.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q) ||
        c.tags.some((t) => t.toLowerCase().includes(q)) ||
        c.shortDescription.toLowerCase().includes(q)
      );
    }

    if (province !== 'All') {
      result = result.filter((c) => c.province === province);
    }

    if (maxGuests > 0) {
      result = result.filter((c) => c.maxGuests >= maxGuests);
    }

    switch (sort) {
      case 'price-asc':
        result.sort((a, b) => a.pricePerNight - b.pricePerNight);
        break;
      case 'price-desc':
        result.sort((a, b) => b.pricePerNight - a.pricePerNight);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return result;
  }, [search, province, sort, maxGuests]);

  const hasFilters = search || province !== 'All' || maxGuests > 0;

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <SectionHeading
          eyebrow="20 Properties Nationwide"
          title="All Luxury Cabins"
          subtitle="Every escape handpicked for exceptional quality, stunning settings, and true South African character."
          className="mb-12"
        />

        {/* Filters */}
        <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl p-6 mb-10">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" />
              <input
                type="text"
                placeholder="Search cabins, locations, or tags..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-700 text-stone-900 dark:text-white rounded-sm pl-10 pr-4 py-3 text-sm placeholder:text-stone-600 focus:outline-none focus:border-amber-500 transition-colors"
              />
              {search && (
                <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-900 dark:text-white">
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Province Filter */}
            <select
              value={province}
              onChange={(e) => setProvince(e.target.value)}
              className="bg-stone-50 dark:bg-stone-950 border border-stone-700 text-stone-900 dark:text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-amber-500 transition-colors min-w-[180px]"
              style={{ colorScheme: 'dark' }}
            >
              {provinces.map((p) => (
                <option key={p} value={p}>{p === 'All' ? 'All Provinces' : p}</option>
              ))}
            </select>

            {/* Guests Filter */}
            <select
              value={maxGuests}
              onChange={(e) => setMaxGuests(Number(e.target.value))}
              className="bg-stone-50 dark:bg-stone-950 border border-stone-700 text-stone-900 dark:text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-amber-500 transition-colors min-w-[160px]"
              style={{ colorScheme: 'dark' }}
            >
              <option value={0}>Any Group Size</option>
              {[2, 4, 6, 8, 10].map((n) => (
                <option key={n} value={n}>{n}+ Guests</option>
              ))}
            </select>

            {/* Sort */}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-stone-50 dark:bg-stone-950 border border-stone-700 text-stone-900 dark:text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-amber-500 transition-colors min-w-[180px]"
              style={{ colorScheme: 'dark' }}
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          {/* Active filters */}
          {hasFilters && (
            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-stone-200 dark:border-stone-800">
              <SlidersHorizontal size={14} className="text-amber-400" />
              <span className="text-amber-400 text-xs">
                Showing {filtered.length} of {cabins.length} cabins
              </span>
              <button
                onClick={() => { setSearch(''); setProvince('All'); setMaxGuests(0); }}
                className="ml-auto text-stone-500 hover:text-stone-900 dark:text-white text-xs tracking-wide flex items-center gap-1 transition-colors"
              >
                <X size={12} /> Clear filters
              </button>
            </div>
          )}
        </div>

        {/* Grid */}
        <CabinGrid cabins={filtered} />
      </div>
    </div>
  );
}
