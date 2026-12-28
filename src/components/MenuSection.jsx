import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/businessConfig.js';

export default function MenuSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.dietary.some((tag) => tag.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="menu" aria-labelledby="menu-heading" className="py-20 sm:py-28 bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs uppercase tracking-[0.24em] text-olive-600 font-medium mb-2.5">
            All-Day Menu
          </p>
          <h2
            id="menu-heading"
            className="font-serif text-4xl sm:text-5xl font-semibold text-espresso-950 leading-tight"
          >
            Seasonal Drinks &amp; Bakery
          </h2>
          <p className="mt-3 text-espresso-600 text-base leading-relaxed">
            Explore our coffee bar, loose-leaf teas, morning bakes, and kitchen plates. All prices
            are in Indian rupees (₹).
          </p>
        </div>

        {/* Search & category filters */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-8 border-b border-cream-200 mb-10">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex flex-wrap gap-2"
          >
            {MENU_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors border ${
                    active
                      ? 'bg-espresso-900 text-cream-50 border-espresso-900'
                      : 'bg-transparent text-espresso-700 border-cream-300 hover:border-espresso-700 hover:text-espresso-950'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 flex-shrink-0">
            <Search
              className="w-4 h-4 text-espresso-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <label htmlFor="menu-search" className="sr-only">
              Search menu items
            </label>
            <input
              id="menu-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes, drinks, vegan..."
              className="w-full pl-10 pr-9 py-2.5 rounded-full bg-white border border-cream-300 text-sm text-espresso-900 placeholder:text-espresso-500/70 focus:border-olive-600 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear menu search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-espresso-500 hover:text-espresso-900"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Menu grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-cream-100/60 rounded-2xl border border-cream-200">
            <p className="font-serif text-2xl text-espresso-900">No items match your search</p>
            <p className="mt-2 text-sm text-espresso-600">
              Try another keyword or reset the category filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-5 px-5 py-2.5 rounded-full bg-espresso-900 text-cream-50 text-sm font-medium hover:bg-olive-700 transition-colors"
            >
              Show all items
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-x-10 gap-y-8">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="flex gap-4 sm:gap-5 pb-8 border-b border-cream-200/90 group"
              >
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-cream-200 flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-2xl font-semibold text-espresso-950 leading-snug">
                      {item.name}
                    </h3>
                    <span className="text-sm sm:text-base font-semibold text-espresso-900 whitespace-nowrap pt-1">
                      ₹{item.price}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-espresso-600 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="mt-auto pt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-olive-700 font-medium">
                    <span>{item.category}</span>
                    {item.dietary.map((diet) => (
                      <span key={diet} className="inline-flex items-center gap-1.5 text-espresso-500">
                        <span className="w-1 h-1 rounded-full bg-olive-500" aria-hidden="true" />
                        {diet}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
