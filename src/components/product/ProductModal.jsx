import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, Heart, Star, Check, ChevronRight, Zap } from 'lucide-react';
import { useStore } from '../../store/index.js';

export default function ProductModal({ product, onClose }) {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedStorage, setSelectedStorage] = useState(0);
  const [selectedImg, setSelectedImg] = useState(0);
  const [added, setAdded] = useState(false);
  const inWishlist = isInWishlist(product.id);

  if (!product) return null;

  const handleAdd = () => {
    addToCart(product, selectedColor, selectedStorage);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={(e) => e.target === e.currentTarget && onClose()}
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto"
        >
          {/* Close */}
          <div className="sticky top-0 z-10 flex justify-end p-4 bg-white dark:bg-gray-900">
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              <X className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            </button>
          </div>

          <div className="px-6 pb-6 grid md:grid-cols-2 gap-8">
            {/* Images */}
            <div className="space-y-3">
              <div className="aspect-square rounded-2xl overflow-hidden bg-gray-50 dark:bg-gray-800">
                <motion.img
                  key={selectedImg}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  src={product.images?.[selectedImg] || product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80';
                  }}
                />
              </div>
              {product.images?.length > 1 && (
                <div className="flex gap-2">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImg(i)}
                      className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                        i === selectedImg ? 'border-brand-500' : 'border-transparent'
                      }`}
                    >
                      <img
                        src={img}
                        alt=""
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&q=80';
                        }}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <div className="space-y-4">
              <div>
                <p className="text-sm font-bold text-brand-600 uppercase tracking-wider mb-1">{product.brand}</p>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white leading-tight">
                  {isAr ? product.nameAr : product.name}
                </h2>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center gap-0.5">
                    {[1,2,3,4,5].map(s => (
                      <Star key={s} className={`w-4 h-4 ${s <= Math.round(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`} />
                    ))}
                  </div>
                  <span className="text-sm text-gray-500">{product.rating} ({product.reviews} {t('products.reviews')})</span>
                </div>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3">
                <span className="text-3xl font-bold text-gray-900 dark:text-white">
                  {product.price.toLocaleString()} {t('common.egp')}
                </span>
                {product.originalPrice > product.price && (
                  <div className="flex flex-col">
                    <span className="text-sm text-gray-400 line-through">{product.originalPrice.toLocaleString()}</span>
                    <span className="text-xs font-bold text-red-500">-{product.discount}% {t('products.off')}</span>
                  </div>
                )}
              </div>

              {/* Colors */}
              {product.colors?.length > 0 && (
                <div>
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    {t('common.colors')}: <span className="text-brand-600">{product.colorNames?.[selectedColor]}</span>
                  </p>
                  <div className="flex gap-2">
                    {product.colors.map((color, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedColor(i)}
                        className={`w-8 h-8 rounded-full border-2 transition-all ${
                          i === selectedColor ? 'border-brand-500 scale-110 shadow-md' : 'border-gray-200 dark:border-gray-600'
                        }`}
                        style={{ backgroundColor: color }}
                        title={product.colorNames?.[i]}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Storage */}
              {product.storage?.length > 0 && (
                <div>
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">{t('common.storage')}</p>
                  <div className="flex flex-wrap gap-2">
                    {product.storage.map((s, i) => (
                      <button
                        key={s}
                        onClick={() => setSelectedStorage(i)}
                        className={`px-4 py-1.5 rounded-xl border-2 text-sm font-medium transition-all ${
                          i === selectedStorage
                            ? 'border-brand-600 bg-brand-600 text-white'
                            : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-brand-400'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Specs */}
              {product.specs && (
                <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-4 grid grid-cols-2 gap-2">
                  {Object.entries(product.specs).map(([k, v]) => (
                    <div key={k}>
                      <p className="text-xs text-gray-500 capitalize">{k}</p>
                      <p className="text-xs font-semibold text-gray-900 dark:text-white mt-0.5 truncate">{v}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={handleAdd}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all ${
                    added ? 'bg-emerald-500 text-white' : 'bg-brand-600 hover:bg-brand-700 text-white shadow-lg shadow-brand-500/25'
                  }`}
                >
                  {added ? <><Check className="w-4 h-4" />{t('products.added')}</> : <><ShoppingCart className="w-4 h-4" />{t('products.add_cart')}</>}
                </motion.button>
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`p-3 rounded-xl border-2 transition-all ${
                    inWishlist ? 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-500' : 'border-gray-200 dark:border-gray-700 text-gray-500'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
                </button>
              </div>

              <Link
                to={`/products/${product.id}`}
                onClick={onClose}
                className="flex items-center gap-1 text-sm text-brand-600 hover:text-brand-700 font-medium"
              >
                {t('common.view_details')} <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
