import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Eye, Star, Check } from 'lucide-react';
import { useStore } from '../../store/index.js';

export default function ProductCard({ product, onQuickView }) {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const [added, setAdded] = useState(false);
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    toggleWishlist(product);
  };

  const discountPct = product.discount || Math.round((1 - product.price / product.originalPrice) * 100);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="card group relative flex flex-col hover:border-brand-500/30 hover:shadow-xl hover:shadow-brand-500/[0.04] transition-all duration-300"
    >
      {/* Badges */}
      <div className="absolute top-3 start-3 z-10 flex flex-col gap-1.5">
        {product.isNew && (
          <span className="badge-blue">{t('products.in_stock')}</span>
        )}
        {discountPct > 0 && (
          <span className="badge-red">-{discountPct}% {t('products.off')}</span>
        )}
      </div>

      {/* Wishlist */}
      <button
        onClick={handleWishlist}
        className={`absolute top-3 end-3 z-10 w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 shadow-md ${
          inWishlist
            ? 'bg-red-500 text-white'
            : 'bg-white dark:bg-gray-800 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100'
        }`}
      >
        <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
      </button>

      {/* Image */}
      <Link to={`/products/${product.id}`} className="block relative overflow-hidden bg-gray-50 dark:bg-gray-800 aspect-square">
        <img
          src={product.image}
          alt={isAr ? product.nameAr : product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80';
          }}
        />
        {/* Quick view overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100">
          <button
            onClick={(e) => { e.preventDefault(); onQuickView?.(product); }}
            className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-900 rounded-xl text-xs font-semibold text-gray-900 dark:text-white shadow-lg hover:bg-brand-600 hover:text-white transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            {t('products.quick_view')}
          </button>
        </div>
      </Link>

      {/* Info */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        <p className="text-xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wide">{product.brand}</p>
        <Link to={`/products/${product.id}`}>
          <h3 className="font-semibold text-gray-900 dark:text-white text-sm leading-snug hover:text-brand-600 transition-colors line-clamp-2">
            {isAr ? product.nameAr : product.name}
          </h3>
        </Link>

        {/* Stars */}
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map(s => (
              <Star
                key={s}
                className={`w-3.5 h-3.5 ${s <= Math.round(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-200 dark:text-gray-700'}`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500">({product.reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mt-auto pt-2">
          <span className="font-bold text-gray-900 dark:text-white text-base">
            {product.price.toLocaleString()} {t('common.egp')}
          </span>
          {product.originalPrice > product.price && (
            <span className="text-xs text-gray-400 line-through">
              {product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        {/* Add to cart */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleAddToCart}
          className={`mt-2 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
            added
              ? 'bg-emerald-500 text-white'
              : 'bg-gradient-to-r from-brand-600 to-blue-600 hover:from-brand-700 hover:to-blue-700 text-white shadow-md shadow-brand-500/20 hover:shadow-lg hover:shadow-brand-500/30'
          }`}
        >
          {added ? (
            <>
              <Check className="w-4 h-4" />
              {t('products.added')}
            </>
          ) : (
            <>
              <ShoppingCart className="w-4 h-4" />
              {t('products.add_cart')}
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
}
