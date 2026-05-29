import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { categories } from '../../data/products.js';

export default function CategoriesSection() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  return (
    <section className="py-20 bg-[#f8fafc] dark:bg-[#090f1d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-300 text-sm font-bold rounded-full mb-4 uppercase tracking-wider">
            ✦ {t('categories.title')}
          </span>
          <h2 className="section-title">{t('categories.title')}</h2>
          <p className="section-subtitle">{t('categories.subtitle')}</p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                to={`/products?category=${cat.id}`}
                className="group flex flex-col items-center gap-4 p-5 bg-white dark:bg-[#0d1527] rounded-2xl border border-gray-100 dark:border-white/5 hover:border-brand-500/20 dark:hover:border-brand-500/20 hover:shadow-xl hover:shadow-brand-500/[0.03] transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-20 h-20 rounded-2xl overflow-hidden bg-[#f8fafc] dark:bg-[#090f1d] border border-gray-100 dark:border-white/5 flex items-center justify-center shadow-inner group-hover:scale-105 group-hover:border-brand-500/30 transition-all duration-300 shrink-0">
                  <img
                    src={cat.image}
                    alt={isAr ? cat.nameAr : cat.nameEn}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&q=80';
                    }}
                  />
                </div>
                <div className="text-center">
                  <p className="font-bold text-gray-900 dark:text-white text-sm leading-tight group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                    {isAr ? cat.nameAr : cat.nameEn}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">{cat.count} {t('categories.explore')}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
