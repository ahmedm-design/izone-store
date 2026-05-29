import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, Grid, List } from 'lucide-react';
import { allProducts } from '../../data/products.js';
import ProductCard from '../product/ProductCard.jsx';
import ProductModal from '../product/ProductModal.jsx';
import SkeletonCard from '../ui/SkeletonCard.jsx';

const filters = ['filter_all', 'filter_apple', 'filter_samsung', 'filter_xiaomi', 'filter_oppo'];

export default function ProductsSection() {
  const { t } = useTranslation();
  const [active, setActive] = useState('filter_all');
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [loading] = useState(false);

  const brandMap = {
    filter_apple: 'Apple',
    filter_samsung: 'Samsung',
    filter_xiaomi: 'Xiaomi',
    filter_oppo: 'Oppo',
  };

  const filtered = active === 'filter_all'
    ? allProducts.filter(p => p.isFeatured || p.isNew).slice(0, 8)
    : allProducts.filter(p => p.brand === brandMap[active]).slice(0, 8);

  return (
    <section className="py-20 bg-[#f8fafc] dark:bg-[#070d19]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-brand-50 dark:bg-brand-950 text-brand-700 dark:text-brand-300 text-sm font-bold rounded-full mb-4 uppercase tracking-wider">
            ✦ {t('products.title')}
          </span>
          <h2 className="section-title">{t('products.title')}</h2>
          <p className="section-subtitle">{t('products.subtitle')}</p>
        </motion.div>

        {/* Filters */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-5 py-2 rounded-xl font-semibold text-sm transition-all duration-200 ${
                active === f
                  ? 'bg-gradient-to-r from-brand-600 to-accent-500 text-white shadow-lg shadow-brand-500/20'
                  : 'bg-white dark:bg-[#0d1527] border border-gray-200 dark:border-white/5 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#111a2f]'
              }`}
            >
              {t(`products.${f}`)}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
            : filtered.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <ProductCard
                    product={product}
                    onQuickView={setQuickViewProduct}
                  />
                </motion.div>
              ))
          }
        </div>

        {/* View all */}
        <div className="text-center mt-10">
          <Link to="/products" className="btn-outline">
            {t('products.view_all')} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Quick view modal */}
      {quickViewProduct && (
        <ProductModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </section>
  );
}
