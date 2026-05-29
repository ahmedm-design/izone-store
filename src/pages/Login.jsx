import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, Mail, Lock, User, Eye, EyeOff, ArrowLeft, ArrowRight, ShieldCheck, Chrome } from 'lucide-react';
import { useStore } from '../store/index.js';
import IZoneLogo from '../components/ui/IZoneLogo.jsx';

export default function Login() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  const navigate = useNavigate();
  const location = useLocation();
  const login = useStore(state => state.login);

  // States
  const [activeTab, setActiveTab] = useState('signin'); // 'signin' | 'signup' | 'forgot'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Form submission redirect path
  const from = location.state?.from?.pathname || '/';

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setLoading(true);

    // Dynamic simulated authentication delays
    await new Promise(r => setTimeout(r, 1200));

    if (activeTab === 'signin') {
      if (email && password.length >= 6) {
        login(email, password, email.split('@')[0]);
        navigate(from, { replace: true });
      } else {
        setError(isAr ? 'البريد الإلكتروني أو كلمة المرور غير صالحة.' : 'Invalid email or password.');
      }
    } else if (activeTab === 'signup') {
      if (name && email && password.length >= 6) {
        login(email, password, name);
        navigate(from, { replace: true });
      } else {
        setError(isAr ? 'يرجى ملء جميع الحقول المطلوبة بشكل صحيح.' : 'Please fill all required fields correctly.');
      }
    } else {
      // Forgot password flow
      if (email) {
        setSuccessMsg(isAr ? 'تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك!' : 'Password reset link sent to your email!');
        setEmail('');
      } else {
        setError(isAr ? 'يرجى إدخال البريد الإلكتروني.' : 'Please enter your email.');
      }
    }
    setLoading(false);
  };

  const handleSocialLogin = async (platform) => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    login(`${platform}@example.com`, '123456', platform === 'google' ? 'Google User' : 'Apple User');
    navigate(from, { replace: true });
    setLoading(false);
  };

  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-950 via-blue-950 to-gray-950 pt-20 px-4">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -start-40 w-96 h-96 bg-brand-600/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -end-40 w-80 h-80 bg-blue-500/15 rounded-full blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        {/* Background Image Banner */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-[0.06] dark:opacity-[0.04] pointer-events-none mix-blend-overlay"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1600&q=80')",
          }}
        />
      </div>

      <div className="relative w-full max-w-md my-8">
        <div className="text-center mb-8 flex justify-center">
          <Link to="/">
            <IZoneLogo height={48} />
          </Link>
        </div>

        {/* Form Card with Glassmorphism */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative bg-white/5 dark:bg-gray-900/40 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 shadow-[0_30px_60px_rgba(0,0,0,0.5)] overflow-hidden"
        >
          {/* Header Tab Toggle */}
          {activeTab !== 'forgot' && (
            <div className="flex border-b border-white/10 pb-4 mb-6">
              <button
                onClick={() => { setActiveTab('signin'); setError(''); setSuccessMsg(''); }}
                className={`flex-1 text-center py-2 text-sm font-bold transition-all relative ${
                  activeTab === 'signin' ? 'text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                {isAr ? 'تسجيل الدخول' : 'Sign In'}
                {activeTab === 'signin' && (
                  <motion.div
                    layoutId="activeTabUnderline"
                    className="absolute bottom-0 inset-x-0 h-0.5 bg-brand-50 rounded-full"
                  />
                )}
              </button>
              <button
                onClick={() => { setActiveTab('signup'); setError(''); setSuccessMsg(''); }}
                className={`flex-1 text-center py-2 text-sm font-bold transition-all relative ${
                  activeTab === 'signup' ? 'text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                {isAr ? 'حساب جديد' : 'Register'}
                {activeTab === 'signup' && (
                  <motion.div
                    layoutId="activeTabUnderline"
                    className="absolute bottom-0 inset-x-0 h-0.5 bg-brand-50 rounded-full"
                  />
                )}
              </button>
            </div>
          )}

          {/* Form Content */}
          <AnimatePresence mode="wait">
            <motion.form
              key={activeTab}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.2 }}
              onSubmit={handleAuthSubmit}
              className="space-y-4"
            >
              {/* Back Button for Forgot Password */}
              {activeTab === 'forgot' && (
                <button
                  type="button"
                  onClick={() => { setActiveTab('signin'); setError(''); setSuccessMsg(''); }}
                  className="flex items-center gap-1.5 text-xs text-brand-400 hover:text-brand-300 font-bold mb-4 uppercase"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  {isAr ? 'العودة لتسجيل الدخول' : 'Back to Login'}
                </button>
              )}

              {activeTab === 'forgot' && (
                <div className="mb-4">
                  <h2 className="text-xl font-bold text-white mb-1.5">{isAr ? 'استعادة كلمة المرور' : 'Reset Password'}</h2>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {isAr
                      ? 'أدخل بريدك الإلكتروني وسنرسل لك رابطاً لإعادة تعيين كلمة المرور الخاصة بك.'
                      : 'Enter your email address and we will send you a secure link to reset your password.'}
                  </p>
                </div>
              )}

              {/* Status Messages */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/25 text-red-400 text-xs font-semibold"
                >
                  {error}
                </motion.div>
              )}
              {successMsg && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-semibold"
                >
                  {successMsg}
                </motion.div>
              )}

              {/* Username Input for SignUp */}
              {activeTab === 'signup' && (
                <div>
                  <label className="block text-xs font-bold text-gray-300 mb-1.5 uppercase tracking-wider">{isAr ? 'الاسم الكامل' : 'Full Name'}</label>
                  <div className="relative">
                    <User className="absolute start-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
                    <input
                      type="text"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="Ahmed Hassan"
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 ps-10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                    />
                  </div>
                </div>
              )}

              {/* Email Input */}
              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1.5 uppercase tracking-wider">{isAr ? 'البريد الإلكتروني' : 'Email Address'}</label>
                <div className="relative">
                  <Mail className="absolute start-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="email@example.com"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 ps-10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                  />
                </div>
              </div>

              {/* Password Input for login & register */}
              {activeTab !== 'forgot' && (
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider">{isAr ? 'كلمة المرور' : 'Password'}</label>
                    {activeTab === 'signin' && (
                      <button
                        type="button"
                        onClick={() => { setActiveTab('forgot'); setError(''); setSuccessMsg(''); }}
                        className="text-xs text-brand-400 hover:text-brand-300 font-bold transition-colors"
                      >
                        {isAr ? 'نسيت كلمة المرور؟' : 'Forgot Password?'}
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="absolute start-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                      minLength={6}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 ps-10 pe-10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(v => !v)}
                      className="absolute end-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={loading}
                whileTap={{ scale: 0.98 }}
                className="w-full mt-4 flex items-center justify-center gap-2 py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-brand-500/20 disabled:opacity-50"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : activeTab === 'signin' ? (
                  <>
                    {isAr ? 'تسجيل الدخول' : 'Sign In'}
                    <ArrowRight className="w-4 h-4" />
                  </>
                ) : activeTab === 'signup' ? (
                  <>
                    {isAr ? 'إنشاء حساب جديد' : 'Create Account'}
                    <ShieldCheck className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    {isAr ? 'إرسال رابط الاستعادة' : 'Send Recovery Link'}
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </motion.button>
            </motion.form>
          </AnimatePresence>

          {/* Social Logins */}
          {activeTab !== 'forgot' && (
            <div className="mt-8 pt-6 border-t border-white/10 space-y-4">
              <div className="relative flex justify-center text-xs">
                <span className="bg-gray-950/20 px-3 text-gray-400">{isAr ? 'أو سجل الدخول عبر' : 'Or continue with'}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => handleSocialLogin('google')}
                  disabled={loading}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 text-white text-sm font-semibold rounded-xl border border-white/10 hover:border-white/20 transition-all"
                >
                  <Chrome className="w-4 h-4" />
                  Google
                </button>
                <button
                  onClick={() => handleSocialLogin('apple')}
                  disabled={loading}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 text-white text-sm font-semibold rounded-xl border border-white/10 hover:border-white/20 transition-all"
                >
                  <Smartphone className="w-4 h-4" />
                  Apple
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </main>
  );
}
