import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, Trash2, Plus, Minus, ArrowRight, Package } from 'lucide-react';
import { useStore } from '../../store/index.js';

export default function CartSidebar() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  const { cartOpen, closeCart, cartItems, removeFromCart, updateQty, cartTotal } = useStore();
  const total = cartTotal();

  const sidebarVariants = {
    hidden: { x: isAr ? '-100%' : '100%' },
    visible: { x: 0 },
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          {/* Sidebar */}
          <motion.div
            variants={sidebarVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className={`fixed top-0 bottom-0 ${isAr ? 'left-0' : 'right-0'} w-full max-w-md bg-white dark:bg-gray-900 shadow-2xl z-50 flex flex-col`}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-brand-600" />
                <h2 className="font-bold text-lg text-gray-900 dark:text-white">{t('cart.title')}</h2>
                {cartItems.length > 0 && (
                  <span className="bg-brand-100 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 text-xs font-bold px-2 py-0.5 rounded-full">
                    {cartItems.reduce((s, i) => s + i.qty, 0)} {t('cart.items')}
                  </span>
                )}
              </div>
              <button
                onClick={closeCart}
                className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 px-8 text-center">
                  <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
                    <Package className="w-10 h-10 text-gray-400" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white text-lg">{t('cart.empty')}</p>
                    <p className="text-gray-500 text-sm mt-1">{t('cart.empty_sub')}</p>
                  </div>
                  <button
                    onClick={closeCart}
                    className="btn-primary mt-2"
                  >
                    {t('cart.continue')}
                  </button>
                </div>
              ) : (
                <div className="p-4 space-y-3">
                  <AnimatePresence>
                    {cartItems.map(item => (
                      <motion.div
                        key={item.key}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: isAr ? -60 : 60 }}
                        className="flex gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-2xl"
                      >
                        {/* Image */}
                        <div className="w-20 h-20 rounded-xl overflow-hidden bg-white dark:bg-gray-700 shrink-0">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm text-gray-900 dark:text-white truncate">
                            {isAr ? item.product.nameAr : item.product.name}
                          </p>
                          <p className="text-xs text-gray-500 mt-0.5">{item.product.brand}</p>
                          {item.product.storage[item.selectedStorage] && (
                            <p className="text-xs text-brand-600 mt-0.5">{item.product.storage[item.selectedStorage]}</p>
                          )}

                          <div className="flex items-center justify-between mt-2">
                            {/* Qty controls */}
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => updateQty(item.key, item.qty - 1)}
                                className="w-7 h-7 rounded-lg bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 flex items-center justify-center hover:border-brand-500 transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-6 text-center text-sm font-semibold">{item.qty}</span>
                              <button
                                onClick={() => updateQty(item.key, item.qty + 1)}
                                className="w-7 h-7 rounded-lg bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 flex items-center justify-center hover:border-brand-500 transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            {/* Price + remove */}
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-bold text-gray-900 dark:text-white">
                                {(item.product.price * item.qty).toLocaleString()} {t('common.egp')}
                              </span>
                              <button
                                onClick={() => removeFromCart(item.key)}
                                className="p-1 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="border-t border-gray-100 dark:border-gray-800 p-5 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">{t('cart.shipping')}</span>
                  <span className="text-emerald-600 font-semibold">{t('cart.free_shipping')}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-900 dark:text-white">{t('cart.total')}</span>
                  <span className="font-bold text-xl text-brand-600">
                    {total.toLocaleString()} {t('common.egp')}
                  </span>
                </div>
                <Link
                  to="/checkout"
                  onClick={closeCart}
                  className="btn-primary w-full justify-between"
                >
                  <span>{t('cart.checkout')}</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <button
                  onClick={closeCart}
                  className="w-full text-center text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
                >
                  {t('cart.continue')}
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
