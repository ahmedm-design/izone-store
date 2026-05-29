import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingCart, Search, Sun, Moon, Menu, X, User,
  Heart, ChevronDown, Smartphone
} from 'lucide-react';
import { useStore } from '../../store/index.js';
import i18n from '../../i18n/index.js';
import IZoneLogo from '../ui/IZoneLogo.jsx';

export default function Navbar() {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const { darkMode, toggleDarkMode, language, setLanguage, cartCount, openCart, wishlist, user, logout } = useStore();
  const count = cartCount();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [profileOpen, setProfileOpen] = useState(false);
  const searchRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { key: 'nav.home', path: '/' },
    { key: 'nav.products', path: '/products' },
    { key: 'nav.categories', path: '/products?view=categories' },
    { key: 'nav.offers', path: '/products?view=offers' },
    { key: 'nav.brands', path: '/products?view=brands' },
    { key: 'nav.about', path: '/about' },
    { key: 'nav.contact', path: '/contact' },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path.split('?')[0]);
  };

  return (
    <>
      <header className={`fixed top-0 lg:top-4 inset-x-0 z-50 transition-all duration-500 lg:max-w-7xl lg:mx-auto ${
        scrolled 
          ? 'glass lg:rounded-2xl border-b lg:border border-brand-500/10 dark:border-white/10 shadow-xl shadow-brand-500/[0.03]' 
          : 'bg-transparent border-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">

            {/* Logo */}
            <Link to="/" className="flex items-center shrink-0">
              <IZoneLogo height={42} />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1.5 relative">
              {navLinks.map(link => {
                const active = isActive(link.path);
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`relative px-4 py-2 rounded-full text-sm font-semibold tracking-wide transition-colors duration-300 z-10 ${
                      active
                        ? 'text-brand-600 dark:text-accent-400 font-bold'
                        : 'text-gray-600 dark:text-gray-300 hover:text-gray-950 dark:hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.div
                        layoutId="activeNavPill"
                        className="absolute inset-0 bg-brand-500/[0.06] dark:bg-accent-500/[0.12] border border-brand-500/10 dark:border-accent-500/20 rounded-full -z-10 shadow-sm shadow-brand-500/5"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    {t(link.key)}
                  </Link>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1 sm:gap-2">
              {/* Search */}
              <motion.button
                whileHover={{ scale: 1.05, y: -0.5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSearchOpen(true)}
                className="p-2.5 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100/50 dark:hover:bg-gray-800/40 hover:text-gray-900 dark:hover:text-white transition-all duration-300"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </motion.button>

              {/* Dark mode */}
              <motion.button
                whileHover={{ scale: 1.05, y: -0.5 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleDarkMode}
                className="p-2.5 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100/50 dark:hover:bg-gray-800/40 hover:text-gray-900 dark:hover:text-white transition-all duration-300"
                aria-label="Toggle theme"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </motion.button>

              {/* Wishlist */}
              <Link to="/products?view=wishlist">
                <motion.div
                  whileHover={{ scale: 1.05, y: -0.5 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative p-2.5 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100/50 dark:hover:bg-gray-800/40 hover:text-gray-900 dark:hover:text-white transition-all duration-300"
                  aria-label="Wishlist"
                >
                  <Heart className="w-5 h-5" />
                  {wishlist.length > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 px-1.5 py-0.5 bg-gradient-to-r from-brand-600 to-accent-500 shadow-md shadow-brand-500/20 text-white text-[9px] font-black rounded-full flex items-center justify-center">
                      {wishlist.length}
                    </span>
                  )}
                </motion.div>
              </Link>

              {/* Cart */}
              <motion.button
                whileHover={{ scale: 1.05, y: -0.5 }}
                whileTap={{ scale: 0.95 }}
                onClick={openCart}
                className="relative p-2.5 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100/50 dark:hover:bg-gray-800/40 hover:text-gray-900 dark:hover:text-white transition-all duration-300"
                aria-label="Cart"
              >
                <ShoppingCart className="w-5 h-5" />
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 px-1.5 py-0.5 bg-gradient-to-r from-brand-600 to-accent-500 shadow-md shadow-brand-500/20 text-white text-[9px] font-black rounded-full flex items-center justify-center"
                  >
                    {count}
                  </motion.span>
                )}
              </motion.button>

              {/* Profile */}
              {user ? (
                <div className="relative hidden sm:block shrink-0" ref={profileRef}>
                  <motion.button
                    whileHover={{ scale: 1.05, y: -0.5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setProfileOpen(v => !v)}
                    className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500/10 to-brand-700/10 hover:from-brand-500/20 hover:to-brand-700/20 border border-brand-500/20 dark:border-brand-500/30 text-brand-600 dark:text-brand-400 flex items-center justify-center font-bold text-xs shadow-sm transition-all duration-300"
                    aria-label="User profile"
                  >
                    {user.initials}
                  </motion.button>
                  <AnimatePresence>
                    {profileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute right-0 mt-2.5 w-56 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-xl py-2 z-50 overflow-hidden"
                      >
                        <div className="px-4 py-2.5 border-b border-gray-100 dark:border-gray-800">
                          <p className="font-semibold text-sm text-gray-900 dark:text-white truncate">{user.name}</p>
                          <p className="text-xs text-gray-400 truncate mt-0.5">{user.email}</p>
                        </div>
                        <Link
                          to="/checkout"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-850 hover:text-gray-900 dark:hover:text-white"
                        >
                          <User className="w-4 h-4 text-gray-400" />
                          Checkout
                        </Link>
                        <button
                          onClick={() => { logout(); setProfileOpen(false); navigate('/'); }}
                          className="w-full text-start flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 border-t border-gray-100 dark:border-gray-800"
                        >
                          <X className="w-4 h-4" />
                          Log Out
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="hidden sm:flex p-2.5 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100/50 dark:hover:bg-gray-800/40 hover:text-gray-900 dark:hover:text-white hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 shrink-0"
                  aria-label="Login"
                >
                  <User className="w-5 h-5" />
                </Link>
              )}

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileOpen(v => !v)}
                className="lg:hidden p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-gray-200 dark:border-gray-800 glass"
            >
              <div className="px-4 py-4 space-y-1">
                {navLinks.map(link => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      isActive(link.path)
                        ? 'text-brand-600 bg-brand-50 dark:bg-brand-950'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    {t(link.key)}
                  </Link>
                ))}
                <div className="pt-3 border-t border-gray-200 dark:border-gray-800 flex flex-col gap-2">
                  {user ? (
                    <div className="px-4 py-2 flex flex-col gap-2">
                      <div>
                        <p className="font-bold text-sm text-gray-900 dark:text-white">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                      <button
                        onClick={() => { logout(); navigate('/'); }}
                        className="w-fit text-sm text-red-500 font-bold hover:text-red-600 mt-1"
                      >
                        Log Out
                      </button>
                    </div>
                  ) : (
                    <Link
                      to="/login"
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    >
                      <User className="w-4 h-4" />
                      Sign In
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-24 px-4"
            onClick={(e) => e.target === e.currentTarget && setSearchOpen(false)}
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="w-full max-w-2xl bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden"
            >
              <form onSubmit={handleSearch} className="flex items-center gap-3 px-5 py-4">
                <Search className="w-5 h-5 text-gray-400 shrink-0" />
                <input
                  ref={searchRef}
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder={t('nav.search')}
                  className="flex-1 bg-transparent text-gray-900 dark:text-white text-lg placeholder-gray-400 outline-none"
                />
                <button type="button" onClick={() => setSearchOpen(false)}>
                  <X className="w-5 h-5 text-gray-400 hover:text-gray-600" />
                </button>
              </form>
              <div className="border-t border-gray-100 dark:border-gray-800 px-5 py-3">
                <p className="text-xs text-gray-400">Press Enter to search · ESC to close</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
