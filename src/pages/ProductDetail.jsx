import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  ArrowLeft, ShoppingCart, Heart, Star, Check, Share2,
  Shield, Truck, RotateCcw, Zap, ChevronRight
} from 'lucide-react';
import { allProducts } from '../data/products.js';
import { useStore } from '../store/index.js';
import ProductCard from '../components/product/ProductCard.jsx';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  const { addToCart, toggleWishlist, isInWishlist } = useStore();

  const product = allProducts.find(p => p.id === parseInt(id));
  const related = allProducts.filter(p => p.brand === product?.brand && p.id !== product?.id).slice(0, 4);

  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedStorage, setSelectedStorage] = useState(0);
  const [selectedImg, setSelectedImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <p className="text-6xl mb-4">📱</p>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Product not found</h2>
          <Link to="/products" className="btn-primary mt-4 inline-flex">Back to Products</Link>
        </div>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);

  const handleAdd = () => {
    addToCart(product, selectedColor, selectedStorage, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedColor, selectedStorage, qty);
    navigate('/checkout');
  };

  const features = [
    { Icon: Shield, title: 'Official Warranty', sub: '1 Year manufacturer warranty' },
    { Icon: Truck, title: 'Free Delivery', sub: 'Orders above 5,000 EGP' },
    { Icon: RotateCcw, title: 'Easy Returns', sub: '14 days return policy' },
    { Icon: Zap, title: 'Fast Shipping', sub: 'Same-day in Tanta' },
  ];

  return (
    <main className="pt-20 min-h-screen bg-white dark:bg-gray-950">
      {/* Breadcrumb */}
      <div className="bg-gray-50 dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="hover:text-brand-600 transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/products" className="hover:text-brand-600 transition-colors">{t('nav.products')}</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-900 dark:text-white truncate max-w-[200px]">
            {isAr ? product.nameAr : product.name}
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Images */}
          <div className="space-y-4">
            <motion.div
              className="aspect-square rounded-3xl overflow-hidden bg-gray-50 dark:bg-gray-800"
              layoutId={`product-image-${product.id}`}
            >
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
            </motion.div>
            {product.images?.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImg(i)}
                    className={`w-20 h-20 rounded-2xl overflow-hidden border transition-all ${
                      i === selectedImg ? 'border-brand-600 dark:border-brand-500 shadow-lg shadow-brand-500/20 scale-105' : 'border-gray-200 dark:border-gray-800 hover:border-brand-400'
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
          <div className="space-y-5">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-sm font-bold text-brand-600 uppercase tracking-wider">{product.brand}</span>
                {product.isNew && <span className="badge-blue">New</span>}
                {product.inStock ? (
                  <span className="badge-green">✓ {t('products.in_stock')}</span>
                ) : (
                  <span className="badge-red">{t('products.out_stock')}</span>
                )}
              </div>
              <h1 className="font-display font-black text-3xl text-gray-900 dark:text-white leading-tight">
                {isAr ? product.nameAr : product.name}
              </h1>
              <div className="flex items-center gap-3 mt-3">
                <div className="flex items-center gap-0.5">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} className={`w-4 h-4 ${s <= Math.round(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`} />
                  ))}
                </div>
                <span className="text-sm text-gray-500">{product.rating} ({product.reviews} {t('products.reviews')})</span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-end gap-4 py-4 border-t border-b border-gray-100 dark:border-gray-800">
              <span className="font-display font-black text-4xl text-gray-900 dark:text-white">
                {product.price.toLocaleString()}
              </span>
              <span className="text-xl text-gray-500 mb-0.5">{t('common.egp')}</span>
              {product.originalPrice > product.price && (
                <div className="flex flex-col">
                  <span className="text-gray-400 line-through text-sm">{product.originalPrice.toLocaleString()} EGP</span>
                  <span className="text-red-500 text-xs font-bold">Save {(product.originalPrice - product.price).toLocaleString()} EGP</span>
                </div>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              {isAr ? product.descriptionAr : product.description}
            </p>

            {/* Colors */}
            {product.colors?.length > 0 && (
              <div>
                <p className="font-semibold text-sm text-gray-700 dark:text-gray-300 mb-3">
                  {t('common.colors')}: <span className="text-brand-600 font-bold">{product.colorNames?.[selectedColor]}</span>
                </p>
                <div className="flex gap-3">
                  {product.colors.map((color, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedColor(i)}
                      title={product.colorNames?.[i]}
                      className={`relative w-10 h-10 rounded-full border-2 transition-all duration-200 ${
                        i === selectedColor ? 'border-brand-500 scale-110 shadow-lg' : 'border-gray-300 dark:border-gray-600'
                      }`}
                      style={{ backgroundColor: color }}
                    >
                      {i === selectedColor && (
                        <Check className="absolute inset-0 m-auto w-4 h-4 text-white drop-shadow" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Storage */}
            {product.storage?.length > 0 && (
              <div>
                <p className="font-semibold text-sm text-gray-700 dark:text-gray-300 mb-3">{t('common.storage')}</p>
                <div className="flex flex-wrap gap-2">
                  {product.storage.map((s, i) => (
                    <button
                      key={s}
                      onClick={() => setSelectedStorage(i)}
                      className={`px-5 py-2 rounded-xl border-2 text-sm font-semibold transition-all ${
                        i === selectedStorage
                          ? 'border-brand-600 bg-brand-600 text-white shadow-md shadow-brand-500/25'
                          : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-brand-400'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Qty */}
            <div className="flex items-center gap-4">
              <p className="font-semibold text-sm text-gray-700 dark:text-gray-300">{t('cart.quantity')}</p>
              <div className="flex items-center gap-3 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
                <button
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="w-8 h-8 rounded-lg bg-white dark:bg-gray-700 flex items-center justify-center font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-50 transition-colors"
                >−</button>
                <span className="w-8 text-center font-bold text-gray-900 dark:text-white">{qty}</span>
                <button
                  onClick={() => setQty(q => q + 1)}
                  className="w-8 h-8 rounded-lg bg-white dark:bg-gray-700 flex items-center justify-center font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-50 transition-colors"
                >+</button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleAdd}
                className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-base transition-all duration-300 ${
                  added
                    ? 'bg-emerald-500 text-white'
                    : 'bg-gradient-to-r from-brand-600 to-blue-600 hover:from-brand-700 hover:to-blue-700 text-white shadow-xl shadow-brand-500/25 hover:shadow-brand-500/35 hover:-translate-y-0.5 active:translate-y-0'
                }`}
              >
                {added ? <><Check className="w-5 h-5" />{t('products.added')}</> : <><ShoppingCart className="w-5 h-5" />{t('products.add_cart')}</>}
              </motion.button>

              <button
                onClick={handleBuyNow}
                className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-base border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white hover:border-brand-500 hover:text-brand-600 hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <Zap className="w-5 h-5" /> {t('common.buy_now')}
              </button>

              <button
                onClick={() => toggleWishlist(product)}
                className={`p-4 rounded-2xl border transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow-md ${
                  inWishlist ? 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-500 shadow-red-500/5' : 'border-gray-200 dark:border-gray-700 text-gray-500 hover:border-red-300'
                }`}
              >
                <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-3">
              {features.map(({ Icon, title, sub }) => (
                <div key={title} className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                  <div className="w-8 h-8 rounded-lg bg-brand-100 dark:bg-brand-900/40 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-xs text-gray-900 dark:text-white">{title}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Specs */}
        {product.specs && (
          <div className="mt-16">
            <h2 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-6">{t('common.specs')}</h2>
            <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800">
              {Object.entries(product.specs).map(([k, v], i) => (
                <div
                  key={k}
                  className={`flex items-center px-6 py-4 ${i % 2 === 0 ? 'bg-white dark:bg-gray-800/50' : ''} border-b border-gray-100 dark:border-gray-800 last:border-0`}
                >
                  <span className="w-40 text-sm font-semibold text-gray-500 capitalize shrink-0">{k}</span>
                  <span className="text-sm text-gray-900 dark:text-white font-medium">{v}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-6">{t('common.related')}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {related.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
