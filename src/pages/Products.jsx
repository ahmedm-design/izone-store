import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { SlidersHorizontal, Search, X, ChevronDown } from 'lucide-react';
import { allProducts, categories } from '../data/products.js';
import ProductCard from '../components/product/ProductCard.jsx';
import ProductModal from '../components/product/ProductModal.jsx';
import SkeletonCard from '../components/ui/SkeletonCard.jsx';
import { useStore } from '../store/index.js';

const BRANDS = ['All', 'Apple', 'Samsung', 'Xiaomi', 'Oppo', 'Realme', 'Huawei', 'Anker', 'Sony', 'Razer'];
const SORT_OPTIONS = [
  { value: 'featured', labelEn: 'Featured', labelAr: 'مميز' },
  { value: 'price_asc', labelEn: 'Price: Low to High', labelAr: 'السعر: من الأقل للأعلى' },
  { value: 'price_desc', labelEn: 'Price: High to Low', labelAr: 'السعر: من الأعلى للأقل' },
  { value: 'rating', labelEn: 'Top Rated', labelAr: 'الأعلى تقييماً' },
  { value: 'newest', labelEn: 'Newest', labelAr: 'الأحدث' },
];

export default function Products() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  const [searchParams] = useSearchParams();
  const { wishlist } = useStore();

  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [selectedBrand, setSelectedBrand] = useState(searchParams.get('brand') || 'All');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [showFilters, setShowFilters] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    setSearch(searchParams.get('q') || '');
    setSelectedCategory(searchParams.get('category') || 'all');
    setSelectedBrand(searchParams.get('brand') || 'All');
  }, [searchParams]);

  const filtered = useMemo(() => {
    let list = [...allProducts];

    // Support "view" parameter
    const view = searchParams.get('view');
    if (view === 'offers') {
      list = list.filter(p => p.discount > 0);
    } else if (view === 'wishlist') {
      list = list.filter(p => wishlist.some(w => w.id === p.id));
    }

    if (search) list = list.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.nameAr.includes(search) ||
      p.brand.toLowerCase().includes(search.toLowerCase())
    );
    if (selectedBrand !== 'All') list = list.filter(p => p.brand === selectedBrand);
    if (selectedCategory !== 'all') list = list.filter(p => p.category === selectedCategory);
    list = list.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (sortBy === 'price_asc') list.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price_desc') list.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'newest') list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    return list;
  }, [search, selectedBrand, selectedCategory, sortBy, priceRange, searchParams, wishlist]);

  return (
    <main className="pt-20 min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Page header */}
      <div className="relative bg-gradient-to-r from-gray-900 via-indigo-950 to-slate-950 border-b border-white/10 py-12 md:py-16 overflow-hidden">
        {/* ambient glow background blobs */}
        <div className="absolute top-1/2 -start-24 w-80 h-80 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-0 -end-24 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display font-black text-white text-4xl sm:text-5xl tracking-tight leading-none">
            {t('nav.products')}
          </h1>
          <p className="text-gray-400 mt-3 text-sm md:text-base font-medium">
            {filtered.length} {filtered.length === 1 ? 'premium product' : 'premium products'} found
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search + Sort bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={t('nav.search')}
              className="input ps-10"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute end-3 top-1/2 -translate-y-1/2">
                <X className="w-4 h-4 text-gray-400" />
              </button>
            )}
          </div>

          <div className="flex gap-3">
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="input py-3 px-4 min-w-[180px]"
            >
              {SORT_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>
                  {isAr ? o.labelAr : o.labelEn}
                </option>
              ))}
            </select>
            <button
              onClick={() => setShowFilters(v => !v)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl border font-medium text-sm transition-colors ${
                showFilters
                  ? 'bg-brand-600 border-brand-600 text-white'
                  : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>
          </div>
        </div>

        {/* Filters panel */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-5 mb-6"
          >
            <div className="grid sm:grid-cols-3 gap-6">
              {/* Brand */}
              <div>
                <p className="font-semibold text-sm text-gray-700 dark:text-gray-300 mb-3">Brand</p>
                <div className="flex flex-wrap gap-2">
                  {BRANDS.map(b => (
                    <button
                      key={b}
                      onClick={() => setSelectedBrand(b)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                        selectedBrand === b
                          ? 'bg-brand-600 border-brand-600 text-white'
                          : 'border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:border-brand-400'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              {/* Category */}
              <div>
                <p className="font-semibold text-sm text-gray-700 dark:text-gray-300 mb-3">{t('nav.categories')}</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                      selectedCategory === 'all'
                        ? 'bg-brand-600 border-brand-600 text-white'
                        : 'border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300'
                    }`}
                  >
                    All
                  </button>
                  {categories.map(c => (
                    <button
                      key={c.id}
                      onClick={() => setSelectedCategory(c.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                        selectedCategory === c.id
                          ? 'bg-brand-600 border-brand-600 text-white'
                          : 'border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300'
                      }`}
                    >
                      {isAr ? c.nameAr : c.nameEn}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price range */}
              <div>
                <p className="font-semibold text-sm text-gray-700 dark:text-gray-300 mb-3">
                  Price Range: <span className="text-brand-600">{priceRange[1].toLocaleString()} EGP</span>
                </p>
                <input
                  type="range"
                  min={0}
                  max={100000}
                  step={1000}
                  value={priceRange[1]}
                  onChange={e => setPriceRange([0, +e.target.value])}
                  className="w-full accent-brand-600"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>0 EGP</span>
                  <span>100,000 EGP</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Brand tabs */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2 mb-6">
          {BRANDS.map(b => (
            <button
              key={b}
              onClick={() => setSelectedBrand(b)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                selectedBrand === b
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-500/25'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-brand-300'
              }`}
            >
              {b}
            </button>
          ))}
        </div>

        {/* Results grid */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="font-bold text-xl text-gray-900 dark:text-white">No products found</h3>
            <p className="text-gray-500 mt-2">Try adjusting your search or filters</p>
            <button
              onClick={() => { setSearch(''); setSelectedBrand('All'); setSelectedCategory('all'); }}
              className="mt-4 btn-primary"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {filtered.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.04, 0.3) }}
              >
                <ProductCard product={product} onQuickView={setQuickViewProduct} />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {quickViewProduct && (
        <ProductModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </main>
  );
}
