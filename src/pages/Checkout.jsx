import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight, Shield, CreditCard, Banknote, Tag, CheckCircle,
  Package, Truck, MapPin, User, Phone, Mail
} from 'lucide-react';
import { useStore } from '../store/index.js';

const GOVERNORATES = [
  'Gharbia', 'Cairo', 'Alexandria', 'Giza', 'Dakahlia', 'Sharqia', 'Kafr El-Sheikh',
  'Beheira', 'Monufia', 'Qalyubia', 'Damietta', 'Port Said', 'Suez', 'Other'
];

export default function Checkout() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  const navigate = useNavigate();
  const { cartItems, cartTotal, clearCart } = useStore();
  const total = cartTotal();

  const [form, setForm] = useState({
    fullName: '', phone: '', email: '',
    address: '', city: '', governorate: 'Gharbia',
  });
  const [payment, setPayment] = useState('cash');
  const [promo, setPromo] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [loading, setLoading] = useState(false);

  const discount = promoApplied ? Math.round(total * 0.1) : 0;
  const shipping = total >= 5000 ? 0 : 80;
  const finalTotal = total - discount + shipping;

  const handleInput = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handlePromo = () => {
    if (promo.toUpperCase() === 'TANTA10') setPromoApplied(true);
  };

  const handleOrder = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    clearCart();
    setOrderPlaced(true);
    setLoading(false);
  };

  if (orderPlaced) {
    return (
      <main className="pt-20 min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-10 max-w-md w-full text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/40 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="w-10 h-10 text-emerald-500" />
          </motion.div>
          <h2 className="font-display font-black text-2xl text-gray-900 dark:text-white">Order Placed! 🎉</h2>
          <p className="text-gray-500 mt-2">Your order has been confirmed. We'll contact you soon.</p>
          <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 mt-6 text-sm text-gray-700 dark:text-gray-300">
            <p>📍 Delivery to: <strong>{form.city || 'Tanta'}</strong></p>
            <p className="mt-1">📞 Contact: <strong>{form.phone || '+20 xxx xxx xxxx'}</strong></p>
          </div>
          <Link to="/" className="btn-primary mt-6 w-full justify-center">
            Back to Home
          </Link>
        </motion.div>
      </main>
    );
  }

  if (cartItems.length === 0) {
    return (
      <main className="pt-20 min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">{t('cart.empty')}</h2>
          <Link to="/products" className="btn-primary mt-4 inline-flex">{t('cart.continue')}</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-20 min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800 py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-brand-600">
              <Shield className="w-5 h-5" />
              <span className="font-bold text-lg">{t('checkout.title')}</span>
            </div>
            <span className="text-xs text-gray-400">{t('checkout.secure')}</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Shipping info */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 rounded-lg bg-brand-100 dark:bg-brand-900/40 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-brand-600" />
                </div>
                <h2 className="font-bold text-gray-900 dark:text-white">{t('checkout.shipping_info')}</h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { name: 'fullName', label: t('checkout.full_name'), icon: User, placeholder: 'Ahmed Hassan' },
                  { name: 'phone', label: t('checkout.phone'), icon: Phone, placeholder: '+20 10x xxx xxxx' },
                  { name: 'email', label: t('checkout.email'), icon: Mail, placeholder: 'email@example.com', colSpan: true },
                  { name: 'address', label: t('checkout.address'), icon: MapPin, placeholder: 'El-Galaa Street, Apt 5', colSpan: true },
                  { name: 'city', label: t('checkout.city'), icon: null, placeholder: 'Tanta' },
                ].map(({ name, label, icon: Icon, placeholder, colSpan }) => (
                  <div key={name} className={colSpan ? 'sm:col-span-2' : ''}>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">{label}</label>
                    <div className="relative">
                      {Icon && <Icon className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />}
                      <input
                        name={name}
                        value={form[name]}
                        onChange={handleInput}
                        placeholder={placeholder}
                        className={`input ${Icon ? 'ps-10' : ''}`}
                      />
                    </div>
                  </div>
                ))}

                {/* Governorate */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">{t('checkout.governorate')}</label>
                  <select name="governorate" value={form.governorate} onChange={handleInput} className="input">
                    {GOVERNORATES.map(g => <option key={g}>{g}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 rounded-lg bg-brand-100 dark:bg-brand-900/40 flex items-center justify-center">
                  <CreditCard className="w-4 h-4 text-brand-600" />
                </div>
                <h2 className="font-bold text-gray-900 dark:text-white">{t('checkout.payment')}</h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { value: 'cash', label: t('checkout.cash_delivery'), icon: Banknote, desc: 'Pay when you receive' },
                  { value: 'card', label: t('checkout.credit_card'), icon: CreditCard, desc: 'Visa, Mastercard, Meeza' },
                ].map(({ value, label, icon: Icon, desc }) => (
                  <button
                    key={value}
                    onClick={() => setPayment(value)}
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all text-start ${
                      payment === value
                        ? 'border-brand-600 bg-brand-50 dark:bg-brand-900/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${payment === value ? 'bg-brand-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-500'}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className={`font-semibold text-sm ${payment === value ? 'text-brand-700 dark:text-brand-300' : 'text-gray-900 dark:text-white'}`}>{label}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{desc}</p>
                    </div>
                    <div className={`ms-auto w-4 h-4 rounded-full border-2 ${payment === value ? 'border-brand-600 bg-brand-600' : 'border-gray-300'} transition-all`}>
                      {payment === value && <div className="w-full h-full rounded-full bg-white scale-50" />}
                    </div>
                  </button>
                ))}
              </div>

              {/* Promo code */}
              <div className="mt-4">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">{t('checkout.promo')}</label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      value={promo}
                      onChange={e => setPromo(e.target.value)}
                      placeholder={t('checkout.promo_placeholder')}
                      className="input ps-10"
                      disabled={promoApplied}
                    />
                  </div>
                  <button
                    onClick={handlePromo}
                    disabled={promoApplied}
                    className="px-5 py-3 bg-brand-600 hover:bg-brand-700 disabled:bg-emerald-500 text-white font-semibold rounded-xl transition-colors"
                  >
                    {promoApplied ? <CheckCircle className="w-4 h-4" /> : t('checkout.apply')}
                  </button>
                </div>
                {promoApplied && (
                  <p className="text-xs text-emerald-600 mt-1.5 font-semibold">✓ 10% discount applied! Code: TANTA10</p>
                )}
                {!promoApplied && (
                  <p className="text-xs text-gray-400 mt-1.5">Try code: <strong>TANTA10</strong> for 10% off</p>
                )}
              </div>
            </div>
          </div>

          {/* Right: Order summary */}
          <div className="space-y-4">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 sticky top-24">
              <h2 className="font-bold text-gray-900 dark:text-white mb-4">{t('checkout.order_summary')}</h2>

              {/* Items */}
              <div className="space-y-3 max-h-52 overflow-y-auto mb-4">
                {cartItems.map(item => (
                  <div key={item.key} className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-700 shrink-0">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=100&q=80';
                        }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-gray-900 dark:text-white truncate">{item.product.name}</p>
                      <p className="text-xs text-gray-500">x{item.qty}</p>
                    </div>
                    <p className="text-sm font-bold text-gray-900 dark:text-white shrink-0">
                      {(item.product.price * item.qty).toLocaleString()} {t('common.egp')}
                    </p>
                  </div>
                ))}
              </div>

              {/* Breakdown */}
              <div className="space-y-2.5 border-t border-gray-100 dark:border-gray-700 pt-4">
                {[
                  { label: t('checkout.subtotal'), value: `${total.toLocaleString()} ${t('common.egp')}` },
                  { label: t('checkout.shipping_cost'), value: shipping === 0 ? t('cart.free_shipping') : `${shipping} ${t('common.egp')}`, green: shipping === 0 },
                  ...(discount > 0 ? [{ label: t('checkout.discount'), value: `-${discount.toLocaleString()} ${t('common.egp')}`, red: true }] : []),
                ].map(({ label, value, green, red }) => (
                  <div key={label} className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">{label}</span>
                    <span className={`font-semibold ${green ? 'text-emerald-600' : red ? 'text-red-500' : 'text-gray-900 dark:text-white'}`}>{value}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700">
                  <span className="font-bold text-gray-900 dark:text-white">{t('checkout.total')}</span>
                  <span className="font-black text-xl text-brand-600">{finalTotal.toLocaleString()} {t('common.egp')}</span>
                </div>
              </div>

              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={handleOrder}
                disabled={loading || !form.fullName || !form.phone || !form.address}
                className="btn-primary w-full justify-center mt-5 py-4 text-base disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing...
                  </div>
                ) : (
                  <>{t('checkout.place_order')} <ChevronRight className="w-5 h-5" /></>
                )}
              </motion.button>

              <p className="text-xs text-center text-gray-400 mt-3 flex items-center justify-center gap-1">
                <Shield className="w-3 h-3" /> {t('checkout.secure')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
