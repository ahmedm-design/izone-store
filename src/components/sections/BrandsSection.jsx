import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { brands } from '../../data/products.js';

const brandLogos = {
  Apple: 'https://cdn.brandfetch.io/apple.com',
  Samsung: 'https://cdn.brandfetch.io/samsung.com',
  Xiaomi: 'https://cdn.brandfetch.io/xiaomi.com',
  Oppo: 'https://cdn.brandfetch.io/oppo.com',
  Realme: 'https://cdn.brandfetch.io/realme.com',
  Huawei: 'https://cdn.brandfetch.io/huawei.com',
  Anker: 'https://cdn.brandfetch.io/anker.com',
  Baseus: 'https://cdn.brandfetch.io/baseus.com',
  Sony: 'https://cdn.brandfetch.io/sony.com',
  Razer: 'https://cdn.brandfetch.io/razer.com',
};

export default function BrandsSection() {
  const { t } = useTranslation();

  return (
    <section className="py-20 bg-[#f8fafc] dark:bg-[#090f1d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-brand-50 dark:bg-brand-950/40 text-brand-700 dark:text-brand-300 text-sm font-bold rounded-full mb-4 uppercase tracking-wider">
            ✦ {t('brands.title')}
          </span>
          <h2 className="section-title">{t('brands.title')}</h2>
          <p className="section-subtitle">{t('brands.subtitle')}</p>
        </motion.div>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-4">
          {brands.map((brand, i) => (
            <Link
              key={brand.id}
              to={`/products?brand=${brand.name}`}
              className="contents group"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ y: -4, scale: 1.05 }}
                className="flex flex-col items-center justify-center gap-2 p-4 bg-white dark:bg-[#0d1527] rounded-2xl border border-gray-100 dark:border-white/5 hover:border-brand-500/30 dark:hover:border-brand-500/30 hover:shadow-md transition-all duration-300 cursor-pointer"
              >
                {brandLogos[brand.name] ? (
                  <img
                    src={brandLogos[brand.name]}
                    alt={brand.name}
                    className="h-8 w-auto object-contain grayscale opacity-50 dark:opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300 dark:brightness-200"
                  />
                ) : (
                  <span className="text-2xl">{brand.logo}</span>
                )}
                <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 group-hover:text-gray-700 dark:group-hover:text-gray-300 transition-colors">{brand.name}</p>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
