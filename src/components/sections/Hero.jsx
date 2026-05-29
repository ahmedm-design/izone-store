import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Shield, Truck, Star } from 'lucide-react';

export default function Hero() {
  const { t } = useTranslation();

  const stats = [
    { value: '2000+', label: t('hero.stat_products') },
    { value: '20+', label: t('hero.stat_brands') },
    { value: '50K+', label: t('hero.stat_customers') },
    { value: '10+', label: t('hero.stat_years') },
  ];

  const badges = [
    { Icon: Shield, text: '100% Authentic' },
    { Icon: Truck, text: 'Free Delivery' },
    { Icon: Star, text: 'Top Rated' },
  ];

  return (
    <section 
      className="relative min-h-screen flex items-center pt-20 bg-cover bg-center"
      style={{
        backgroundImage: "linear-gradient(to right, rgba(3, 7, 18, 0.96) 20%, rgba(3, 7, 18, 0.7) 60%, rgba(3, 7, 18, 0.95) 100%), url('https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=1600&q=80')",
      }}
    >
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -start-40 w-96 h-96 bg-brand-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -end-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full px-6 sm:px-10 lg:px-16 max-w-none pb-32 sm:pb-40 md:pb-48">
        <div className="grid lg:grid-cols-2 gap-16 items-center py-16 lg:py-24">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="text-center lg:text-start order-2 lg:order-1"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-600/20 border border-brand-500/30 text-brand-300 text-sm font-semibold mb-6"
            >
              <Zap className="w-3.5 h-3.5 fill-brand-400 text-brand-400" />
              {t('hero.badge')}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="font-display font-black text-white text-5xl sm:text-6xl lg:text-7xl leading-tight tracking-tight"
            >
              {t('hero.title')}<br />
              <span className="bg-gradient-to-r from-brand-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                {t('hero.titleHighlight')}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-6 text-gray-400 text-lg leading-relaxed max-w-lg mx-auto lg:mx-0"
            >
              {t('hero.subtitle')}
            </motion.p>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap items-center gap-3 justify-center lg:justify-start mt-6 mb-8"
            >
              {badges.map(({ Icon, text }) => (
                <div key={text} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-300 text-xs font-medium hover:bg-white/10 hover:border-white/20 transition-all duration-300 cursor-default select-none">
                  <Icon className="w-3.5 h-3.5 text-brand-400" />
                  {text}
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              <Link
                to="/products"
                className="btn-primary text-base px-8 py-4"
              >
                {t('hero.cta_primary')}
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/products?view=offers"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/10 transition-all duration-200 text-base"
              >
                <Zap className="w-5 h-5 text-amber-400" />
                {t('hero.cta_secondary')}
              </Link>
            </motion.div>

            {/* Removed stats from left column */}
          </motion.div>

          {/* Right: Premium Showcase Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative order-1 lg:order-2 flex justify-center items-center"
          >
            {/* Glow backdrop */}
            <div className="absolute w-[80%] h-[80%] bg-gradient-to-br from-brand-600/20 to-blue-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Elegant Framed Picture Showcase */}
            <div className="relative z-10 w-full max-w-lg aspect-[4/3] rounded-3xl overflow-hidden border border-white/15 hover:border-brand-500/30 shadow-[0_25px_60px_rgba(0,0,0,0.6)] hover:shadow-brand-500/10 bg-gray-900/60 backdrop-blur-sm p-3 group cursor-pointer transition-all duration-500">
              <div className="w-full h-full rounded-2xl overflow-hidden bg-gray-950">
                <img
                  src="https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&q=80"
                  alt="iPhone 15 Pro Max Showcase"
                  className="w-full h-full object-cover opacity-95 group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=80';
                  }}
                />
              </div>

              {/* Floating overlay stats/price card - fully static & clean */}
              <div className="absolute bottom-6 start-6 bg-gray-950/80 backdrop-blur-md border border-white/10 rounded-2xl px-5 py-3 text-white shadow-xl">
                <p className="text-xs text-brand-400 font-bold uppercase tracking-widest">Featured Device</p>
                <p className="font-display font-black text-lg mt-0.5">iPhone 15 Pro Max</p>
                <p className="text-xs text-gray-400 mt-0.5">Starting from <span className="font-bold text-white">85,000 EGP</span></p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats - Full Width Luxury Glassmorphism Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-16 pt-10 border-t border-white/10 w-full"
        >
          {stats.map(({ value, label }) => (
            <div key={label} className="text-center p-5 bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-brand-500/30 hover:shadow-lg hover:shadow-brand-500/[0.02] rounded-2xl backdrop-blur-md shadow-xl transition-all duration-300">
              <p className="font-display font-black text-3xl md:text-4xl text-white">{value}</p>
              <p className="text-xs md:text-sm text-gray-400 mt-1.5 uppercase tracking-widest font-semibold">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 h-12 sm:h-16 md:h-20 pointer-events-none overflow-hidden">
        <svg 
          viewBox="0 0 1440 80" 
          className="w-full h-full" 
          preserveAspectRatio="none" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0 80H1440V40C1200 80 960 20 720 40C480 60 240 0 0 40V80Z" className="fill-gray-50 dark:fill-gray-900" />
        </svg>
      </div>
    </section>
  );
}
