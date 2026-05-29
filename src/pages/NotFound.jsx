import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Home, ArrowLeft, Smartphone } from 'lucide-react';

export default function NotFound() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  return (
    <main className="pt-20 min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          {/* Animated 404 */}
          <div className="relative inline-block">
            <motion.p
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', damping: 10 }}
              className="font-display font-black text-[10rem] leading-none bg-gradient-to-br from-brand-200 to-brand-100 dark:from-brand-900 dark:to-gray-800 bg-clip-text text-transparent select-none"
            >
              404
            </motion.p>
            <motion.div
              animate={{ rotate: [0, -10, 10, -5, 0], y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-brand-500 to-brand-700 rounded-3xl flex items-center justify-center shadow-2xl shadow-brand-500/30">
                <Smartphone className="w-10 h-10 text-white" />
              </div>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="font-display font-black text-3xl text-gray-900 dark:text-white mb-3">
            {isAr ? 'عذراً، الصفحة غير موجودة' : 'Page Not Found'}
          </h1>
          <p className="text-gray-500 text-lg mb-8 leading-relaxed">
            {isAr
              ? 'يبدو أن الصفحة التي تبحث عنها غير موجودة أو تم نقلها.'
              : "The page you're looking for doesn't exist or has been moved."}
          </p>

          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/" className="btn-primary">
              <Home className="w-4 h-4" />
              {isAr ? 'الصفحة الرئيسية' : 'Go Home'}
            </Link>
            <Link to="/products" className="btn-secondary">
              <Smartphone className="w-4 h-4" />
              {isAr ? 'تصفح المنتجات' : 'Browse Products'}
            </Link>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
