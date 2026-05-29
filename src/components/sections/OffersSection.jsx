import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Zap, ShoppingCart, Star } from 'lucide-react';
import { flashDeals } from '../../data/products.js';
import { useStore } from '../../store/index.js';

function Countdown({ endTime }) {
  const { t } = useTranslation();
  const [time, setTime] = useState({ h: 0, m: 0, s: 0 });

  useEffect(() => {
    const update = () => {
      const diff = Math.max(0, endTime - Date.now());
      setTime({
        h: Math.floor(diff / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [endTime]);

  const pad = n => String(n).padStart(2, '0');

  return (
    <div className="flex items-center gap-2">
      {[
        { val: pad(time.h), label: t('offers.hours') },
        { val: pad(time.m), label: t('offers.minutes') },
        { val: pad(time.s), label: t('offers.seconds') },
      ].map(({ val, label }, i) => (
        <React.Fragment key={label}>
          {i > 0 && <span className="font-bold text-red-400 text-lg mb-3">:</span>}
          <div className="text-center">
            <div className="w-12 h-12 bg-gray-900/80 rounded-xl flex items-center justify-center">
              <span className="font-display font-black text-xl text-white">{val}</span>
            </div>
            <p className="text-xs text-gray-400 mt-1">{label}</p>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}

export default function OffersSection() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  const { addToCart } = useStore();

  return (
    <section className="py-20 bg-white dark:bg-[#070d19]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300 text-sm font-bold rounded-full mb-4">
            <Zap className="w-3.5 h-3.5 fill-current" /> {t('offers.flash_sale')}
          </span>
          <h2 className="section-title">{t('offers.title')}</h2>
          <p className="section-subtitle">{t('offers.subtitle')}</p>
        </motion.div>

        {/* Flash deals */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {flashDeals.map((deal, i) => (
            <motion.div
              key={deal.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900 to-blue-950 p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-center border border-white/5 hover:border-brand-500/25 transition-all duration-300"
            >
              {/* Pulsing red live indicator */}
              <span className="absolute top-4 start-4 z-10 flex items-center gap-1.5 px-2.5 py-1 bg-red-500/90 backdrop-blur-sm text-white text-xs font-black uppercase rounded-lg tracking-wider shadow-lg shadow-red-500/30 select-none">
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
                Live Deal
              </span>

              {/* BG blob */}
              <div className="absolute -end-10 -top-10 w-48 h-48 bg-brand-500/20 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute -start-6 -bottom-6 w-32 h-32 bg-blue-500/10 rounded-full blur-xl pointer-events-none" />

              {/* Product image */}
              <div className="relative w-40 h-40 shrink-0">
                <div className="absolute inset-0 bg-brand-500/20 rounded-full blur-xl" />
                <img
                  src={deal.product.image}
                  alt={deal.product.name}
                  className="relative w-full h-full object-contain drop-shadow-2xl"
                />
                <div className="absolute top-0 end-0 bg-red-500 text-white text-xs font-black px-2 py-1 rounded-xl">
                  -{deal.product.discount}%
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 text-center sm:text-start">
                <p className="text-brand-400 font-bold text-xs uppercase tracking-wider mb-1">{deal.product.brand}</p>
                <h3 className="text-white font-display font-bold text-xl leading-snug">
                  {isAr ? deal.product.nameAr : deal.product.name}
                </h3>

                {/* Stars */}
                <div className="flex items-center gap-1 mt-1.5 justify-center sm:justify-start">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} className={`w-3 h-3 ${s <= 5 ? 'fill-amber-400 text-amber-400' : 'text-gray-600'}`} />
                  ))}
                  <span className="text-gray-400 text-xs">({deal.product.reviews})</span>
                </div>

                {/* Price */}
                <div className="flex items-center gap-3 mt-3 justify-center sm:justify-start">
                  <span className="text-2xl font-black text-white">{deal.dealPrice.toLocaleString()} {t('common.egp')}</span>
                  <span className="text-sm text-gray-400 line-through">{deal.product.price.toLocaleString()}</span>
                </div>

                {/* Countdown */}
                <div className="mt-4">
                  <p className="text-xs text-gray-400 mb-2">{t('offers.ends_in')}</p>
                  <Countdown endTime={deal.endTime} />
                </div>

                {/* Stock */}
                <div className="mt-3">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-gray-400">{t('offers.limited')}</span>
                    <span className="text-amber-400 font-semibold">{deal.stock} left</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(deal.stock / 10) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.3 }}
                      className="h-full bg-gradient-to-r from-red-500 to-amber-500 rounded-full"
                    />
                  </div>
                </div>

                <button
                  onClick={() => addToCart(deal.product)}
                  className="mt-4 flex items-center gap-2 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl transition-colors shadow-lg shadow-brand-500/25 mx-auto sm:mx-0"
                >
                  <ShoppingCart className="w-4 h-4" />
                  {t('offers.shop_offer')}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Promo banners row */}
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { bg: 'from-gray-900 to-slate-950 border border-white/5 hover:border-brand-500/20', title: 'Up to 20% Off', sub: 'All Samsung Galaxy', emoji: '📱', link: '/products?brand=Samsung' },
            { bg: 'from-gray-900 to-slate-950 border border-white/5 hover:border-brand-500/20', title: 'Free Delivery', sub: 'Orders over 5,000 EGP', emoji: '🚚', link: '/products' },
            { bg: 'from-gray-900 to-slate-950 border border-white/5 hover:border-brand-500/20', title: 'Accessories Sale', sub: 'Buy 2 Get 1 Free', emoji: '🎧', link: '/products?category=accessories' },
          ].map((b, i) => (
            <Link
              key={i}
              to={b.link}
              className="contents"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${b.bg} p-6 text-white cursor-pointer group shadow-xl hover:shadow-2xl transition-all duration-300`}
              >
                <div className="absolute -end-4 -bottom-4 text-7xl opacity-10 group-hover:opacity-20 group-hover:scale-110 transition-all duration-300 select-none">
                  {b.emoji}
                </div>
                <p className="font-display font-black text-2xl group-hover:text-brand-400 transition-colors">{b.title}</p>
                <p className="text-sm opacity-80 mt-1">{b.sub}</p>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-400 group-hover:text-brand-300">
                  {t('offers.shop_offer')} →
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
