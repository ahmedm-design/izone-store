import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../../data/products.js';

export default function TestimonialsSection() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  return (
    <section className="py-20 bg-[#f8fafc] dark:bg-[#070d19]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-sm font-bold rounded-full mb-4 uppercase tracking-wider">
            ✦ {t('testimonials.title')}
          </span>
          <h2 className="section-title">{t('testimonials.title')}</h2>
          <p className="section-subtitle">{t('testimonials.subtitle')}</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card p-6 hover:shadow-lg hover:shadow-gray-100 dark:hover:shadow-gray-900 transition-shadow duration-300 flex flex-col gap-4"
            >
              {/* Quote icon */}
              <div className="w-8 h-8 rounded-lg bg-brand-50 dark:bg-brand-950/40 flex items-center justify-center">
                <Quote className="w-4 h-4 text-brand-600" />
              </div>

              {/* Stars */}
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map(s => (
                  <Star
                    key={s}
                    className={`w-4 h-4 ${s <= review.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`}
                  />
                ))}
              </div>

              {/* Comment */}
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed flex-1">
                "{isAr ? review.commentAr : review.comment}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-3 border-t border-gray-100 dark:border-white/5">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-500 to-blue-600 flex items-center justify-center shrink-0">
                  <span className="text-white text-xs font-bold">{review.avatar}</span>
                </div>
                <div>
                  <p className="font-semibold text-sm text-gray-900 dark:text-white">
                    {isAr ? review.nameAr : review.name}
                  </p>
                  <p className="text-xs text-gray-500">{isAr ? review.locationAr : review.location}</p>
                </div>
                <div className="ms-auto">
                  <span className="text-xs text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full font-semibold">
                    ✓ {t('testimonials.verified')}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 py-10 border-t border-b border-gray-100 dark:border-white/5"
        >
          {[
            { value: '4.9/5', label: 'Average Rating', icon: '⭐' },
            { value: '50,000+', label: 'Happy Customers', icon: '😊' },
            { value: '99%', label: 'Satisfaction Rate', icon: '✅' },
            { value: '24/7', label: 'Customer Support', icon: '🎧' },
          ].map(({ value, label, icon }) => (
            <div key={label} className="text-center">
              <div className="text-3xl mb-2">{icon}</div>
              <p className="font-display font-black text-2xl text-gray-900 dark:text-white">{value}</p>
              <p className="text-sm text-gray-500 mt-1">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
