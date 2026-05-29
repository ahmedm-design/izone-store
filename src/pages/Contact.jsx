import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, MessageCircle, Clock, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  const [form, setForm] = useState({ name: '', phone: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInput = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setSent(true);
    setLoading(false);
  };

  const contactInfo = [
    {
      Icon: MapPin,
      title: isAr ? 'العنوان' : 'Address',
      lines: [
        isAr ? 'شارع الجلاء، طنطا' : 'El-Galaa Street, Tanta',
        isAr ? 'الغربية، مصر' : 'Gharbia, Egypt',
      ],
      color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600',
    },
    {
      Icon: Phone,
      title: isAr ? 'الهاتف' : 'Phone',
      lines: ['+20 102 345 6789', '+20 40 123 4567'],
      color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600',
      href: 'tel:+201023456789',
    },
    {
      Icon: MessageCircle,
      title: 'WhatsApp',
      lines: ['+20 102 345 6789', isAr ? 'متاح 9 صباحاً - 11 مساءً' : 'Available 9 AM – 11 PM'],
      color: 'bg-green-100 dark:bg-green-900/30 text-green-600',
      href: 'https://wa.me/201023456789',
    },
    {
      Icon: Mail,
      title: isAr ? 'البريد الإلكتروني' : 'Email',
      lines: ['info@izoneshop.com', 'support@izoneshop.com'],
      color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600',
      href: 'mailto:info@izoneshop.com',
    },
    {
      Icon: Clock,
      title: isAr ? 'ساعات العمل' : 'Working Hours',
      lines: [
        isAr ? 'السبت - الخميس: 9 ص - 11 م' : 'Sat – Thu: 9 AM – 11 PM',
        isAr ? 'الجمعة: 2 م - 11 م' : 'Friday: 2 PM – 11 PM',
      ],
      color: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600',
    },
  ];

  return (
    <main className="pt-20 min-h-screen bg-white dark:bg-gray-950">
      {/* Header */}
      <section className="relative bg-gradient-to-br from-gray-950 via-blue-950 to-gray-950 py-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 start-10 w-64 h-64 bg-brand-600/15 rounded-full blur-3xl" />
          <div className="absolute bottom-10 end-10 w-56 h-56 bg-blue-500/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-600/20 border border-brand-500/30 text-brand-300 text-sm font-bold rounded-full mb-6">
              <MessageCircle className="w-3.5 h-3.5" />
              {isAr ? 'تواصل معنا' : 'Get in Touch'}
            </span>
            <h1 className="font-display font-black text-5xl text-white mb-4">
              {isAr ? 'تواصل معنا' : t('nav.contact')}
            </h1>
            <p className="text-gray-400 text-xl max-w-xl mx-auto">
              {isAr
                ? 'نحن هنا لمساعدتك في أي استفسار أو مشكلة. تواصل معنا وسنرد خلال ساعات.'
                : 'We\'re here to help with any inquiry or issue. Reach out and we\'ll respond within hours.'}
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Contact info cards */}
          <div className="space-y-4">
            {contactInfo.map(({ Icon, title, lines, color, href }) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-4 p-5 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-brand-500/20 hover:shadow-xl transition-all duration-300 group hover:-translate-y-0.5"
              >
                <div className={`w-11 h-11 rounded-xl ${color} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-gray-900 dark:text-white text-sm">{title}</p>
                  {lines.map((line, i) => href && i === 0 ? (
                    <a key={line} href={href} className="block text-sm text-gray-500 hover:text-brand-600 transition-colors mt-0.5">{line}</a>
                  ) : (
                    <p key={line} className="text-sm text-gray-500 mt-0.5">{line}</p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Contact form */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-xl p-8 hover:shadow-2xl hover:border-brand-500/10 transition-all duration-300"
            >
              {sent ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring' }}
                    className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/40 rounded-full flex items-center justify-center mb-5"
                  >
                    <CheckCircle className="w-10 h-10 text-emerald-500" />
                  </motion.div>
                  <h3 className="font-bold text-2xl text-gray-900 dark:text-white">
                    {isAr ? 'تم الإرسال!' : 'Message Sent!'}
                  </h3>
                  <p className="text-gray-500 mt-2 max-w-sm">
                    {isAr
                      ? 'شكراً لتواصلك! سنرد عليك في أقرب وقت ممكن.'
                      : 'Thank you for reaching out! We\'ll get back to you as soon as possible.'}
                  </p>
                  <button
                    onClick={() => { setSent(false); setForm({ name: '', phone: '', email: '', subject: '', message: '' }); }}
                    className="btn-primary mt-6"
                  >
                    {isAr ? 'إرسال رسالة أخرى' : 'Send Another Message'}
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-6">
                    {isAr ? 'أرسل لنا رسالة' : 'Send Us a Message'}
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                          {isAr ? 'الاسم' : 'Name'} *
                        </label>
                        <input
                          name="name"
                          value={form.name}
                          onChange={handleInput}
                          placeholder={isAr ? 'اسمك الكامل' : 'Your full name'}
                          required
                          className="input"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                          {isAr ? 'رقم الهاتف' : 'Phone'} *
                        </label>
                        <input
                          name="phone"
                          value={form.phone}
                          onChange={handleInput}
                          placeholder="+20 10x xxx xxxx"
                          required
                          className="input"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                        {isAr ? 'البريد الإلكتروني' : 'Email'}
                      </label>
                      <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleInput}
                        placeholder="email@example.com"
                        className="input"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                        {isAr ? 'الموضوع' : 'Subject'} *
                      </label>
                      <select
                        name="subject"
                        value={form.subject}
                        onChange={handleInput}
                        required
                        className="input"
                      >
                        <option value="">{isAr ? 'اختر الموضوع' : 'Select a subject'}</option>
                        <option>{isAr ? 'استفسار عن منتج' : 'Product Inquiry'}</option>
                        <option>{isAr ? 'طلب دعم فني' : 'Technical Support'}</option>
                        <option>{isAr ? 'شكوى' : 'Complaint'}</option>
                        <option>{isAr ? 'طلب بالجملة' : 'Wholesale Inquiry'}</option>
                        <option>{isAr ? 'أخرى' : 'Other'}</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                        {isAr ? 'الرسالة' : 'Message'} *
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleInput}
                        rows={5}
                        required
                        placeholder={isAr ? 'اكتب رسالتك هنا...' : 'Write your message here...'}
                        className="input resize-none"
                      />
                    </div>
                    <motion.button
                      type="submit"
                      whileTap={{ scale: 0.98 }}
                      disabled={loading}
                      className="btn-primary w-full justify-center py-4 text-base"
                    >
                      {loading ? (
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          {isAr ? 'جاري الإرسال...' : 'Sending...'}
                        </div>
                      ) : (
                        <><Send className="w-4 h-4" /> {isAr ? 'إرسال الرسالة' : 'Send Message'}</>
                      )}
                    </motion.button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </div>

        {/* Map placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 rounded-3xl overflow-hidden bg-gray-100 dark:bg-gray-800 h-64 flex items-center justify-center border border-gray-200 dark:border-gray-700"
        >
          <div className="text-center">
            <div className="w-12 h-12 bg-brand-100 dark:bg-brand-900/40 rounded-xl flex items-center justify-center mx-auto mb-3">
              <MapPin className="w-6 h-6 text-brand-600" />
            </div>
            <p className="font-bold text-gray-900 dark:text-white">
              {isAr ? 'شارع الجلاء، طنطا، الغربية، مصر' : 'El-Galaa Street, Tanta, Gharbia, Egypt'}
            </p>
            <a
              href="https://maps.google.com/?q=Tanta,Gharbia,Egypt"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-sm text-brand-600 hover:text-brand-700 font-semibold"
            >
              {isAr ? 'عرض على خرائط جوجل' : 'Open in Google Maps'} →
            </a>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
