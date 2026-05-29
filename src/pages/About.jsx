import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Shield, Users, Award, Clock, MapPin, Phone, MessageCircle, Star, Zap, Heart } from 'lucide-react';

export default function About() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  const stats = [
    { icon: '📱', value: '2,000+', label: isAr ? 'منتج' : 'Products' },
    { icon: '😊', value: '50,000+', label: isAr ? 'عميل سعيد' : 'Happy Customers' },
    { icon: '🏆', value: '20+', label: isAr ? 'ماركة' : 'Brands' },
    { icon: '📅', value: '10+', label: isAr ? 'سنوات خبرة' : 'Years Experience' },
  ];

  const values = [
    { Icon: Shield, title: isAr ? 'منتجات أصلية 100%' : '100% Authentic Products', desc: isAr ? 'نضمن أصالة جميع منتجاتنا مع شهادات وكلاء رسميين.' : 'We guarantee authenticity of all products with official dealership certificates.', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600' },
    { Icon: Users, title: isAr ? 'خدمة عملاء متميزة' : 'Premium Customer Service', desc: isAr ? 'فريق متخصص متاح 7 أيام في الأسبوع لمساعدتك.' : 'Dedicated team available 7 days a week to assist you.', color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600' },
    { Icon: Award, title: isAr ? 'أفضل الأسعار' : 'Best Prices Guaranteed', desc: isAr ? 'نقدم أسعاراً تنافسية وعروضاً حصرية لعملائنا.' : 'We offer competitive prices and exclusive deals for our customers.', color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600' },
    { Icon: Clock, title: isAr ? 'توصيل سريع' : 'Fast Delivery', desc: isAr ? 'توصيل في نفس اليوم داخل طنطا وخلال 24 ساعة في الغربية.' : 'Same-day delivery in Tanta and 24-hour delivery across Gharbia.', color: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600' },
  ];

  const team = [
    { name: isAr ? 'محمد العيسى' : 'Mohamed El-Issa', role: isAr ? 'المؤسس والمدير التنفيذي' : 'Founder & CEO', initials: 'ME', color: 'from-blue-500 to-blue-700' },
    { name: isAr ? 'أحمد سلامة' : 'Ahmed Salama', role: isAr ? 'مدير المبيعات' : 'Sales Manager', initials: 'AS', color: 'from-purple-500 to-purple-700' },
    { name: isAr ? 'سارة المصري' : 'Sara El-Masry', role: isAr ? 'مديرة خدمة العملاء' : 'Customer Service Manager', initials: 'SM', color: 'from-pink-500 to-pink-700' },
    { name: isAr ? 'عمر فوزي' : 'Omar Fawzy', role: isAr ? 'مدير التقنية' : 'Technical Manager', initials: 'OF', color: 'from-emerald-500 to-emerald-700' },
  ];

  return (
    <main className="pt-20 min-h-screen bg-white dark:bg-gray-950">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-gray-950 via-blue-950 to-gray-950 py-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 start-10 w-72 h-72 bg-brand-600/15 rounded-full blur-3xl" />
          <div className="absolute bottom-10 end-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-600/20 border border-brand-500/30 text-brand-300 text-sm font-bold rounded-full mb-6">
              <Heart className="w-3.5 h-3.5 fill-current" />
              {isAr ? 'قصتنا' : 'Our Story'}
            </span>
            <h1 className="font-display font-black text-5xl sm:text-6xl text-white leading-tight mb-6">
              {isAr ? 'آي زون - محل موبايلات' : 'iZone Mobile Phone Shop'}
            </h1>
            <p className="text-gray-400 text-xl leading-relaxed max-w-2xl mx-auto">
              {isAr
                ? 'منذ أكثر من 10 سنوات، نقدم أفضل الهواتف الذكية والإكسسوارات بأسعار تنافسية وخدمة استثنائية.'
                : 'For over 10 years, we\'ve been delivering the finest smartphones and accessories with competitive prices and exceptional service.'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map(({ icon, value, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800"
              >
                <div className="text-4xl mb-3">{icon}</div>
                <p className="font-display font-black text-3xl text-gray-900 dark:text-white">{value}</p>
                <p className="text-gray-500 text-sm mt-1">{label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="section-title mb-6">{isAr ? 'من نحن' : 'Who We Are'}</h2>
              <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
                <p>
                  {isAr
                    ? 'بدأت رحلة آي زون عام 2014 بمحل صغير، برؤية واضحة: تقديم أفضل الأجهزة الإلكترونية بأسعار منافسة وخدمة عملاء لا مثيل لها.'
                    : 'iZone Mobile Phone Shop began its journey in 2014 with a clear vision: to provide the best electronic devices at competitive prices with unparalleled customer service.'}
                </p>
                <p>
                  {isAr
                    ? 'اليوم، أصبحنا الوجهة الأولى لعشرات الآلاف من العملاء، مع تشكيلة تضم أكثر من 2000 منتج من أشهر الماركات العالمية.'
                    : 'Today, we\'ve become the first destination for tens of thousands of customers, with a collection of over 2,000 products from the world\'s most famous brands.'}
                </p>
                <p>
                  {isAr
                    ? 'التزامنا بالجودة والأصالة جعلنا وكلاء معتمدين لماركات Apple وSamsung وXiaomi وHuawei وغيرها، مما يضمن لعملائنا الحصول على أجهزة أصلية 100% مع ضمان رسمي.'
                    : 'Our commitment to quality and authenticity has made us authorized dealers for Apple, Samsung, Xiaomi, Huawei and more, ensuring our customers receive 100% genuine devices with official warranty.'}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 mt-6">
                <Link to="/products" className="btn-primary">
                  {isAr ? 'تسوق الآن' : 'Shop Now'}
                </Link>
                <Link to="/contact" className="btn-secondary">
                  {isAr ? 'تواصل معنا' : 'Contact Us'}
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                {[
                  'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&q=80',
                  'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&q=80',
                  'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&q=80',
                  'https://images.unsplash.com/photo-1560472355-536de3962603?w=400&q=80',
                ].map((img, i) => (
                  <div key={i} className={`rounded-2xl overflow-hidden ${i === 0 ? 'row-span-2' : 'aspect-square'}`}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="section-title">{isAr ? 'قيمنا' : 'Our Values'}</h2>
            <p className="section-subtitle">{isAr ? 'ما يميزنا ويجعلنا الخيار الأول' : 'What sets us apart and makes us the first choice'}</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map(({ Icon, title, desc, color }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 hover:shadow-lg transition-shadow"
              >
                <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="section-title">{isAr ? 'فريقنا' : 'Our Team'}</h2>
            <p className="section-subtitle">{isAr ? 'الأشخاص الذين يجعلون الأمر ممكناً' : 'The people who make it possible'}</p>
          </motion.div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {team.map(({ name, role, initials, color }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 hover:border-brand-500/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group cursor-default"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center text-white font-bold text-xl mx-auto mb-4 shadow-lg group-hover:scale-105 group-hover:rotate-3 transition-all duration-300`}>
                  {initials}
                </div>
                <p className="font-bold text-gray-900 dark:text-white">{name}</p>
                <p className="text-sm text-gray-500 mt-1">{role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location CTA */}
      <section className="py-16 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-gray-900 via-indigo-950 to-slate-950 border border-white/10 rounded-3xl p-8 sm:p-12 text-white text-center relative overflow-hidden shadow-2xl hover:border-brand-500/20 transition-all duration-300 group">
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
            <div className="absolute top-1/2 -start-24 w-80 h-80 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute top-0 -end-24 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative">
              <MapPin className="w-10 h-10 mx-auto mb-4 opacity-80 group-hover:scale-110 transition-transform duration-300 text-brand-400" />
              <h2 className="font-display font-black text-3xl mb-3">
                {isAr ? 'زورنا في طنطا' : 'Visit Us in Tanta'}
              </h2>
              <p className="text-white/80 text-lg mb-6">
                {isAr ? 'شارع الجلاء، طنطا، الغربية، مصر' : 'El-Galaa Street, Tanta, Gharbia, Egypt'}
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="https://wa.me/201023456789"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-white text-brand-700 font-bold rounded-xl hover:bg-gray-50 transition-colors shadow-lg"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp
                </a>
                <a
                  href="tel:+201023456789"
                  className="flex items-center gap-2 px-6 py-3 bg-white/20 border border-white/30 text-white font-bold rounded-xl hover:bg-white/30 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  Call Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
